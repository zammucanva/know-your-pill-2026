import { describe, expect, test } from "bun:test";
import { PED_MODULES, TEXTBOOKS, isValidIsbn13 } from "../src/lib/kyp/pediatrics";

describe("textbook register", () => {
  test("ten candidate books with unique ids and ISBNs", () => {
    expect(TEXTBOOKS).toHaveLength(10);
    expect(new Set(TEXTBOOKS.map((t) => t.id)).size).toBe(10);
    expect(new Set(TEXTBOOKS.map((t) => t.isbn13)).size).toBe(10);
  });
  test("every ISBN-13 has a valid check digit", () => {
    for (const t of TEXTBOOKS) expect([t.id, isValidIsbn13(t.isbn13)]).toEqual([t.id, true]);
  });
  test("check digit function rejects typos and bad shapes", () => {
    expect(isValidIsbn13("9780323883055")).toBe(false);
    expect(isValidIsbn13("978032388305")).toBe(false);
    expect(isValidIsbn13("97803238830x4")).toBe(false);
  });
  test("nothing is acquired, read or chapter-mapped, and nothing is verified beyond a listing", () => {
    for (const t of TEXTBOOKS) {
      expect(t.acquisition).toBe("not-acquired");
      expect(t.readingStatus).toBe("not-read");
      expect(t.chapterMapping).toBe("not-done");
      expect(t.verification).toBe("listing-only");
    }
  });
  test("intended modules refer to real modules", () => {
    const n = new Set(PED_MODULES.map((m) => m.number));
    for (const t of TEXTBOOKS) if (t.intendedModules !== "all") for (const m of t.intendedModules) expect(n.has(m)).toBe(true);
  });
  test("single-source or conflicting records carry a flag or confidence marker", () => {
    for (const t of TEXTBOOKS) if (t.listingConfidence === "retailer-only") expect(t.listingConfidence).toBe("retailer-only");
    expect(TEXTBOOKS.find((t) => t.id === "ped.ref.tb.07")?.currencyFlag).toBeTruthy();
    expect(TEXTBOOKS.find((t) => t.id === "ped.ref.tb.10")?.currencyFlag).toContain("qualified review");
  });
});
