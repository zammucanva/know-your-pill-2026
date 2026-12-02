import { describe, it, expect, beforeEach } from "bun:test";
import atlas from "../../public/models/atlas.json";
import { getSkullCatalogue } from "@/lib/anatomy/catalogue";
import { planDissection, displacementOf } from "@/lib/anatomy/dissection/layout";
import { useDissectionStore, stageOpenness, boneOpenTarget, residentOpenTarget } from "@/lib/anatomy/store/dissection-store";
import { useAnatomyStore } from "@/lib/anatomy/store/anatomy-store";
import { systems } from "@/lib/anatomy/systems";

const cat = getSkullCatalogue(atlas);
const plan = planDissection(cat);
const part = (name: string) => [...cat.nodes.values()].find((n) => n.name === name)!.partIds[0];
const node = (name: string) => [...cat.nodes.values()].find((n) => n.name === name)!;

beforeEach(() => {
  useDissectionStore.getState().exit();
  useAnatomyStore.getState().reset();
  useDissectionStore.setState({ catalogue: null, plan: null });
  useDissectionStore.getState().setCatalogue(cat, plan);
});

describe("dissection store", () => {
  it("maps the slider to two stages", () => {
    expect(stageOpenness(0)).toEqual({ bones: 0, residents: 0 });
    expect(stageOpenness(0.5)).toEqual({ bones: 1, residents: 0 });
    expect(stageOpenness(1)).toEqual({ bones: 1, residents: 1 });
    expect(stageOpenness(0.25).bones).toBeCloseTo(0.5);
  });

  it("shows only the skeleton while dissecting and restores the previous visibility on exit", () => {
    const anatomy = useAnatomyStore.getState();
    anatomy.setSystemVisible("reproductive", true);
    const before = { ...useAnatomyStore.getState().systemVisibility };
    useDissectionStore.getState().enter("group:skull");
    const during = useAnatomyStore.getState().systemVisibility;
    for (const s of systems) expect(during[s.id], s.id).toBe(s.id === "skeletal");
    useDissectionStore.getState().exit();
    expect(useAnatomyStore.getState().systemVisibility).toEqual(before);
    expect(useDissectionStore.getState().active).toBe(false);
  });

  it("leaves Brain Mode when dissection starts", () => {
    useAnatomyStore.getState().enterBrainMode();
    useDissectionStore.getState().enter("group:skull");
    expect(useAnatomyStore.getState().brainModeActive).toBe(false);
  });

  it("draws only the skull, minus anything hidden, and isolates a branch", () => {
    const s = useDissectionStore.getState();
    s.enter("group:skull");
    const skullParts = useDissectionStore.getState().view!.scope;
    expect(skullParts.has(part("Frontal bone"))).toBe(true);
    expect(skullParts.size).toBe(23 + 8 + 6 + 28);
    useDissectionStore.getState().toggleHidden(node("Mandible").id);
    expect(useDissectionStore.getState().view!.hidden.has(part("Mandible"))).toBe(true);
    useDissectionStore.getState().toggleHidden(node("Mandible").id);
    expect(useDissectionStore.getState().view!.hidden.size).toBe(0);
    useDissectionStore.getState().isolate("group:neurocranium");
    const view = useDissectionStore.getState().view!;
    expect(view.hidden.has(part("Mandible"))).toBe(true);
    expect(view.hidden.has(part("Frontal bone"))).toBe(false);
    useDissectionStore.getState().showAll();
    expect(useDissectionStore.getState().view!.hidden.size).toBe(0);
  });

  it("puts a reassembled bone back and keeps its residents with it", () => {
    const s = useDissectionStore.getState();
    s.enter("group:skull");
    s.setLevel(1);
    const mandible = node("Mandible");
    const tooth = node("Right lower canine");
    expect(Math.hypot(...useDissectionStore.getState().targetOffsetOfPart(mandible.partIds[0]))).toBeGreaterThan(0.05);
    useDissectionStore.getState().reassemble(mandible.id);
    expect(useDissectionStore.getState().targetOffsetOfPart(mandible.partIds[0])).toEqual([0, 0, 0]);
    expect(useDissectionStore.getState().targetOffsetOfPart(tooth.partIds[0])).toEqual([0, 0, 0]);
    useDissectionStore.getState().reassembleAll();
    expect(useDissectionStore.getState().level).toBe(0);
    expect(useDissectionStore.getState().reassembledNodeIds.size).toBe(0);
  });

  it("can open one bone's contents while the rest stays closed", () => {
    const s = useDissectionStore.getState();
    s.enter("group:skull");
    s.setLevel(0.5);
    const holder = node("Left temporal bone");
    const malleus = node("Left malleus");
    const closed = useDissectionStore.getState().targetOffsetOfPart(malleus.partIds[0]);
    expect(closed).toEqual(plan.byNode.get(holder.id)!.vector);
    s.toggleExpanded(holder.id);
    const state = useDissectionStore.getState();
    expect(residentOpenTarget(state, plan, malleus.id)).toBe(1);
    expect(state.targetOffsetOfPart(malleus.partIds[0])).toEqual(displacementOf(plan, malleus.id, () => 1, () => 1));
    expect(boneOpenTarget(state, holder.id)).toBe(1);
  });

  it("does nothing to part positions when not dissecting", () => {
    expect(useDissectionStore.getState().targetOffsetOfPart(part("Mandible"))).toEqual([0, 0, 0]);
  });
});
