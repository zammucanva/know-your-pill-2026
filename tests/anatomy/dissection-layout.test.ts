import { describe, it, expect } from "bun:test";
import full from "../../public/models/atlas.json";
import lite from "../../public/models/atlas-lite.json";
import { buildCatalogue, type CatalogueAtlas } from "@/lib/anatomy/catalogue/build";
import { SKULL_CATALOGUE } from "@/lib/anatomy/catalogue/skull";
import { SKULL_SPEC } from "@/lib/anatomy/dissection/specs/skull";
import {
  PADDING, MAX_TRAVEL, boxesOverlap, displacementOf, planDissection, shift, slideClear, type Vec3,
} from "@/lib/anatomy/dissection/layout";

describe("sliding a box clear", () => {
  const box = [[0, 0, 0], [0.1, 0.1, 0.1]] as const;
  it("moves along the direction until nothing is in the way", () => {
    const wall = [[0.05, -1, -1], [0.14, 1, 1]] as const;
    const { vector, clear } = slideClear(box, [1, 0, 0], 0, [wall]);
    expect(clear).toBe(true);
    expect(vector[1]).toBe(0);
    expect(shift(box, vector)[0][0]).toBeGreaterThanOrEqual(0.14 + PADDING - 1e-9);
  });
  it("says so when there is no room", () => {
    const wall = [[-100, -100, -100], [100, 100, 100]] as const;
    expect(slideClear(box, [1, 0, 0], 0, [wall]).clear).toBe(false);
  });
});

describe.each([
  ["atlas", full],
  ["atlas-lite", lite],
])("skull dissection layout on %s", (_label, atlas) => {
  const cat = buildCatalogue(atlas as CatalogueAtlas, SKULL_CATALOGUE);
  const plan = planDissection(cat, SKULL_SPEC);
  const nodeOf = (id: string) => cat.nodes.get(id)!;
  const stage = (s: 1 | 2) => plan.placed.filter((p) => p.stage === s);
  const open = (a: number, b: number) => (id: string) => (plan.byNode.get(id)?.stage === 2 ? b : a);
  const finalBox = (id: string, a = 1, b = 1) => shift(nodeOf(id).bounds!, displacementOf(plan, id, () => a, () => b));

  it("places the 22 bones and the hyoid, and every resident", () => {
    expect(stage(1)).toHaveLength(23);
    expect(stage(2)).toHaveLength(6 + 28 + 2 + 6);
    expect(plan.placed.every((p) => !p.cramped)).toBe(true);
  });

  it("is deterministic", () => {
    expect(JSON.stringify(planDissection(cat, SKULL_SPEC).placed)).toBe(JSON.stringify(plan.placed));
  });

  it("leaves everything exactly where it started when closed", () => {
    for (const p of plan.placed) expect(displacementOf(plan, p.nodeId, () => 0, () => 0)).toEqual([0, 0, 0]);
  });

  it("separates the bones from each other when opened", () => {
    const bones = stage(1).map((p) => p.nodeId);
    for (let i = 0; i < bones.length; i++) {
      for (let j = i + 1; j < bones.length; j++) {
        expect(boxesOverlap(finalBox(bones[i]), finalBox(bones[j]), PADDING * 0.99), `${nodeOf(bones[i]).name} / ${nodeOf(bones[j]).name}`).toBe(false);
      }
    }
  });

  it("separates the residents from every bone and from each other when fully opened", () => {
    const everyone = plan.placed.map((p) => p.nodeId);
    const residents = stage(2).map((p) => p.nodeId);
    for (const r of residents) {
      for (const other of everyone) {
        if (other === r) continue;
        expect(boxesOverlap(finalBox(r), finalBox(other), PADDING * 0.99), `${nodeOf(r).name} / ${nodeOf(other).name}`).toBe(false);
      }
    }
  });

  it("carries residents with their bone when only the bones are open", () => {
    for (const p of stage(2)) {
      const holder = plan.byNode.get(p.holder!)!;
      expect(displacementOf(plan, p.nodeId, () => 1, () => 0)).toEqual(holder.vector);
    }
  });

  it("keeps left on the left, right on the right, and the midline on the midline", () => {
    for (const p of plan.placed) {
      const n = nodeOf(p.nodeId);
      const d = displacementOf(plan, p.nodeId, () => 1, () => 1);
      if (n.side === "left") expect(d[0], n.name).toBeGreaterThanOrEqual(0);
      if (n.side === "right") expect(d[0], n.name).toBeLessThanOrEqual(0);
      if (n.side === "midline" && !n.residesIn) expect(d[0], n.name).toBe(0);
    }
  });

  it("mirrors the two sides of a pair", () => {
    for (const name of ["parietal bone", "temporal bone", "maxilla", "zygomatic bone", "nasal bone"]) {
      const l = displacementOf(plan, `ZA-left-${name.replace(/ /g, "-")}`, () => 1, () => 1);
      const r = displacementOf(plan, `ZA-right-${name.replace(/ /g, "-")}`, () => 1, () => 1);
      expect(l[1], name).toBeCloseTo(r[1], 3);
      expect(l[2], name).toBeCloseTo(r[2], 3);
      expect(l[0], name).toBeCloseTo(-r[0], 3);
    }
  });

  it("stays within a sensible distance", () => {
    for (const p of plan.placed) {
      const d = displacementOf(plan, p.nodeId, () => 1, () => 1) as Vec3;
      expect(Math.hypot(...d)).toBeLessThanOrEqual(MAX_TRAVEL * 2 + 1e-9);
    }
    void open;
  });
});
