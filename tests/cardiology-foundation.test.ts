import { describe, expect, test } from "bun:test";
import {
  CARDIO_ID_PATTERN,
  CARDIO_MODULES,
  DISEASE_FAMILIES,
} from "@/lib/kyp/cardiology";

describe("KYP Cardiology foundation", () => {
  test("has exactly 24 modules numbered 1..24 with unique ids and slugs", () => {
    expect(CARDIO_MODULES).toHaveLength(24);
    expect(CARDIO_MODULES.map((m) => m.number)).toEqual(
      Array.from({ length: 24 }, (_, i) => i + 1),
    );
    expect(new Set(CARDIO_MODULES.map((m) => m.id)).size).toBe(24);
    expect(new Set(CARDIO_MODULES.map((m) => m.slug)).size).toBe(24);
  });

  test("module tiers follow the plan (6 foundation, 14 clinical, 4 advanced)", () => {
    const count = (t: string) => CARDIO_MODULES.filter((m) => m.tier === t).length;
    expect(count("foundation")).toBe(6);
    expect(count("clinical")).toBe(14);
    expect(count("advanced")).toBe(4);
  });

  test("every id matches the permanent-id pattern and every module has submodules", () => {
    for (const m of CARDIO_MODULES) {
      expect(CARDIO_ID_PATTERN.test(m.id)).toBe(true);
      expect(m.submodules.length).toBeGreaterThan(0);
    }
    for (const f of DISEASE_FAMILIES) expect(CARDIO_ID_PATTERN.test(f.id)).toBe(true);
  });

  test("17 disease families, each linked to real modules and vice versa", () => {
    expect(DISEASE_FAMILIES).toHaveLength(17);
    const moduleIds = new Set(CARDIO_MODULES.map((m) => m.id));
    const familyIds = new Set(DISEASE_FAMILIES.map((f) => f.id));
    expect(familyIds.size).toBe(17);
    for (const f of DISEASE_FAMILIES) {
      expect(f.moduleIds.length).toBeGreaterThan(0);
      for (const id of f.moduleIds) expect(moduleIds.has(id)).toBe(true);
    }
    for (const m of CARDIO_MODULES) {
      for (const id of m.diseaseFamilyIds) expect(familyIds.has(id)).toBe(true);
    }
  });
});
