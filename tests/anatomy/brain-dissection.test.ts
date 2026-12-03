import { describe, it, expect, beforeEach } from "bun:test";
import full from "../../public/models/atlas.json";
import lite from "../../public/models/atlas-lite.json";
import type { CatalogueAtlas } from "@/lib/anatomy/catalogue/build";
import { partsUnder, pathTo } from "@/lib/anatomy/catalogue/build";
import { getDissections } from "@/lib/anatomy/dissection/specs";
import { PADDING, boxesOverlap, displacementOf, planDissection, shift } from "@/lib/anatomy/dissection/layout";
import { BRAIN_SPEC } from "@/lib/anatomy/dissection/specs/brain";
import { useDissectionStore } from "@/lib/anatomy/store/dissection-store";
import { useAnatomyStore } from "@/lib/anatomy/store/anatomy-store";
import { systems } from "@/lib/anatomy/systems";

describe.each([
  ["atlas", full],
  ["atlas-lite", lite],
])("brain dissection on %s", (_label, atlas) => {
  const entry = getDissections(atlas as CatalogueAtlas).find((e) => e.spec.id === "brain")!;
  const { catalogue: cat, plan } = entry;
  const all = [...cat.nodes.values()];
  const meshes = all.filter((n) => n.kind === "mesh");
  const byName = (n: string) => all.find((x) => x.name === n)!;
  const full1 = (id: string) => shift(cat.nodes.get(id)!.bounds!, displacementOf(plan, id, () => 1, () => 1, () => 1));

  it("holds 163 real brain parts, each in exactly one place, none from outside the nervous system", () => {
    expect(meshes).toHaveLength(163);
    expect(partsUnder(cat, "group:brain")).toHaveLength(163);
    expect(new Set(meshes.flatMap((n) => n.partIds)).size).toBe(163);
    for (const n of meshes) expect(n.system, n.name).toBe("nervous");
  });

  it("uses body sides, and puts left on the body's left", () => {
    for (const n of meshes) {
      const cx = (n.bounds![0][0] + n.bounds![1][0]) / 2;
      if (n.side === "left") expect(cx, n.name).toBeGreaterThan(0);
      if (n.side === "right") expect(cx, n.name).toBeLessThan(0);
      if (n.side === "midline") expect(Math.abs(cx), n.name).toBeLessThan(0.01);
    }
  });

  it("follows anatomy where the Brain Mode registry does not", () => {
    // The registry files the superior parietal lobules under the cerebellum; they are parietal cortex.
    expect(pathTo(cat, "ZA-left-superior-parietal-lobule").map((n) => n.name)).toEqual([
      "Brain", "Cerebrum", "Left cerebral hemisphere", "Parietal lobe", "Left superior parietal lobule",
    ]);
    expect(partsUnder(cat, "group:cerebellum").some((p) => p === cat.nodes.get("ZA-left-superior-parietal-lobule")!.partIds[0])).toBe(false);
    // The registry's thalamus group holds the hypothalamus, whose mesh is 47 cm tall; it is left out.
    expect(all.some((n) => n.name === "Hypothalamus")).toBe(false);
    expect(cat.notModelled.join(" ")).toMatch(/Hypothalamus/);
    // The caudate nucleus is in the atlas but not in the registry.
    expect(byName("Left caudate nucleus").parentId).toBe("group:basal-left");
  });

  it("marks the shells: white matter and the lentiform nucleus", () => {
    const shells = meshes.filter((n) => n.shell).map((n) => n.name).sort();
    expect(shells).toEqual([
      "Left lentiform nucleus", "Left white matter of telencephalon",
      "Right lentiform nucleus", "Right white matter of telencephalon",
    ]);
  });

  it("opens as blocks around the diencephalon, nothing cramped, nothing overlapping", () => {
    expect(plan.placed.every((p) => !p.cramped)).toBe(true);
    expect(plan.byNode.get("group:diencephalon")!.vector).toEqual([0, 0, 0]);
    const solid = meshes.filter((n) => !n.shell);
    for (let i = 0; i < solid.length; i++) {
      for (let j = i + 1; j < solid.length; j++) {
        expect(boxesOverlap(full1(solid[i].id), full1(solid[j].id), PADDING * 0.99), `${solid[i].name} / ${solid[j].name}`).toBe(false);
      }
    }
  });

  it("moves the hemispheres to their own sides and keeps shells with them", () => {
    const left = plan.byNode.get("group:hemisphere-left")!.vector;
    const right = plan.byNode.get("group:hemisphere-right")!.vector;
    expect(left[0]).toBeGreaterThan(0);
    expect(right[0]).toBeLessThan(0);
    expect(left[0]).toBeCloseTo(-right[0], 6);
    const wm = byName("Left white matter of telencephalon");
    expect(plan.byNode.get(wm.id)!.vector).toEqual([0, 0, 0]);
    expect(displacementOf(plan, wm.id, () => 1, () => 1, () => 1)).toEqual(left);
  });

  it("is deterministic and closes exactly", () => {
    expect(JSON.stringify(planDissection(cat, BRAIN_SPEC).placed)).toBe(JSON.stringify(plan.placed));
    for (const p of plan.placed) expect(displacementOf(plan, p.nodeId, () => 0, () => 0, () => 0)).toEqual([0, 0, 0]);
  });

  it("carries members with their block when only the blocks are open", () => {
    const gyrus = byName("Left precentral gyrus");
    expect(displacementOf(plan, gyrus.id, () => 1, () => 0, () => 1)).toEqual(plan.byNode.get("group:hemisphere-left")!.vector);
  });
});

describe("entering the brain dissection", () => {
  const entries = getDissections(full as CatalogueAtlas);
  beforeEach(() => {
    useDissectionStore.getState().exit();
    useAnatomyStore.getState().reset();
    useDissectionStore.getState().setEntries(entries);
  });

  it("shows only the nervous system's brain parts and restores everything on exit", () => {
    const before = { ...useAnatomyStore.getState().systemVisibility };
    useDissectionStore.getState().enter("group:brain");
    const during = useAnatomyStore.getState().systemVisibility;
    for (const s of systems) expect(during[s.id], s.id).toBe(s.id === "nervous");
    expect(useDissectionStore.getState().view!.scope.size).toBe(163);
    useDissectionStore.getState().exit();
    expect(useAnatomyStore.getState().systemVisibility).toEqual(before);
  });

  it("puts a single reassembled gyrus fully back, not just back into its block", () => {
    useDissectionStore.getState().enter("group:brain");
    useDissectionStore.getState().setLevel(1);
    const gyrus = [...entries.find((e) => e.spec.id === "brain")!.catalogue.nodes.values()].find((n) => n.name === "Left precentral gyrus")!;
    expect(Math.hypot(...useDissectionStore.getState().targetOffsetOfPart(gyrus.partIds[0]))).toBeGreaterThan(0.03);
    useDissectionStore.getState().reassemble(gyrus.id);
    expect(useDissectionStore.getState().targetOffsetOfPart(gyrus.partIds[0])).toEqual([0, 0, 0]);
  });
});
