import { describe, expect, test } from "bun:test";
import {
  AGE_BANDS,
  DISEASE_FAMILIES,
  EMPTY_REGISTRY,
  PED_MODULES,
  classifyAgeBand,
  correctedAgeDays,
  doseReferenceSchema,
  growthReferenceRowSchema,
  immunisationRecordSchema,
  postmenstrualAgeWeeks,
  validateRegistry,
} from "../src/lib/kyp/pediatrics";

describe("catalogue", () => {
  test("24 modules, numbered 1..24 with unique ids and slugs", () => {
    expect(PED_MODULES).toHaveLength(24);
    expect(PED_MODULES.map((m) => m.number)).toEqual(Array.from({ length: 24 }, (_, i) => i + 1));
    expect(new Set(PED_MODULES.map((m) => m.id)).size).toBe(24);
    expect(new Set(PED_MODULES.map((m) => m.slug)).size).toBe(24);
  });
  test("every module family reference resolves", () => {
    const fam = new Set(DISEASE_FAMILIES.map((f) => f.id));
    for (const m of PED_MODULES) for (const f of m.diseaseFamilyIds) expect(fam.has(f)).toBe(true);
  });
  test("cross-links point outside the ped namespace", () => {
    for (const m of PED_MODULES) for (const l of m.crossLinks) expect(l.startsWith("ped.")).toBe(false);
  });
});

describe("age bands", () => {
  test("every band is unverified and chronological bands have no gaps or overlaps", () => {
    for (const b of AGE_BANDS) expect(b.sourceStatus).toBe("unverified");
    const chrono = AGE_BANDS.filter((b) => b.id !== "preterm-neonate" && b.id !== "term-neonate");
    for (let i = 1; i < chrono.length; i++) expect(chrono[i].lowerDays).toBe(chrono[i - 1].upperDays);
  });
  test("neonate boundary: day 28 is neonate, day 29 is infant", () => {
    expect(classifyAgeBand(28, 40)).toEqual({ ok: true, value: "term-neonate" });
    expect(classifyAgeBand(29, 40)).toEqual({ ok: true, value: "infant" });
  });
  test("preterm applies only in the first 28 days and below 37 weeks", () => {
    expect(classifyAgeBand(10, 30)).toEqual({ ok: true, value: "preterm-neonate" });
    expect(classifyAgeBand(10, 37)).toEqual({ ok: true, value: "term-neonate" });
    expect(classifyAgeBand(29, 30)).toEqual({ ok: true, value: "infant" });
  });
  test("band edges are lower-inclusive, upper-exclusive", () => {
    expect(classifyAgeBand(364)).toEqual({ ok: true, value: "infant" });
    expect(classifyAgeBand(365)).toEqual({ ok: true, value: "toddler" });
    expect(classifyAgeBand(1095)).toEqual({ ok: true, value: "toddler" });
    expect(classifyAgeBand(1096)).toEqual({ ok: true, value: "preschool" });
    expect(classifyAgeBand(6939)).toEqual({ ok: true, value: "adolescent" });
    expect(classifyAgeBand(6940).ok).toBe(false);
  });
  test("invalid inputs return typed errors, not numbers", () => {
    expect(classifyAgeBand(-1)).toEqual({ ok: false, error: "invalid-chronological-age" });
    expect(classifyAgeBand(NaN)).toEqual({ ok: false, error: "invalid-chronological-age" });
    expect(classifyAgeBand(5, 10)).toEqual({ ok: false, error: "gestational-age-implausible" });
  });
});

describe("corrected and postmenstrual age", () => {
  test("corrected age subtracts the weeks short of 40", () => {
    expect(correctedAgeDays(100, 30)).toEqual({ ok: true, value: 100 - 70 });
    expect(correctedAgeDays(0, 39)).toEqual({ ok: true, value: -7 });
  });
  test("corrected age is not applicable at or beyond 40 weeks", () => {
    expect(correctedAgeDays(50, 40)).toEqual({ ok: false, error: "corrected-age-not-applicable" });
    expect(correctedAgeDays(50, 41)).toEqual({ ok: false, error: "corrected-age-not-applicable" });
  });
  test("implausible gestational age and negative age are rejected", () => {
    expect(correctedAgeDays(10, 21)).toEqual({ ok: false, error: "gestational-age-implausible" });
    expect(correctedAgeDays(10, 45)).toEqual({ ok: false, error: "gestational-age-implausible" });
    expect(correctedAgeDays(-1, 30)).toEqual({ ok: false, error: "invalid-chronological-age" });
    expect(postmenstrualAgeWeeks(10, NaN)).toEqual({ ok: false, error: "invalid-gestational-age" });
  });
  test("postmenstrual age is gestational age plus chronological weeks", () => {
    expect(postmenstrualAgeWeeks(14, 30)).toEqual({ ok: true, value: 32 });
  });
});

const validDose = {
  id: "d1",
  drugSlug: "x",
  indication: "i",
  ageBand: "infant",
  ageRestriction: "none stated",
  amount: 1,
  unit: "mg",
  basis: "per-kg",
  maxDose: { amount: 10, unit: "mg", per: "day" },
  route: "r",
  formulation: "f",
  frequency: "q",
  renalAdjustment: "n/a",
  hepaticAdjustment: "n/a",
  contraindications: [],
  sourceId: "s1",
  evidenceStatus: "unverified",
  reviewState: "draft",
};

describe("validators fail closed", () => {
  // The fixture is structural test data, not a clinical dose.
  test("fixture itself is structurally valid", () => {
    expect(doseReferenceSchema.safeParse(validDose).success).toBe(true);
  });
  test.each([
    ["no source", { sourceId: "" }],
    ["no max dose", { maxDose: undefined }],
    ["no age band", { ageBand: undefined }],
    ["free-text unit", { unit: "milligrams" }],
    ["microgram max against mg dose", { maxDose: { amount: 10, unit: "microgram", per: "day" } }],
    ["zero amount", { amount: 0 }],
    ["fixed max below dose", { basis: "fixed", amount: 20, maxDose: { amount: 10, unit: "mg", per: "dose" } }],
    ["descending weight range", { weightRangeKg: [10, 5] }],
    ["reviewed without a review record", { reviewState: "medically-reviewed" }],
    ["published without a review record", { reviewState: "published" }],
  ])("dose rejected: %s", (_n, patch) => {
    expect(doseReferenceSchema.safeParse({ ...validDose, ...patch }).success).toBe(false);
  });

  const validImm = { id: "i1", scheduleAuthority: "NIS", scheduleVersion: "v", vaccine: "v", recommendedAge: "a", route: "r", site: "s", doseNumber: 1, sourceId: "s1", reviewState: "draft" };
  test.each([
    ["no authority", { scheduleAuthority: undefined }],
    ["unknown authority", { scheduleAuthority: "MIXED" }],
    ["no version", { scheduleVersion: "" }],
    ["two authorities field", { secondAuthority: "IAP" }],
  ])("immunisation rejected: %s", (_n, patch) => {
    expect(immunisationRecordSchema.safeParse({ ...validImm, ...patch }).success).toBe(false);
  });
  test("immunisation fixture valid", () => {
    expect(immunisationRecordSchema.safeParse(validImm).success).toBe(true);
  });

  test("growth row rejected without dataset version or with non-positive M", () => {
    const row = { datasetId: "d", datasetVersion: "v", indicator: "weight-for-age", sex: "male", ageDays: 0, l: 1, m: 3, s: 0.1, sourceId: "s", reviewState: "draft" };
    expect(growthReferenceRowSchema.safeParse(row).success).toBe(true);
    expect(growthReferenceRowSchema.safeParse({ ...row, datasetVersion: "" }).success).toBe(false);
    expect(growthReferenceRowSchema.safeParse({ ...row, m: 0 }).success).toBe(false);
  });

  test("registry integrity: unknown source and duplicate id are reported", () => {
    const errs = validateRegistry({ ...EMPTY_REGISTRY, doses: [validDose as never, validDose as never] });
    expect(errs.some((e) => e.includes("unknown source"))).toBe(true);
    expect(errs.some((e) => e.includes("duplicate dose id"))).toBe(true);
  });
});

describe("no clinical data ships", () => {
  test("registries are empty", () => {
    expect(EMPTY_REGISTRY).toEqual({ sources: [], reviews: [], doses: [], immunisations: [], growth: [] });
  });
});
