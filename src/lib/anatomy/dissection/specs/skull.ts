import { SKULL_CATALOGUE } from "../../catalogue/skull";
import type { Catalogue, CatalogueNode } from "../../catalogue/types";
import { boundsOfNodes, centre, normalise } from "../layout";
import type { DissectionSpec, Seed } from "../spec";

/**
 * Skull bones: y is up, z is forward (the face), x is the body's left. The list order is the placement
 * order: the sphenoid stays put and the rest open around it. Directions are for the left-hand bone of a
 * pair; the right-hand one is mirrored.
 */
const BONE_SEEDS: [string, Seed][] = [
  ["Sphenoid bone", { dir: [0, 0, 0], start: 0 }],
  ["Occipital bone", { dir: [0, -0.2, -1], start: 0.03 }],
  ["Frontal bone", { dir: [0, 0.35, 1], start: 0.03 }],
  ["parietal bone", { dir: [1, 0.8, -0.1], start: 0.03 }],
  ["temporal bone", { dir: [1, -0.15, -0.2], start: 0.03 }],
  // In front of the sphenoid, behind the nasal bones: forward and a little down, which is where it sits.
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
  const seed = (BONE_SEEDS.find(([k]) => k === node.name) ?? BONE_SEEDS.find(([k]) => k === baseName(node)))?.[1];
  if (!seed) return null;
  // Mirror to the right-hand side; a midline structure never moves sideways.
  const x = node.side === "right" ? -Math.abs(seed.dir[0]) : node.side === "left" ? Math.abs(seed.dir[0]) : node.side === "midline" ? 0 : seed.dir[0];
  return { dir: [x, seed.dir[1], seed.dir[2]], start: seed.start };
}

function movers(cat: Catalogue): { node: CatalogueNode; seed: Seed }[] {
  const rank = (n: CatalogueNode) => {
    const i = BONE_SEEDS.findIndex(([k]) => k === n.name || k === baseName(n));
    return i < 0 ? 999 : i * 2 + (n.side === "right" ? 1 : 0);
  };
  return [...cat.nodes.values()]
    .filter((n) => n.kind === "mesh" && !n.residesIn && seedFor(n))
    .sort((a, b) => rank(a) - rank(b))
    .map((node) => ({ node, seed: seedFor(node)! }));
}

/**
 * Teeth fan out from the middle of their arch, ossicles leave sideways, sinuses and air cells leave
 * forward and up.
 */
function residentSeed(node: CatalogueNode, _holder: CatalogueNode, siblings: CatalogueNode[]): Seed {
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
  return { dir: [0, 0.6, 1], start: 0.02 };
}

export const SKULL_SPEC: DissectionSpec = {
  id: "skull",
  noun: "skull",
  partsLabel: "Bones",
  rootId: "group:skull",
  catalogue: SKULL_CATALOGUE,
  movers,
  residentSeed,
  openRows: ["group:skeleton", "group:skull", "group:neurocranium", "group:viscerocranium"],
  detailPack: "/models/detail-skull.json",
};
