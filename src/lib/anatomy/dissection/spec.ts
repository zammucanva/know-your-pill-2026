import type { Catalogue, CatalogueDefinition, CatalogueNode } from "../catalogue/types";
import type { Vec3 } from "./layout";

/** A direction to slide in and how far from the structure's place to start. */
export interface Seed {
  dir: Vec3;
  start: number;
}

/**
 * Everything specific to dissecting one structure. The layout engine, the store and the screens are
 * generic and read these.
 */
export interface DissectionSpec {
  /** Short id, for example "skull". */
  id: string;
  /** Used in labels: "Dissect the skull", "Reassemble skull". */
  noun: string;
  /** Label of the middle slider stop: "Bones", "Chambers". */
  partsLabel: string;
  /** The tree node shown as the root of the dissection. */
  rootId: string;
  catalogue: CatalogueDefinition;
  /**
   * Stage 1 movers in placement order, each with its seed. A zero direction keeps a mover in place. A mover
   * may be a group: it then moves as one block (every mesh below it, shells included), and its members
   * slide out of the block at stage 2.
   */
  movers: (cat: Catalogue) => { node: CatalogueNode; seed: Seed }[];
  /** Where a resident (stage 2) slides to, given what holds it and its siblings. */
  residentSeed: (node: CatalogueNode, holder: CatalogueNode, siblings: CatalogueNode[]) => Seed;
  /** Tree rows open when the dissection starts. */
  openRows: readonly string[];
  /**
   * A detail pack (scripts/anatomy/export_detail.py): the structure's parts at full source detail. The page
   * downloads it only when this dissection opens and swaps those parts in; until then, and if it fails,
   * the atlas copies show.
   */
  detailPack?: string;
}
