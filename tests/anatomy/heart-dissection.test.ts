import { describe, it, expect, beforeEach } from "bun:test";
import full from "../../public/models/atlas.json";
import lite from "../../public/models/atlas-lite.json";
import type { CatalogueAtlas } from "@/lib/anatomy/catalogue/build";
import { partsUnder, pathTo } from "@/lib/anatomy/catalogue/build";
import { getDissections } from "@/lib/anatomy/dissection/specs";
import { PADDING, boxesOverlap, displacementOf, shift } from "@/lib/anatomy/dissection/layout";
import { useDissectionStore } from "@/lib/anatomy/store/dissection-store";
import { useAnatomyStore } from "@/lib/anatomy/store/anatomy-store";
import { systems } from "@/lib/anatomy/systems";

describe.each([
  ["atlas", full],
  ["atlas-lite", lite],
])("heart dissection on %s", (_label, atlas) => {
  const entry = getDissections(atlas as CatalogueAtlas).find((e) => e.spec.id === "heart")!;
  const { catalogue: cat, plan } = entry;
  const byName = (n: string) => [...cat.nodes.values()].find((x) => x.name === n)!;
  const finalBox = (id: string) => shift(cat.nodes.get(id)!.bounds!, displacementOf(plan, id, () => 1, () => 1));

  it("has the four chambers and the coronary sinus, each one real part", () => {
    for (const name of ["Right atrium", "Right ventricle", "Left atrium", "Left ventricle", "Coronary sinus"]) {
      const n = byName(name);
      expect(n.kind, name).toBe("mesh");
      expect(n.partIds, name).toHaveLength(1);
      expect(n.system, name).toBe("cardiac");
    }
  });

  it("groups the leaflets by valve and the papillary muscles together, with what exists", () => {
    expect(partsUnder(cat, "group:aortic-valve")).toHaveLength(3);
    expect(partsUnder(cat, "group:pulmonary-valve")).toHaveLength(3);
    expect(partsUnder(cat, "group:tricuspid-valve")).toHaveLength(2);
    expect(partsUnder(cat, "group:mitral-valve")).toHaveLength(1);
    expect(partsUnder(cat, "group:papillary")).toHaveLength(4);
    expect(partsUnder(cat, "group:heart")).toHaveLength(5 + 9 + 4);
    expect(cat.notModelled.join(" ")).toMatch(/Chordae tendineae/);
  });

  it("uses the heart's own sides, never the body's", () => {
    for (const n of cat.nodes.values()) expect(n.side, n.name).toBeNull();
    // The right ventricle lies toward the body's left, which is why a body side would be wrong.
    const rv = byName("Right ventricle").bounds!;
    expect((rv[0][0] + rv[1][0]) / 2).toBeGreaterThan(0);
  });

  it("sits the leaflets in their valve's chamber and the papillary muscles in their ventricle", () => {
    expect(byName("Posterior leaflet of left atrioventricular valve").residesIn).toBe("ZA-left-ventricle");
    expect(byName("Septal papillary muscle of right ventricle").residesIn).toBe("ZA-right-ventricle");
    expect(pathTo(cat, byName("Non-coronary leaflet").id).map((n) => n.name)).toEqual([
      "Heart", "Heart valves", "Aortic valve", "Non-coronary leaflet",
    ]);
  });

  it("opens deterministically with nothing cramped, nothing overlapping, and closes exactly", () => {
    expect(plan.placed.filter((p) => p.stage === 1)).toHaveLength(5);
    expect(plan.placed.filter((p) => p.stage === 2)).toHaveLength(13);
    expect(plan.placed.every((p) => !p.cramped)).toBe(true);
    const ids = plan.placed.map((p) => p.nodeId);
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        // Residents sit inside their chamber's box when only the chambers are open, so test the fully open state.
        expect(boxesOverlap(finalBox(ids[i]), finalBox(ids[j]), PADDING * 0.99), `${cat.nodes.get(ids[i])!.name} / ${cat.nodes.get(ids[j])!.name}`).toBe(false);
      }
    }
    for (const p of plan.placed) expect(displacementOf(plan, p.nodeId, () => 0, () => 0)).toEqual([0, 0, 0]);
  });

  it("keeps the chambers apart in a sensible direction", () => {
    const d = (n: string) => displacementOf(plan, byName(n).id, () => 1, () => 1);
    expect(d("Left ventricle")).toEqual([0, 0, 0]);
    expect(d("Right ventricle")[2]).toBeGreaterThan(0); // in front
    expect(d("Left atrium")[2]).toBeLessThan(0); // behind
    expect(d("Right atrium")[0]).toBeLessThan(0); // toward the body's right
  });
});

describe("entering the heart dissection", () => {
  const entries = getDissections(full as CatalogueAtlas);
  beforeEach(() => {
    useDissectionStore.getState().exit();
    useAnatomyStore.getState().reset();
    useDissectionStore.getState().setEntries(entries);
  });

  it("shows only the heart and restores the view on exit", () => {
    const before = { ...useAnatomyStore.getState().systemVisibility };
    useDissectionStore.getState().enter("group:heart");
    const during = useAnatomyStore.getState().systemVisibility;
    for (const s of systems) expect(during[s.id], s.id).toBe(s.id === "cardiac");
    expect(useDissectionStore.getState().view!.scope.size).toBe(18);
    useDissectionStore.getState().exit();
    expect(useAnatomyStore.getState().systemVisibility).toEqual(before);
  });

  it("is independent of the skull dissection", () => {
    useDissectionStore.getState().enter("group:skull");
    expect(useDissectionStore.getState().spec?.noun).toBe("skull");
    useDissectionStore.getState().exit();
    useDissectionStore.getState().enter("group:heart");
    expect(useDissectionStore.getState().spec?.noun).toBe("heart");
    expect(useDissectionStore.getState().view!.scope.size).toBe(18);
  });
});
