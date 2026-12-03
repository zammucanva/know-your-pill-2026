/**
 * Deterministic exploded layout for a catalogue.
 *
 * Each structure is given a direction that makes anatomical sense (the frontal bone moves forward and
 * up, a left bone moves to the left, and so on) and is slid out along it until its box is clear of every
 * structure placed before it. The result depends only on the catalogue and its spec, so the same
 * structure always opens the same way, and nothing can end up overlapping because the solver refuses to
 * stop until it is clear (or reports that it ran out of room).
 *
 * Two stages:
 *  - movers (stage 1: the bones of the skull, the chambers of the heart) separate from each other;
 *  - residents (stage 2: teeth, ossicles, valve leaflets, papillary muscles) first ride along with the
 *    mover that holds them, then slide out of it.
 *
 * What is specific to one structure (which directions, in which order) lives in a DissectionSpec.
 */
import type { Box, Catalogue, CatalogueNode } from "../catalogue/types";
import type { DissectionSpec } from "./spec";

export type Vec3 = [number, number, number];

/** Gap kept between neighbouring structures, in metres. */
export const PADDING = 0.003;
/** Step along the ray when sliding a structure out, in metres. */
const STEP = 0.004;
/** The furthest a structure may travel from its place, in metres. */
export const MAX_TRAVEL = 0.45;

export interface PlacedNode {
  nodeId: string;
  stage: 1 | 2;
  /** Stage 1: the full displacement. Stage 2: displacement relative to where the holding mover ends up. */
  vector: Vec3;
  /** The mover a stage 2 resident rides with. */
  holder: string | null;
  /** The structure ran out of room before it was clear of everything. */
  cramped: boolean;
}

export interface DissectionPlan {
  catalogueId: string;
  /** In placement order. */
  placed: PlacedNode[];
  byNode: ReadonlyMap<string, PlacedNode>;
}

export const shift = (b: Box, v: Vec3): Box => [
  [b[0][0] + v[0], b[0][1] + v[1], b[0][2] + v[2]],
  [b[1][0] + v[0], b[1][1] + v[1], b[1][2] + v[2]],
];

export function boxesOverlap(a: Box, b: Box, pad = 0): boolean {
  for (let i = 0; i < 3; i++) {
    if (a[1][i] + pad <= b[0][i] || b[1][i] + pad <= a[0][i]) return false;
  }
  return true;
}

export function normalise(v: Vec3): Vec3 {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
}

const add = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
// `+ 0` turns -0 into 0, so a closed structure is exactly where it started.
const scale = (v: Vec3, s: number): Vec3 => [v[0] * s + 0, v[1] * s + 0, v[2] * s + 0];

/**
 * Slide `box` out along `dir` from `start` until it is clear of every obstacle, or travel runs out.
 * Returns the displacement and whether it ended up clear.
 */
export function slideClear(
  box: Box,
  dir: Vec3,
  start: number,
  obstacles: readonly Box[],
  origin: Vec3 = [0, 0, 0]
): { vector: Vec3; clear: boolean } {
  const d = normalise(dir);
  for (let s = start; s <= MAX_TRAVEL; s += STEP) {
    const v = add(origin, scale(d, s));
    const moved = shift(box, v);
    if (!obstacles.some((o) => boxesOverlap(moved, o, PADDING))) return { vector: v, clear: true };
  }
  return { vector: add(origin, scale(d, MAX_TRAVEL)), clear: false };
}

export const centre = (b: Box): Vec3 => [
  (b[0][0] + b[1][0]) / 2, (b[0][1] + b[1][1]) / 2, (b[0][2] + b[1][2]) / 2,
];

export function boundsOfNodes(nodes: readonly CatalogueNode[]): Box {
  const min: Vec3 = [Infinity, Infinity, Infinity];
  const max: Vec3 = [-Infinity, -Infinity, -Infinity];
  for (const n of nodes) {
    for (let i = 0; i < 3; i++) {
      min[i] = Math.min(min[i], n.bounds![0][i]);
      max[i] = Math.max(max[i], n.bounds![1][i]);
    }
  }
  return [min, max];
}

/**
 * Like slideClear, for a block of boxes that move together: slide until none of them overlaps an obstacle.
 * Testing the member boxes (not one box around them all) matters for nested structures.
 */
export function slideClearMany(
  boxes: readonly Box[],
  dir: Vec3,
  start: number,
  obstacles: readonly Box[]
): { vector: Vec3; clear: boolean } {
  const d = normalise(dir);
  for (let s = start; s <= MAX_TRAVEL; s += STEP) {
    const v = scale(d, s);
    if (!boxes.some((box) => obstacles.some((o) => boxesOverlap(shift(box, v), o, PADDING)))) {
      return { vector: v, clear: true };
    }
  }
  return { vector: scale(d, MAX_TRAVEL), clear: false };
}

/** Every mesh node at or below a node, in tree order. */
function meshesUnder(cat: Catalogue, id: string): CatalogueNode[] {
  const out: CatalogueNode[] = [];
  const walk = (nid: string) => {
    const n = cat.nodes.get(nid);
    if (!n) return;
    if (n.kind === "mesh") out.push(n);
    n.childIds.forEach(walk);
  };
  walk(id);
  return out;
}

export function planDissection(cat: Catalogue, spec: DissectionSpec): DissectionPlan {
  const placed: PlacedNode[] = [];
  const byNode = new Map<string, PlacedNode>();
  const final = new Map<string, Box>(); // boxes of everything placed, where it ends up
  const obstacles = () => [...final.values()];
  /** Members of group movers: they ride with their group, then slide out at stage 2. */
  const members: { node: CatalogueNode; holder: CatalogueNode }[] = [];

  // Stage 1: movers open around the anchor (a mover with a zero direction stays put).
  for (const { node, seed } of spec.movers(cat)) {
    const isAnchor = seed.dir[0] === 0 && seed.dir[1] === 0 && seed.dir[2] === 0;
    if (node.kind === "group") {
      const meshes = meshesUnder(cat, node.id);
      const solid = meshes.filter((m) => !m.shell);
      const result = isAnchor
        ? { vector: [0, 0, 0] as Vec3, clear: true }
        : slideClearMany(solid.map((m) => m.bounds!), seed.dir, seed.start, obstacles());
      const p: PlacedNode = { nodeId: node.id, stage: 1, vector: result.vector, holder: null, cramped: !result.clear };
      placed.push(p);
      byNode.set(node.id, p);
      for (const m of meshes) {
        members.push({ node: m, holder: node });
        if (!m.shell) final.set(m.id, shift(m.bounds!, result.vector));
      }
      continue;
    }
    const result = isAnchor
      ? { vector: [0, 0, 0] as Vec3, clear: true }
      : slideClear(node.bounds!, seed.dir, seed.start, obstacles());
    const p: PlacedNode = { nodeId: node.id, stage: 1, vector: result.vector, holder: null, cramped: !result.clear };
    placed.push(p);
    byNode.set(node.id, p);
    final.set(node.id, shift(node.bounds!, result.vector));
  }

  // Stage 2: residents ride with their holder, then slide out of everything placed before them. A group's
  // members first leave the obstacle list, so none of them is blocked by its own earlier place.
  for (const m of members) final.delete(m.node.id);
  const residents: { node: CatalogueNode; holder: CatalogueNode }[] = [
    ...[...cat.nodes.values()]
      .filter((n) => n.kind === "mesh" && n.residesIn)
      .map((node) => ({ node, holder: cat.nodes.get(node.residesIn!)! })),
    ...members,
  ];
  const siblingsOf = new Map<string, CatalogueNode[]>();
  for (const r of residents) siblingsOf.set(r.node.parentId ?? "", [...(siblingsOf.get(r.node.parentId ?? "") ?? []), r.node]);

  for (const { node, holder } of residents) {
    const holderPlan = byNode.get(holder.id);
    if (!holderPlan || byNode.has(node.id)) continue; // no layout for the holder, or already a mover
    const ride = holderPlan.vector;
    if (node.shell) {
      // Stays with its group and is not an obstacle to anything.
      const p: PlacedNode = { nodeId: node.id, stage: 2, vector: [0, 0, 0], holder: holder.id, cramped: false };
      placed.push(p);
      byNode.set(node.id, p);
      continue;
    }
    const seed = spec.residentSeed(node, holder, siblingsOf.get(node.parentId ?? "") ?? [node]);
    const result = slideClear(node.bounds!, seed.dir, seed.start, obstacles(), ride);
    const p: PlacedNode = {
      nodeId: node.id, stage: 2,
      vector: [result.vector[0] - ride[0], result.vector[1] - ride[1], result.vector[2] - ride[2]],
      holder: holder.id, cramped: !result.clear,
    };
    placed.push(p);
    byNode.set(node.id, p);
    final.set(node.id, shift(node.bounds!, result.vector));
  }

  return { catalogueId: cat.id, placed, byNode };
}

/** The box around a node's whole subtree with everything fully open, for framing the camera. */
export function openedBounds(cat: Catalogue, plan: DissectionPlan, rootId: string): Box | null {
  const min: Vec3 = [Infinity, Infinity, Infinity];
  const max: Vec3 = [-Infinity, -Infinity, -Infinity];
  const walk = (id: string) => {
    const n = cat.nodes.get(id);
    if (!n) return;
    if (n.bounds && n.kind === "mesh") {
      const b = shift(n.bounds, displacementOf(plan, id, () => 1, () => 1));
      for (let i = 0; i < 3; i++) {
        min[i] = Math.min(min[i], b[0][i]);
        max[i] = Math.max(max[i], b[1][i]);
      }
    }
    n.childIds.forEach(walk);
  };
  walk(rootId);
  return min[0] === Infinity ? null : [min, max];
}

/**
 * Where a node is displaced to, given how open each stage is for it (0 to 1). Stage 1 nodes follow
 * `open1`; a resident rides with its holder by the holder's `open1` and slides out by its own `open2`.
 * With both at zero every node is exactly where it started.
 */
export function displacementOf(
  plan: DissectionPlan,
  nodeId: string,
  open1: (nodeId: string) => number,
  open2: (nodeId: string) => number,
  /** How far a resident rides with its holder; by default the holder's own openness. */
  ride: (nodeId: string) => number = (id) => open1(plan.byNode.get(id)!.holder!)
): Vec3 {
  const p = plan.byNode.get(nodeId);
  if (!p) return [0, 0, 0];
  if (p.stage === 1) return scale(p.vector, open1(nodeId));
  const holder = plan.byNode.get(p.holder!);
  const carried = holder ? scale(holder.vector, ride(nodeId)) : ([0, 0, 0] as Vec3);
  return add(carried, scale(p.vector, open2(nodeId)));
}
