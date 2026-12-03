import { HEART_CATALOGUE } from "../../catalogue/heart";
import type { Catalogue, CatalogueNode } from "../../catalogue/types";
import { centre, normalise } from "../layout";
import type { DissectionSpec, Seed } from "../spec";

/**
 * Heart chambers open around the left ventricle, which stays put. Directions are body-space (x is the
 * body's left, y up, z forward) and follow where each chamber lies against the left ventricle: the right
 * ventricle in front and to the right, the right atrium to the right, the left atrium behind and above,
 * the coronary sinus behind and below.
 */
const CHAMBER_SEEDS: [string, Seed][] = [
  ["Left ventricle", { dir: [0, 0, 0], start: 0 }],
  ["Right ventricle", { dir: [-0.6, -0.1, 1], start: 0.02 }],
  ["Right atrium", { dir: [-1, 0.3, 0], start: 0.02 }],
  ["Left atrium", { dir: [0.2, 0.6, -1], start: 0.02 }],
  ["Coronary sinus", { dir: [0.3, -0.6, -1], start: 0.02 }],
];

function movers(cat: Catalogue): { node: CatalogueNode; seed: Seed }[] {
  const out: { node: CatalogueNode; seed: Seed }[] = [];
  for (const [name, seed] of CHAMBER_SEEDS) {
    const node = [...cat.nodes.values()].find((n) => n.name === name && n.kind === "mesh");
    if (node) out.push({ node, seed });
  }
  return out;
}

/** Leaflets and papillary muscles leave their chamber outward, away from its middle. */
function residentSeed(node: CatalogueNode, holder: CatalogueNode): Seed {
  const c = centre(node.bounds!);
  const h = centre(holder.bounds!);
  const away: [number, number, number] = [c[0] - h[0], c[1] - h[1], c[2] - h[2]];
  const flat = Math.hypot(...away) < 1e-6;
  return { dir: normalise(flat ? [0, 1, 0] : away), start: 0.02 };
}

export const HEART_SPEC: DissectionSpec = {
  id: "heart",
  noun: "heart",
  partsLabel: "Chambers",
  rootId: "group:heart",
  catalogue: HEART_CATALOGUE,
  movers,
  residentSeed,
  openRows: ["group:heart", "group:valves"],
};
