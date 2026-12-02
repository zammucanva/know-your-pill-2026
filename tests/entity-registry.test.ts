/**
 * Canonical medicine identity and in-text recognition.
 */
import { describe, expect, test } from "bun:test";
import { drugs } from "../src/lib/kyp/data/drugs/index";
import { DRUG_IDS } from "../src/lib/kyp/entities/ids";
import { COMBINATION_BRANDS, CURATED_SYNONYMS, DISPUTED_NAMES } from "../src/lib/kyp/entities/aliases";
import { buildNames, linkableNames, nameKey, resolveName, splitBrandString } from "../src/lib/kyp/entities/registry";
import { MEDICINE_NAMES } from "../src/lib/kyp/entities/medicine-names.generated";
import { searchUniversal } from "../src/lib/kyp/search";
import { searchIndexGenerated } from "../src/lib/kyp/data/search-index-generated";
import { tokenizeMedicineNames } from "../src/lib/kyp/entities/tokenize";

const names = buildNames(drugs);
const slugs = new Set(drugs.map((d) => d.slug));
const links = (text: string, selfSlug?: string) =>
  tokenizeMedicineNames(text, { selfSlug }).filter((s) => typeof s !== "string");

describe("permanent medicine IDs", () => {
  test("every record has exactly one ID and no ID is shared", () => {
    for (const d of drugs) expect(DRUG_IDS[d.slug]).toMatch(/^kyp-drug-\d{4}$/);
    expect(new Set(Object.values(DRUG_IDS)).size).toBe(Object.keys(DRUG_IDS).length);
  });

  test("known IDs never move", () => {
    expect(DRUG_IDS["acamprosate"]).toBe("kyp-drug-0001");
    expect(DRUG_IDS[Object.keys(DRUG_IDS)[144]]).toBe("kyp-drug-0145");
  });
});

describe("names and aliases", () => {
  test("hand-written decisions point at real records and give a basis", () => {
    for (const n of [...DISPUTED_NAMES, ...COMBINATION_BRANDS, ...CURATED_SYNONYMS]) {
      expect(slugs.has(n.slug)).toBe(true);
      expect(n.basis.length).toBeGreaterThan(10);
    }
  });

  test("every generic name resolves to its own record", () => {
    for (const d of drugs) {
      const result = resolveName(names, d.genericName);
      expect(result.status === "resolved" && result.slug).toBe(d.slug);
    }
  });

  test("brand and synonym resolution, ignoring case and punctuation", () => {
    for (const [query, slug] of [
      ["amitriptyline", "amitriptyline"],
      ["TRYPTOMER", "amitriptyline"],
      ["zoloft", "sertraline"],
      ["dosulepin", "dothiepin"],
      ["valproic acid", "valproate"],
      ["Mazetol", "carbamazepine"],
      ["Zosert", "sertraline"],
    ]) {
      const result = resolveName(names, query);
      expect(result.status === "resolved" && result.slug).toBe(slug);
    }
    expect(resolveName(names, "not a medicine").status).toBe("none");
  });

  test("disputed names never resolve to the disputed record", () => {
    for (const d of DISPUTED_NAMES) {
      const result = resolveName(names, d.name);
      if (result.status === "resolved") expect(result.slug).not.toBe(d.slug);
      expect(names.some((n) => n.key === nameKey(d.name) && n.slug === d.slug && n.state === "accepted")).toBe(false);
    }
  });

  test("placeholders and descriptions are not names", () => {
    for (const query of ["Not marketed in India", "Sertraline generic", "Jan Aushadhi"])
      expect(resolveName(names, query).status).toBe("none");
    expect(splitBrandString("Rivotril / Clonotril (India)").map((p) => p.name)).toEqual(["Rivotril", "Clonotril"]);
  });

  test("an unresolved clash between records is reported as ambiguous", () => {
    const clash = [...names, { name: "Zoloft", key: "zoloft", kind: "brand" as const, slug: "fluoxetine", state: "accepted" as const }];
    expect(resolveName(clash, "Zoloft").status).toBe("ambiguous");
    expect(linkableNames(clash).some(([n]) => n === "Zoloft")).toBe(false);
  });

  test("no brand is shared by two records without a recorded decision", () => {
    const owners = new Map<string, Set<string>>();
    for (const n of names)
      if (n.state === "accepted") (owners.get(n.key) ?? owners.set(n.key, new Set()).get(n.key)!).add(n.slug);
    expect([...owners].filter(([, s]) => s.size > 1)).toEqual([]);
  });

  test("generated table matches the records (bun scripts/gen-client-data.ts)", () => {
    expect(MEDICINE_NAMES.map(([n, s]) => [n, s])).toEqual(linkableNames(names));
  });
});

describe("recognition in running text", () => {
  test("links a name and keeps the text byte for byte", () => {
    const text = "Start Amitriptyline at night; amitriptyline is sedating, unlike fluoxetine.";
    const out = tokenizeMedicineNames(text);
    expect(out.map((s) => (typeof s === "string" ? s : s.text)).join("")).toBe(text);
    expect(links(text).map((l) => l.slug)).toEqual(["amitriptyline", "fluoxetine"]);
  });

  test("respects word boundaries and combination names", () => {
    expect(links("esketamine and dexmethylphenidate").map((l) => l.slug)).toEqual(["dexmethylphenidate"]);
    expect(links("olanzapine-fluoxetine")).toEqual([]);
    expect(links("naltrexone-bupropion").map((l) => l.slug)).toEqual(["naltrexone-bupropion"]);
    expect(links("lithium-induced tremor").map((l) => l.slug)).toEqual(["lithium"]);
    expect(links("d-amphetamine")).toEqual([]);
  });

  test("never links a page to itself", () => {
    expect(links("Sertraline or citalopram", "sertraline").map((l) => l.slug)).toEqual(["citalopram"]);
  });

  test("brand names are case-sensitive and disputed ones are left plain", () => {
    expect(links("a recital of symptoms")).toEqual([]);
    expect(links("Prozac").map((l) => l.slug)).toEqual(["fluoxetine"]);
    expect(links("Spravato and Symbyax")).toEqual([]);
  });

  test("brands removed from the wrong record now point only at the right one", () => {
    expect(links("Mazetol and Zosert").map((l) => l.slug)).toEqual(["carbamazepine", "sertraline"]);
    for (const [brand, wrong] of [
      ["Mazetol", "mirtazapine"], ["Zosert", "ziprasidone"], ["Xet", "sertraline"], ["Attentrol", "aripiprazole"],
      ["Anxipar", "buspirone"], ["Clopram", "clomipramine"], ["Oxamine", "clomipramine"], ["Flutab", "fluoxetine"],
      ["Zopi", "zopiclone"], ["Cital", "citalopram"],
    ])
      expect(names.some((n) => n.key === nameKey(brand) && n.slug === wrong)).toBe(false);
  });
});

describe("universal search and medicine identity", () => {
  const top = (q: string) => searchUniversal(searchIndexGenerated, q);

  test("an exact generic or brand name puts the medicine first", () => {
    for (const d of drugs) expect(top(d.genericName).items[0].id).toBe(`medication-${d.slug}`);
    for (const [q, slug] of [["Tryptomer", "amitriptyline"], ["zoloft", "sertraline"], ["Dosulepin", "dothiepin"]])
      expect(top(q).items[0].id).toBe(`medication-${slug}`);
  });

  test("a disputed brand does not offer the disputed record", () => {
    for (const d of DISPUTED_NAMES)
      expect(top(d.name).items.map((i) => i.id)).not.toContain(`medication-${d.slug}`);
    expect(top("Mazetol").items.map((i) => i.id)).not.toContain("medication-mirtazapine");
    expect(top("Mazetol").items[0].id).toBe("medication-carbamazepine");
    expect(top("Zosert").items[0].id).toBe("medication-sertraline");
  });

  test("small typos find the medicine and say they are corrections", () => {
    for (const [q, slug] of [["amitryptiline", "amitriptyline"], ["setraline", "sertraline"], ["olanzepine", "olanzapine"]]) {
      const result = top(q);
      expect(result.corrected).toBe(true);
      expect(result.items[0].id).toBe(`medication-${slug}`);
    }
    expect(top("zzzzqqqq").items).toEqual([]);
    expect(top("sertraline").corrected).toBeUndefined();
  });
});
