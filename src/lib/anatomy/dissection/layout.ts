/**
 * Deterministic exploded layout for a catalogue.
 *
 * Each structure is given a direction that makes anatomical sense (the frontal bone moves forward and
 * up, a left bone moves to the left, and so on) and is slid out along it until its box is clear of every
 * structure placed before it. The result depends only on the catalogue and its order, so the same
 * skull always opens the same way, and nothing can end up overlapping because the solver refuses to
 * stop until it is clear (or reports that it ran out of room).
 *
 * Two stages:
 *  - bones (stage 1) separate from each other;
 *  - residents (stage 2: teeth, ossicles, sinuses, air cells) first ride along with the bone that holds
 *    them, then slide out of it.
 */
import type { Box, Catalogue, CatalogueNode } from "../catalogue/types";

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
  /** Stage 1: the full displacement. Stage 2: displacement relative to where the holding bone ends up. */
  vector: Vec3;
  /** The bone a stage 2 resident rides with. */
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

function normalise(v: Vec3): Vec3 {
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

const centre = (b: Box): Vec3 => [
  (b[0][0] + b[1][0]) / 2, (b[0][1] + b[1][1]) / 2, (b[0][2] + b[1][2]) / 2,
];

/** A direction for a structure and how far to start sliding. Left-hand values; right is mirrored in x. */
interface Seed {
  dir: Vec3;
  start: number;
}

/**
 * Skull bones: y is up, z is forward (the face), x is the body's left. The order is the placement
 * order: the sphenoid stays put and the rest open around it.
 */
const BONE_SEEDS: [string, Seed][] = [
  ["Sphenoid bone", { dir: [0, 0, 0], start: 0 }],
  ["Occipital bone", { dir: [0, -0.2, -1], start: 0.03 }],
  ["Frontal bone", { dir: [0, 0.35, 1], start: 0.03 }],
  ["parietal bone", { dir: [1, 0.8, -0.1], start: 0.03 }],
  ["temporal bone", { dir: [1, -0.15, -0.2], start: 0.03 }],
  ["Ethmoid bone", { dir: [0, -0.3, 1], start: 0.03 }],
  ["zygomatic bone", { dir: [1, 0, 0.6], start: 0.03 }],
  ["maxilla", { dir: [0.6, -0.3, 1], start: 0.03 }],
  ["palatine bone", { dir: [0.4, -0.8, 0.3], start: 0.03 }],
  ["inferior nasal concha bone", { dir: [0.8, -0.6, 0.5], start: 0.03 }],
  ["Vomer", { dir: [0, -1, 0.4], start: 0.03 }],
  ["lacrimal bone", { dir: [1, 0.3, 0.7], start: 0.03 }],
  ["nasal bone", { dir: [0.15, 0.6, 1], start: 0.03 }],
  ["Mandible", { dir: [0, -1, 0.35], start: 0.06 }],
  ["Hyoid bone", { dir: [0, -1, -0.1], start: 0.1 }],
];

const baseName = (n: CatalogueNode) => n.name.replace(/^(Left|Right) /, "");

function seedFor(node: CatalogueNode): Seed | null {
  const exact = BONE_SEEDS.find(([k]) => k === node.name)?.[1];
  const sided = BONE_SEEDS.find(([k]) => k === baseName(node))?.[1];
  const seed = exact ?? sided;
  if (!seed) return null;
  // Mirror to the right-hand side; a midline structure never moves sideways.
  const x = node.side === "right" ? -Math.abs(seed.dir[0]) : node.side === "left" ? Math.abs(seed.dir[0]) : 0;
  return { dir: [x, seed.dir[1], seed.dir[2]], start: seed.start };
}

/** The order in which bones are placed. */
function boneOrder(cat: Catalogue): CatalogueNode[] {
  const rank = (n: CatalogueNode) => {
    const i = BONE_SEEDS.findIndex(([k]) => k === n.name || k === baseName(n));
    return i < 0 ? 999 : i * 2 + (n.side === "right" ? 1 : 0);
  };
  return [...cat.nodes.values()]
    .filter((n) => n.kind === "mesh" && !n.residesIn && seedFor(n))
    .sort((a, b) => rank(a) - rank(b));
}

/**
 * Directions for residents, from where they sit relative to what holds them. Teeth fan out from the
 * middle of their arch, ossicles leave sideways, sinuses and air cells leave forward and up.
 */
function residentSeed(node: CatalogueNode, holder: CatalogueNode, siblings: CatalogueNode[]): Seed {
  const c = centre(node.bounds!);
  if (node.classification === "Tooth") {
    const arch = centre(boundsOfNodes(siblings));
    const radial = normalise([c[0] - arch[0], 0, c[2] - arch[2]]);
    const axial = node.name.includes(" upper ") ? -0.45 : 0.45;
    return { dir: [radial[0], axial, radial[2]], start: 0.02 };
  }
  if (node.classification === "Auditory ossicle") {
    return { dir: [node.side === "right" ? -1 : 1, -0.15, 0], start: 0.02 };
  }
  const x = node.side === "right" ? -0.4 : node.side === "left" ? 0.4 : 0;
  if (/anterior/.test(node.name)) return { dir: [x, 0.4, 1], start: 0.02 };
  if (/posterior/.test(node.name)) return { dir: [x, 0.4, -1], start: 0.02 };
  if (/middle/.test(node.name)) return { dir: [x * 2, 1, 0.1], start: 0.02 };
  void holder;
  return { dir: [0, 0.6, 1], start: 0.02 };
}

function boundsOfNodes(nodes: CatalogueNode[]): Box {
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

export function planDissection(cat: Catalogue): DissectionPlan {
  const placed: PlacedNode[] = [];
  const byNode = new Map<string, PlacedNode>();
  const final = new Map<string, Box>(); // boxes of everything placed, where it ends up
  const obstacles = () => [...final.values()];

  // Stage 1: bones open around the anchor.
  for (const node of boneOrder(cat)) {
    const seed = seedFor(node)!;
    const isAnchor = seed.dir[0] === 0 && seed.dir[1] === 0 && seed.dir[2] === 0;
    const result = isAnchor
      ? { vector: [0, 0, 0] as Vec3, clear: true }
      : slideClear(node.bounds!, seed.dir, seed.start, obstacles());
    const p: PlacedNode = { nodeId: node.id, stage: 1, vector: result.vector, holder: null, cramped: !result.clear };
    placed.push(p);
    byNode.set(node.id, p);
    final.set(node.id, shift(node.bounds!, result.vector));
  }

  // Stage 2: residents ride with their holder, then slide out of everything.
  const residents = [...cat.nodes.values()].filter((n) => n.kind === "mesh" && n.residesIn);
  const groupsOfHolder = new Map<string, CatalogueNode[]>();
  for (const r of residents) groupsOfHolder.set(r.parentId ?? "", [...(groupsOfHolder.get(r.parentId ?? "") ?? []), r]);

  for (const node of residents) {
    const holder = cat.nodes.get(node.residesIn!)!;
    const holderPlan = byNode.get(holder.id);
    if (!holderPlan) continue; // the holder has no layout: leave the resident with it
    const ride = holderPlan.vector;
    const seed = residentSeed(node, holder, groupsOfHolder.get(node.parentId ?? "") ?? [node]);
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
  open2: (nodeId: string) => number
): Vec3 {
  const p = plan.byNode.get(nodeId);
  if (!p) return [0, 0, 0];
  if (p.stage === 1) return scale(p.vector, open1(nodeId));
  const holder = plan.byNode.get(p.holder!);
  const ride = holder ? scale(holder.vector, open1(p.holder!)) : ([0, 0, 0] as Vec3);
  return add(ride, scale(p.vector, open2(nodeId)));
}
