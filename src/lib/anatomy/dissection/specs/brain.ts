import { BRAIN_CATALOGUE } from "../../catalogue/brain";
import type { Catalogue, CatalogueNode } from "../../catalogue/types";
import { centre, normalise } from "../layout";
import type { DissectionSpec, Seed } from "../spec";

/**
 * The brain opens as blocks around the diencephalon, which stays put. Directions are body-space (x is the
 * body's left, y up, z forward). The two hemispheres open sideways like a book, the deep nuclei and limbic
 * structures leave forward and down, the commissures lift out upward, and the brainstem and cerebellum
 * step down and back. A paired block is given for the left; the right is mirrored.
 */
const BLOCK_SEEDS: [string, Seed][] = [
  ["group:diencephalon", { dir: [0, 0, 0], start: 0 }],
  ["group:hemisphere-left", { dir: [1, 0.4, 0], start: 0.04 }],
  ["group:hemisphere-right", { dir: [-1, 0.4, 0], start: 0.04 }],
  ["group:basal-left", { dir: [0.8, 0.2, 0.6], start: 0.02 }],
  ["group:basal-right", { dir: [-0.8, 0.2, 0.6], start: 0.02 }],
  ["group:limbic-left", { dir: [0.9, -0.7, -0.2], start: 0.02 }],
  ["group:limbic-right", { dir: [-0.9, -0.7, -0.2], start: 0.02 }],
  ["group:commissures", { dir: [0, 1, 0.2], start: 0.03 }],
  ["group:ventricles", { dir: [0, -0.6, 0.8], start: 0.02 }],
  ["group:midbrain", { dir: [0, -0.4, -0.6], start: 0.02 }],
  ["group:pons", { dir: [0, -0.8, 0.3], start: 0.02 }],
  ["group:medulla", { dir: [0, -1, -0.1], start: 0.04 }],
  ["group:cerebellum", { dir: [0, -0.5, -1], start: 0.03 }],
];

function movers(cat: Catalogue): { node: CatalogueNode; seed: Seed }[] {
  const out: { node: CatalogueNode; seed: Seed }[] = [];
  for (const [id, seed] of BLOCK_SEEDS) {
    const node = cat.nodes.get(id);
    if (node) out.push({ node, seed });
  }
  return out;
}

/** Members leave their block outward, away from the block's middle. */
function residentSeed(node: CatalogueNode, holder: CatalogueNode): Seed {
  const c = centre(node.bounds!);
  const h = centre(holder.bounds!);
  const away: [number, number, number] = [c[0] - h[0], c[1] - h[1], c[2] - h[2]];
  const flat = Math.hypot(...away) < 1e-6;
  return { dir: normalise(flat ? [0, 1, 0] : away), start: 0.01 };
}

export const BRAIN_SPEC: DissectionSpec = {
  id: "brain",
  noun: "brain",
  partsLabel: "Regions",
  rootId: "group:brain",
  catalogue: BRAIN_CATALOGUE,
  movers,
  residentSeed,
  openRows: ["group:brain", "group:cerebrum", "group:brainstem"],
};
