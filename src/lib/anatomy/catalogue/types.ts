/**
 * The anatomy hierarchy catalogue: every structure the dissection studio can open, with its place
 * in a part-of tree. It is generic; the skull is the first definition (skull.ts), others follow.
 *
 * Three kinds of node, never mixed up:
 *  - "mesh":    backed by exactly one real 3D part in the atlas.
 *  - "group":   a grouping with no mesh of its own; its geometry is its descendants'.
 *  - "concept": a named structure with NO 3D geometry in the atlas. It may be listed but never drawn,
 *               selected in 3D or exploded. (None are created yet; see `notModelled`.)
 */
export type NodeKind = "mesh" | "group" | "concept";

export type Side = "left" | "right" | "midline";

/** How a node relates to its parent. */
export type Relation =
  /** A component of the parent: the parent is made of it. */
  | "part-of"
  /** An air space or cavity of the parent bone, modelled as its own mesh. */
  | "cavity-of"
  /** Listed under the parent for navigation only (not a component of it). */
  | "associated-with";

export type Box = readonly [readonly [number, number, number], readonly [number, number, number]];

export interface CatalogueNode {
  /** Stable. Mesh nodes use the atlas concept id (ZA-frontal-bone); groups use a "group:" id. */
  id: string;
  name: string;
  /** Terminologia Anatomica term. Always unreviewed until a qualified person checks it. */
  latinName?: string;
  parentId: string | null;
  relation: Relation;
  childIds: string[];
  system: string;
  region: string;
  side: Side | null;
  kind: NodeKind;
  /** Atlas part ids drawn for this node (one for a mesh, none for a group or concept). */
  partIds: string[];
  /** Where the structure came from, for the licence and provenance record. */
  source: string;
  /** The identifier in the source dataset (here the atlas concept id). */
  sourceId: string | null;
  classification: string | null;
  /** The structure this one sits inside, which decides how it moves when the parent is opened. */
  residesIn: string | null;
  /** Box around the node's own geometry or, for a group, all of its descendants. Assembled position. */
  bounds: Box | null;
  /** Why this node is where it is in the tree. */
  basis: string;
  /** Text here has not been checked by a qualified medical reviewer. */
  reviewed: false;
  /**
   * A shell or an overlapping duplicate (white matter around the cortex, a combined nucleus that repeats its
   * parts). It moves with its group, never slides out on its own, and is left out of overlap checks.
   */
  shell: boolean;
}

/** What a catalogue definition says about one node, before it is matched to the atlas. */
export interface NodeDefinition {
  /** Exact atlas part name for a mesh node; absent for a group. */
  partName?: string;
  /** Or the atlas concept id, for a mesh node (its single part is used). */
  conceptId?: string;
  /** See CatalogueNode.shell. */
  shell?: boolean;
  /** Display name, if different from the atlas name. */
  name?: string;
  /** Required for a group; for a mesh node it is taken from the atlas concept. */
  id?: string;
  latinName?: string;
  parent: string | null;
  relation?: Relation;
  classification?: string;
  residesIn?: string;
  /** A body side, "midline", or null for a structure whose names use its own sides (the heart's). */
  side?: Side | null;
  region: string;
  basis?: string;
}

export interface CatalogueDefinition {
  /** Short id, for example "skull". */
  id: string;
  source: string;
  /** Structures that belong here anatomically but have no geometry in the atlas. Documentation only. */
  notModelled: readonly string[];
  nodes: readonly NodeDefinition[];
}

export interface Catalogue {
  id: string;
  nodes: ReadonlyMap<string, CatalogueNode>;
  rootIds: readonly string[];
  notModelled: readonly string[];
  /** Mesh nodes of this catalogue by atlas part id. */
  nodeOfPart: ReadonlyMap<string, string>;
}
