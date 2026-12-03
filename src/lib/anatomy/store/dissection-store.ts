"use client";

import { create } from "zustand";
import type { Catalogue } from "@/lib/anatomy/catalogue/types";
import { partsUnder } from "@/lib/anatomy/catalogue/build";
import { displacementOf, shift, type DissectionPlan, type Vec3 } from "@/lib/anatomy/dissection/layout";
import type { DissectionSpec } from "@/lib/anatomy/dissection/spec";
import type { DissectionEntry } from "@/lib/anatomy/dissection/specs";
import { useAnatomyStore } from "@/lib/anatomy/store/anatomy-store";
import { useCameraStore } from "@/lib/anatomy/store/camera-store";
import { systems } from "@/lib/anatomy/systems";
import type { SystemId } from "@/lib/anatomy/types";

/** The dissection slider: 0 assembled, 0.5 parts open, 1 residents (teeth, leaflets, ...) open too. */
export const LEVEL_STOPS = { assembled: 0, bones: 0.5, components: 1 } as const;

export const stageOpenness = (level: number): { bones: number; residents: number } => ({
  bones: Math.max(0, Math.min(1, level / 0.5)),
  residents: Math.max(0, Math.min(1, (level - 0.5) / 0.5)),
});

/** Which parts are shown, ghosted or hidden while dissecting. Drawing state only. */
export interface DissectionView {
  /** Only these parts are drawn at all; everything else is hidden. */
  scope: ReadonlySet<string>;
  hidden: ReadonlySet<string>;
  ghost: ReadonlySet<string>;
}

interface DissectionState {
  /** Every structure that can be dissected, by its root node id. */
  entries: ReadonlyMap<string, DissectionEntry>;
  /** The structure being dissected (kept after exit so the closing animation can finish). */
  spec: DissectionSpec | null;
  catalogue: Catalogue | null;
  plan: DissectionPlan | null;
  active: boolean;
  rootId: string | null;
  /** Where the slider is aiming, 0 to 1. The drawn level eases towards it. */
  level: number;
  /** The group (Skull, Neurocranium, ...) chosen in the tree, kept apart from the selected part. */
  selectedNodeId: string | null;
  hiddenNodeIds: ReadonlySet<string>;
  ghostNodeIds: ReadonlySet<string>;
  isolatedNodeId: string | null;
  /** Nodes put back in place whatever the slider says. */
  reassembledNodeIds: ReadonlySet<string>;
  /** Bones whose residents are opened whatever the slider says. */
  expandedNodeIds: ReadonlySet<string>;
  /** Tree rows that are open. */
  openRows: ReadonlySet<string>;
  /** Visibility before dissecting, restored on exit. */
  savedVisibility: Record<SystemId, boolean> | null;
  view: DissectionView | null;
  /** Bumped to ask the camera to frame the dissection. */
  frameToken: number;

  setEntries: (entries: readonly DissectionEntry[]) => void;
  enter: (rootId: string) => void;
  exit: () => void;
  setLevel: (level: number) => void;
  selectNode: (id: string | null) => void;
  toggleRow: (id: string) => void;
  toggleHidden: (id: string) => void;
  toggleGhost: (id: string) => void;
  isolate: (id: string | null) => void;
  reassemble: (id: string) => void;
  reassembleAll: () => void;
  toggleExpanded: (id: string) => void;
  showAll: () => void;
  frame: () => void;
  /** Where a part is drawn to once the slider settles: its displacement at the target level. */
  targetOffsetOfPart: (partId: string) => Vec3;
}

const NONE: ReadonlySet<string> = new Set();

type Targets = Pick<DissectionState, "level" | "reassembledNodeIds" | "expandedNodeIds">;

/** How open a bone is aiming to be: the slider, unless the bone was put back. */
export const boneOpenTarget = (s: Targets, id: string): number =>
  s.reassembledNodeIds.has(id) ? 0 : stageOpenness(s.level).bones;

/** How far a resident is aiming to slide out of its bone. */
export function residentOpenTarget(s: Targets, plan: DissectionPlan, id: string): number {
  const holder = plan.byNode.get(id)?.holder;
  if (s.reassembledNodeIds.has(id) || (holder && s.reassembledNodeIds.has(holder))) return 0;
  return holder && s.expandedNodeIds.has(holder) ? 1 : stageOpenness(s.level).residents;
}
/** How far a resident rides with its holder: the holder's openness, unless the resident itself was put back. */
export function rideOpenTarget(s: Targets, plan: DissectionPlan, id: string): number {
  const holder = plan.byNode.get(id)?.holder;
  if (!holder || s.reassembledNodeIds.has(id)) return 0;
  return boneOpenTarget(s, holder);
}

const flip = (set: ReadonlySet<string>, id: string): ReadonlySet<string> => {
  const next = new Set(set);
  if (!next.delete(id)) next.add(id);
  return next;
};

function deriveView(s: Pick<DissectionState, "catalogue" | "rootId" | "hiddenNodeIds" | "ghostNodeIds" | "isolatedNodeId">): DissectionView | null {
  const { catalogue, rootId } = s;
  if (!catalogue || !rootId) return null;
  const scope = new Set(partsUnder(catalogue, rootId));
  const hidden = new Set<string>();
  const ghost = new Set<string>();
  for (const id of s.hiddenNodeIds) partsUnder(catalogue, id).forEach((p) => hidden.add(p));
  for (const id of s.ghostNodeIds) partsUnder(catalogue, id).forEach((p) => ghost.add(p));
  if (s.isolatedNodeId) {
    const keep = new Set(partsUnder(catalogue, s.isolatedNodeId));
    for (const p of scope) if (!keep.has(p)) hidden.add(p);
  }
  return { scope, hidden, ghost };
}

export const useDissectionStore = create<DissectionState>((set, get) => {
  /** Apply a change and rebuild the derived view. */
  const update = (patch: Partial<DissectionState>) => {
    set(patch);
    set({ view: deriveView(get()) });
  };

  return {
    entries: new Map(),
    spec: null,
    catalogue: null,
    plan: null,
    active: false,
    rootId: null,
    level: 0,
    selectedNodeId: null,
    hiddenNodeIds: NONE,
    ghostNodeIds: NONE,
    isolatedNodeId: null,
    reassembledNodeIds: NONE,
    expandedNodeIds: NONE,
    openRows: NONE,
    savedVisibility: null,
    view: null,
    frameToken: 0,

    setEntries: (entries) => {
      const map = new Map(entries.map((e) => [e.spec.rootId, e]));
      const same = map.size === get().entries.size && [...map].every(([k, v]) => get().entries.get(k) === v);
      if (!same) set({ entries: map });
    },

    enter: (rootId) => {
      const s = get();
      const entry = s.entries.get(rootId);
      if (!entry || s.active) return;
      const anatomy = useAnatomyStore.getState();
      // Brain Mode and dissection each take over the viewport, so only one can run.
      if (anatomy.brainModeActive) anatomy.exitBrainMode();
      // The whole-body explode would stack on the part-by-part offsets.
      useCameraStore.getState().setExplodeLevel(0);
      // Show only the systems this structure is made of.
      const shown = new Set<string>();
      for (const n of entry.catalogue.nodes.values()) if (n.kind === "mesh") shown.add(n.system);
      const before = { ...useAnatomyStore.getState().systemVisibility };
      for (const sys of systems) useAnatomyStore.getState().setSystemVisible(sys.id, shown.has(sys.id));
      useAnatomyStore.getState().selectStructure(null);
      update({
        spec: entry.spec, catalogue: entry.catalogue, plan: entry.plan,
        active: true, rootId, level: 0, savedVisibility: before, selectedNodeId: rootId,
        openRows: new Set(entry.spec.openRows),
        hiddenNodeIds: NONE, ghostNodeIds: NONE, isolatedNodeId: null,
        reassembledNodeIds: NONE, expandedNodeIds: NONE, frameToken: s.frameToken + 1,
      });
    },

    exit: () => {
      const s = get();
      if (!s.active) return;
      const saved = s.savedVisibility;
      if (saved) for (const sys of systems) useAnatomyStore.getState().setSystemVisible(sys.id, saved[sys.id]);
      useAnatomyStore.getState().selectStructure(null);
      // Back to the complete body: the camera returns to the standard front view.
      useCameraStore.getState().reset();
      update({
        active: false, rootId: null, level: 0, savedVisibility: null, selectedNodeId: null,
        hiddenNodeIds: NONE, ghostNodeIds: NONE, isolatedNodeId: null,
        reassembledNodeIds: NONE, expandedNodeIds: NONE,
      });
    },

    setLevel: (level) => set({ level: Math.max(0, Math.min(1, level)) }),
    selectNode: (id) => set({ selectedNodeId: id }),
    toggleRow: (id) => set((s) => ({ openRows: flip(s.openRows, id) })),
    toggleHidden: (id) => update({ hiddenNodeIds: flip(get().hiddenNodeIds, id) }),
    toggleGhost: (id) => update({ ghostNodeIds: flip(get().ghostNodeIds, id) }),
    isolate: (id) => update({ isolatedNodeId: id === get().isolatedNodeId ? null : id }),

    reassemble: (id) => {
      const s = get();
      const next = new Set(s.reassembledNodeIds).add(id);
      const expanded = new Set(s.expandedNodeIds);
      expanded.delete(id);
      set({ reassembledNodeIds: next, expandedNodeIds: expanded });
    },

    reassembleAll: () => set({ level: 0, reassembledNodeIds: NONE, expandedNodeIds: NONE }),

    toggleExpanded: (id) =>
      set((s) => {
        const reassembled = new Set(s.reassembledNodeIds);
        reassembled.delete(id);
        return { expandedNodeIds: flip(s.expandedNodeIds, id), reassembledNodeIds: reassembled };
      }),

    showAll: () => update({ hiddenNodeIds: NONE, ghostNodeIds: NONE, isolatedNodeId: null }),
    frame: () => set((s) => ({ frameToken: s.frameToken + 1 })),

    targetOffsetOfPart: (partId) => {
      const s = get();
      if (!s.active || !s.catalogue || !s.plan) return [0, 0, 0];
      const nodeId = s.catalogue.nodeOfPart.get(partId);
      if (!nodeId) return [0, 0, 0];
      const plan = s.plan;
      return displacementOf(
        plan,
        nodeId,
        (id) => boneOpenTarget(s, id),
        (id) => residentOpenTarget(s, plan, id),
        (id) => rideOpenTarget(s, plan, id)
      );
    },
  };
});

/** A part's box shifted to where dissection draws it once settled. */
export function displacedBounds(partId: string, bounds: readonly (readonly number[])[]): [number[], number[]] {
  const d = useDissectionStore.getState().targetOffsetOfPart(partId);
  const box = shift(
    [[bounds[0][0], bounds[0][1], bounds[0][2]], [bounds[1][0], bounds[1][1], bounds[1][2]]],
    d
  );
  return [[...box[0]], [...box[1]]];
}
