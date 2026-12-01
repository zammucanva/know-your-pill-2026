/**
 * Phase 1 audit: inventory of routes, records, identifiers and relationship
 * fields, derived from the repository itself. Read-only.
 *
 *   bun scripts/audit/inventory.ts          write reports/ecosystem/inventory.json
 */
import { readdirSync, statSync, mkdirSync, writeFileSync, readFileSync } from "fs";
import { join, relative } from "path";
import { drugs } from "../../src/lib/kyp/data/drugs/index";
import { diseases } from "../../src/lib/kyp/data/diseases/index";
import { substancePages } from "../../src/lib/kyp/data/substances";
import { searchIndexGenerated } from "../../src/lib/kyp/data/search-index-generated";
import { psychiatryCourses } from "../../src/lib/kyp/data/psychiatry-courses";

const ROOT = join(import.meta.dir, "..", "..");

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}
const rel = (p: string) => relative(ROOT, p).replace(/\\/g, "/");
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** key → owners, keeping only keys claimed by more than one owner. */
function collisions(pairs: [string, string][]) {
  const map = new Map<string, Set<string>>();
  for (const [key, owner] of pairs) {
    if (!key) continue;
    (map.get(key) ?? map.set(key, new Set()).get(key)!).add(owner);
  }
  return [...map]
    .filter(([, owners]) => owners.size > 1)
    .map(([key, owners]) => ({ key, owners: [...owners].sort() }))
    .sort((a, b) => a.key.localeCompare(b.key));
}

// ── Routes ──────────────────────────────────────────────────────────────
const appFiles = walk(join(ROOT, "src/app")).map(rel);
const pages = appFiles.filter((f) => f.endsWith("/page.tsx")).sort();
const apis = appFiles
  .filter((f) => f.endsWith("/route.ts"))
  .sort()
  .map((file) => ({
    file,
    route: file.replace("src/app", "").replace("/route.ts", ""),
    methods: [...readFileSync(join(ROOT, file), "utf8").matchAll(/export (?:async )?function (GET|POST|PUT|PATCH|DELETE)/g)].map((m) => m[1]),
  }));

// ── Records and identifiers ─────────────────────────────────────────────
const slugs = new Set(drugs.map((d) => d.slug));
const allBrands: [string, string][] = drugs.flatMap((d) =>
  [...d.brandNames, ...(d.indianPractice?.brands?.map((b) => b.name) ?? [])].map(
    (b) => [norm(b), d.slug] as [string, string]
  )
);
const genericKeys = new Map(drugs.map((d) => [norm(d.genericName), d.slug]));
const brandEqualsOtherGeneric = allBrands
  .filter(([key, slug]) => genericKeys.has(key) && genericKeys.get(key) !== slug)
  .map(([key, slug]) => ({ key, brandOf: slug, genericOf: genericKeys.get(key) }));

const related = drugs.flatMap((d) => d.relatedDrugs.map((r) => ({ from: d.slug, ...r })));
const resolveName = (name: string) => genericKeys.get(norm(name));
const relatedWithSlug = related.filter((r) => r.slug);
const relatedBrokenSlug = relatedWithSlug.filter((r) => !slugs.has(r.slug!)).map((r) => ({ from: r.from, slug: r.slug }));
const relatedNameResolvable = related.filter((r) => !r.slug && resolveName(r.name));
const relatedUnresolved = [...new Set(related.filter((r) => !r.slug && !resolveName(r.name)).map((r) => r.name))].sort();

const pairs = new Set(
  related.map((r) => {
    const to = r.slug ?? resolveName(r.name);
    return to ? `${r.from}>${to}` : "";
  }).filter(Boolean)
);
const oneWay = [...pairs].filter((p) => {
  const [a, b] = p.split(">");
  return !pairs.has(`${b}>${a}`);
});

const conditions = drugs.flatMap((d) => d.relatedConditions.map((c) => ({ from: d.slug, ...c })));
const distinctConditionNames = [...new Set(conditions.map((c) => c.name))].sort();
const indicationNames = [...new Set(drugs.flatMap((d) => d.indications.map((i) => i.name)))].sort();

const refs = drugs.flatMap((d) =>
  Object.values(d.references).flat().map((r) => ({ drug: d.slug, ...r }))
);

const mcqs = [
  ...drugs.flatMap((d) => d.microQuizzes ?? []),
  ...diseases.flatMap((d) => (d as { microQuizzes?: unknown[] }).microQuizzes ?? []),
] as { id: string }[];

const drugFiles = readdirSync(join(ROOT, "src/lib/kyp/data/drugs")).filter((f) => f.endsWith(".ts") && f !== "index.ts");

// ── Course text that says KYP has no lesson for something ───────────────
const missingClaim = /\bno(?:t)?\b[^.;]{0,30}\bKYP\b[^.;]{0,30}\b(lessons?|pages?|monographs?|entry|entries|profile)\b/i;
const staleCandidates: { course: string; names: string[]; text: string }[] = [];
let missingClaimStrings = 0;
function visit(value: unknown, course: string) {
  if (typeof value === "string") {
    if (!missingClaim.test(value)) return;
    missingClaimStrings++;
    const lower = value.toLowerCase();
    const names = drugs.filter((d) => lower.includes(d.genericName.toLowerCase())).map((d) => d.slug);
    if (names.length) staleCandidates.push({ course, names, text: value });
  } else if (value && typeof value === "object") Object.values(value).forEach((v) => visit(v, course));
}
for (const course of psychiatryCourses) visit(course, course.slug);

const byType: Record<string, number> = {};
for (const item of searchIndexGenerated) byType[item.type] = (byType[item.type] ?? 0) + 1;

const inventory = {
  routes: {
    pageFiles: pages.length,
    pages: pages.map((f) => f.replace("src/app", "").replace("/page.tsx", "") || "/"),
    api: apis,
    apiHandlerCount: apis.reduce((n, a) => n + a.methods.length, 0),
  },
  records: {
    drugs: drugs.length,
    drugFiles: drugFiles.length,
    drugClassIds: [...new Set(drugs.map((d) => d.drugClass))].length,
    drugClassLabels: [...new Set(drugs.map((d) => d.drugClassLabel))].length,
    diseases: diseases.length,
    substances: substancePages.length,
    psychiatryCourses: psychiatryCourses.length,
    drugMcqs: mcqs.length,
    searchEntries: searchIndexGenerated.length,
    searchByType: byType,
  },
  identity: {
    permanentIdField: drugs.filter((d) => "id" in d).length,
    duplicateSlugs: collisions(drugs.map((d, i) => [d.slug, `${d.slug}#${i}`])),
    duplicateGenericNames: collisions(drugs.map((d) => [norm(d.genericName), d.slug])),
    drugsWithoutBrand: drugs.filter((d) => !d.brandNames.length).map((d) => d.slug),
    brandStrings: allBrands.length,
    distinctBrands: new Set(allBrands.map(([k]) => k)).size,
    sharedBrandNames: collisions(allBrands),
    brandEqualsOtherGeneric,
    duplicateMcqIds: collisions(mcqs.map((q, i) => [q.id, String(i)])).map((c) => c.key),
  },
  relationships: {
    relatedDrugEntries: related.length,
    relatedDrugWithSlug: relatedWithSlug.length,
    relatedDrugBrokenSlug: relatedBrokenSlug,
    relatedDrugNameResolvableWithoutSlug: relatedNameResolvable.length,
    relatedDrugNoRecord: relatedUnresolved,
    resolvedDrugPairs: pairs.size,
    oneWayDrugPairs: oneWay.length,
    relatedConditionEntries: conditions.length,
    relatedConditionWithHref: conditions.filter((c) => c.href).length,
    distinctConditionNames: distinctConditionNames.length,
    conditionNames: distinctConditionNames,
    distinctIndicationNames: indicationNames.length,
  },
  courseMissingLessonClaims: {
    strings: missingClaimStrings,
    stringsNamingAMedicineThatHasARecord: staleCandidates.length,
    courses: new Set(staleCandidates.map((c) => c.course)).size,
    medicinesNamed: [...new Set(staleCandidates.flatMap((c) => c.names))].sort(),
    candidates: staleCandidates,
  },
  references: {
    drugReferenceEntries: refs.length,
    withUrl: refs.filter((r) => r.url).length,
    drugsWithoutAnyReference: drugs.filter((d) => !Object.values(d.references).flat().length).map((d) => d.slug),
  },
};

const outDir = join(ROOT, "reports/ecosystem");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "inventory.json"), JSON.stringify(inventory, null, 2) + "\n");
const { conditionNames, relatedDrugNoRecord, ...rel2 } = inventory.relationships;
console.log(JSON.stringify({ ...inventory, routes: { ...inventory.routes, api: apis.length }, relationships: { ...rel2, relatedDrugNoRecord }, courseMissingLessonClaims: { ...inventory.courseMissingLessonClaims, candidates: undefined, medicinesNamed: inventory.courseMissingLessonClaims.medicinesNamed.length } }, null, 1));
