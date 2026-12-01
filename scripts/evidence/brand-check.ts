/**
 * Check every brand name listed in the medicine records against RxNorm
 * (US National Library of Medicine, public API; only the brand name is sent).
 *
 *   bun scripts/evidence/brand-check.ts
 *
 * Writes reports/ecosystem/brand-check.json. RxNorm mainly covers US products,
 * so "not-found" means unchecked, never wrong.
 */
import { writeFileSync } from "fs";
import { join } from "path";
import { drugs } from "../../src/lib/kyp/data/drugs/index";
import { baseName, buildNames, nameKey } from "../../src/lib/kyp/entities/registry";

const API = "https://rxnav.nlm.nih.gov/REST";
const today = new Date().toISOString().slice(0, 10);

/** The same ingredient under the names RxNorm and the records use. */
const SAME: string[][] = [
  ["valproate", "valproic acid", "divalproex sodium", "valproate sodium"],
  ["dothiepin", "dosulepin"],
  ["l methylfolate", "levomefolate", "levomefolic acid", "l methylfolate calcium", "levomefolate calcium"],
  ["triiodothyronine", "liothyronine"],
  ["caprylidene", "caprylic triglyceride", "tricaprylin"],
  ["sodium oxybate", "oxybate", "calcium oxybate", "magnesium oxybate", "potassium oxybate"],
  ["dexamphetamine", "dextroamphetamine"],
  ["flupenthixol", "flupentixol"],
  ["zuclopenthixol", "zuclopentixol"],
  ["pipothiazine", "pipotiazine"],
  ["amphetamine", "dextroamphetamine", "amphetamine aspartate"],
  ["lithium", "lithium carbonate", "lithium citrate"],
  ["phentermine topiramate", "phentermine", "topiramate"],
  ["naltrexone bupropion", "naltrexone", "bupropion"],
];

async function get(url: string): Promise<any> {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
      if (res.ok) return await res.json();
    } catch {
      /* retry */
    }
  }
  throw new Error(`no answer from RxNorm for ${url}`);
}

async function ingredients(name: string): Promise<string[]> {
  const found = await get(`${API}/rxcui.json?name=${encodeURIComponent(name)}&search=2&allsrc=1`);
  const out = new Set<string>();
  for (const id of (found.idGroup?.rxnormId ?? []).slice(0, 4)) {
    const related = await get(`${API}/rxcui/${id}/related.json?tty=IN`);
    for (const g of related.relatedGroup?.conceptGroup ?? [])
      for (const c of g.conceptProperties ?? []) out.add(nameKey(c.name));
    if (out.size) continue;
    // Retired concepts keep their ingredients in the history record.
    const history = await get(`${API}/rxcui/${id}/historystatus.json`);
    for (const c of history.rxcuiStatusHistory?.derivedConcepts?.ingredientConcept ?? []) out.add(nameKey(c.ingredientName));
  }
  return [...out].sort();
}

const records = new Map(drugs.map((d) => [d.slug, d]));
const entries = buildNames(drugs).filter((n) => (n.kind === "brand" || n.kind === "combination-brand") && n.state !== "excluded");

function accepted(slug: string): Set<string> {
  const d = records.get(slug)!;
  const own = [d.genericName, baseName(d.genericName), slug].map(nameKey);
  const all = new Set(own);
  for (const group of SAME) if (group.some((g) => own.includes(g))) group.forEach((g) => all.add(g));
  return all;
}

export type BrandStatus = "confirmed" | "contains-others" | "different-ingredient" | "not-found";
const results: { brand: string; slug: string; status: BrandStatus; ingredients: string[] }[] = [];
const queue = [...entries];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let n = queue.pop(); n; n = queue.pop()) {
      const found = await ingredients(n.name);
      const ok = accepted(n.slug);
      const matched = found.filter((i) => ok.has(i));
      const status: BrandStatus = !found.length
        ? "not-found"
        : !matched.length
          ? "different-ingredient"
          : matched.length === found.length
            ? "confirmed"
            : "contains-others";
      results.push({ brand: n.name, slug: n.slug, status, ingredients: found });
    }
  })
);

results.sort((a, b) => a.slug.localeCompare(b.slug) || a.brand.localeCompare(b.brand));
const counts: Record<string, number> = {};
for (const r of results) counts[r.status] = (counts[r.status] ?? 0) + 1;
writeFileSync(
  join(import.meta.dir, "../../reports/ecosystem/brand-check.json"),
  JSON.stringify({ checkedOn: today, source: "RxNorm", total: results.length, counts, results }, null, 1) + "\n"
);
console.log(results.length, counts);
for (const r of results.filter((r) => r.status !== "confirmed" && r.status !== "not-found"))
  console.log(r.status, "|", r.brand, "listed on", r.slug, "| RxNorm:", r.ingredients.join(", "));
console.log("NOT FOUND:", results.filter((r) => r.status === "not-found").map((r) => `${r.brand}[${r.slug}]`).join("; "));
