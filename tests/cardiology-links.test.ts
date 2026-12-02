import { describe, expect, test } from "bun:test";
import {
  ARRHYTHMIA_MODULE_ID,
  CARDIO_MODULES,
  ECG_MODULE_ID,
  deriveCardiacDrugLinks,
  drugsForModule,
  modulesForDrug,
} from "@/lib/kyp/cardiology";
import { drugs } from "@/lib/kyp/data/drugs/index";

const links = deriveCardiacDrugLinks(drugs);
const slugs = new Set(drugs.map((d) => d.slug));
const moduleIds = new Set(CARDIO_MODULES.map((m) => m.id));

describe("cardiology to medicine links", () => {
  test("links exist and every one points at a real drug and a real module", () => {
    expect(links.length).toBeGreaterThan(20);
    for (const l of links) {
      expect(slugs.has(l.drugSlug)).toBe(true);
      expect(moduleIds.has(l.moduleId)).toBe(true);
    }
    expect(moduleIds.has(ECG_MODULE_ID)).toBe(true);
    expect(moduleIds.has(ARRHYTHMIA_MODULE_ID)).toBe(true);
  });

  test("ids are unique and every link is a record-based, unreviewed edge", () => {
    expect(new Set(links.map((l) => l.id)).size).toBe(links.length);
    for (const l of links) {
      expect(l.basis).toBe("record");
      expect(l.review).toBe("unreviewed");
    }
  });

  test("evidence is the drug record's own text and really mentions the topic", () => {
    for (const l of links) {
      const d = drugs.find((x) => x.slug === l.drugSlug)!;
      const all = JSON.stringify(d);
      // The evidence is built from record fields, so its first part is the entry label.
      expect(l.evidence.startsWith(l.entryLabel)).toBe(true);
      expect(all.includes(JSON.stringify(l.entryLabel).slice(1, -1))).toBe(true);
      expect(l.evidence).toMatch(
        /QT|torsade|arrhythmi|cardiac arrest|heart block|ventricular|bradycardia|tachycardia|conduction|ECG|EKG|electrocardiogra/i,
      );
    }
  });

  test("a drug with no cardiac rhythm or ECG mention gets no link", () => {
    const linked = new Set(links.map((l) => l.drugSlug));
    expect(linked.size).toBeLessThan(drugs.length);
    const none = drugs.filter((d) => !linked.has(d.slug));
    expect(none.length).toBeGreaterThan(0);
    for (const d of none) expect(modulesForDrug(links, d.slug)).toEqual([]);
  });

  test("module and drug views agree", () => {
    const rows = drugsForModule(links, ARRHYTHMIA_MODULE_ID);
    expect(rows.length).toBeGreaterThan(0);
    for (const r of rows) expect(modulesForDrug(links, r.drugSlug)).toContain(ARRHYTHMIA_MODULE_ID);
    console.log(
      "CARDIAC LINKS",
      JSON.stringify({
        links: links.length,
        drugs: new Set(links.map((l) => l.drugSlug)).size,
        arrhythmiaModuleDrugs: rows.length,
        ecgModuleDrugs: drugsForModule(links, ECG_MODULE_ID).length,
      }),
    );
  });
});
