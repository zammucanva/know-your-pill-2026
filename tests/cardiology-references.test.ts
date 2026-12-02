import { describe, expect, test } from "bun:test";
import {
  CARDIO_REFERENCES,
  referenceSchema,
  referenceVerificationProblems,
  verifiedReferences,
} from "@/lib/kyp/cardiology";

describe("cardiology reference library", () => {
  test("every candidate record satisfies the schema and has a unique id", () => {
    for (const r of CARDIO_REFERENCES) {
      expect(referenceSchema.safeParse(r).success).toBe(true);
    }
    expect(new Set(CARDIO_REFERENCES.map((r) => r.id)).size).toBe(CARDIO_REFERENCES.length);
  });

  test("covers the 8 named textbooks and the 5 guidance bodies", () => {
    expect(CARDIO_REFERENCES.filter((r) => r.tier === "textbook")).toHaveLength(8);
    expect(CARDIO_REFERENCES.filter((r) => r.tier === "guideline")).toHaveLength(5);
  });

  test("nothing is marked verified until a person checks it", () => {
    expect(verifiedReferences()).toHaveLength(0);
    for (const r of CARDIO_REFERENCES) expect(r.editionOrDate).toBe("TO CONFIRM");
  });

  test("a record marked citation-checked cannot keep placeholders or miss dates", () => {
    const base = CARDIO_REFERENCES.find((r) => r.id === "cardio.ref.braunwald")!;
    const fake = { ...base, verification: "citation-checked" as const };
    expect(referenceVerificationProblems(fake).length).toBeGreaterThan(0);
    const real = {
      ...base,
      authorsOrBody: "A. Author",
      editionOrDate: "1st edition, 2000",
      chapterOrSection: "Chapter 1",
      accessed: "2026-12-02",
      reviewed: "2026-12-02",
      verification: "citation-checked" as const,
    };
    expect(referenceVerificationProblems(real)).toEqual([]);
  });
});
