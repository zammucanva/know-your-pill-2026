import type {
  Box, Catalogue, CatalogueDefinition, CatalogueNode, NodeDefinition, Side,
} from "./types";

/** The part of the atlas the catalogue needs. Both atlas.json and atlas-lite.json satisfy it. */
export interface CatalogueAtlas {
  parts: { id: string; name: string; conceptId: string; system: string; bounds: readonly (readonly number[])[] }[];
  concepts: { id: string; name: string; elements: string[] }[];
}

export class CatalogueError extends Error {}

function union(boxes: readonly Box[]): Box | null {
  if (!boxes.length) return null;
  const min: [number, number, number] = [Infinity, Infinity, Infinity];
  const max: [number, number, number] = [-Infinity, -Infinity, -Infinity];
  for (const b of boxes) {
    for (let i = 0; i < 3; i++) {
      min[i] = Math.min(min[i], b[0][i]);
      max[i] = Math.max(max[i], b[1][i]);
    }
  }
  return [min, max];
}

/** Side from the leading word of the atlas name, as the atlas names every paired structure. */
function sideOfName(name: string): Side | undefined {
  if (/^left\b/i.test(name)) return "left";
  if (/^right\b/i.test(name)) return "right";
  return undefined;
}

/**
 * Match a definition to the atlas and build the tree. Throws a CatalogueError for anything that cannot be
 * backed by real geometry (a missing or duplicate part name, an unknown parent, a cycle), so a broken
 * definition fails loudly instead of showing a structure that cannot be drawn.
 */
export function buildCatalogue(atlas: CatalogueAtlas, def: CatalogueDefinition): Catalogue {
  const partById = new Map(atlas.parts.map((p) => [p.id, p]));
  const partsByName = new Map<string, CatalogueAtlas["parts"]>();
  for (const p of atlas.parts) partsByName.set(p.name, [...(partsByName.get(p.name) ?? []), p]);
  const conceptById = new Map(atlas.concepts.map((c) => [c.id, c]));

  const nodes = new Map<string, CatalogueNode>();
  const nodeOfPart = new Map<string, string>();

  for (const d of def.nodes) {
    const node = materialise(d, partsByName, conceptById, partById, def.source);
    if (nodes.has(node.id)) throw new CatalogueError(`duplicate node id ${node.id}`);
    for (const partId of node.partIds) {
      if (nodeOfPart.has(partId)) throw new CatalogueError(`part ${partId} is used by two nodes`);
      nodeOfPart.set(partId, node.id);
    }
    nodes.set(node.id, node);
  }

  for (const node of nodes.values()) {
    if (node.parentId !== null) {
      const parent = nodes.get(node.parentId);
      if (!parent) throw new CatalogueError(`${node.id}: unknown parent ${node.parentId}`);
      if (parent.kind === "mesh" && node.relation === "part-of") {
        throw new CatalogueError(`${node.id}: a mesh cannot have part-of children`);
      }
      parent.childIds.push(node.id);
    }
    if (node.residesIn !== null && !nodes.has(node.residesIn)) {
      throw new CatalogueError(`${node.id}: unknown container ${node.residesIn}`);
    }
  }

  // No cycles: every node must reach a root.
  for (const node of nodes.values()) {
    const seen = new Set<string>();
    for (let n: CatalogueNode | undefined = node; n; n = n.parentId ? nodes.get(n.parentId) : undefined) {
      if (seen.has(n.id)) throw new CatalogueError(`cycle at ${n.id}`);
      seen.add(n.id);
    }
  }

  // Group boxes: the union of everything below, children first.
  const boxOf = (id: string): Box | null => {
    const n = nodes.get(id)!;
    if (n.bounds) return n.bounds;
    const b = union(n.childIds.map(boxOf).filter((x): x is Box => x !== null));
    nodes.set(id, { ...n, bounds: b });
    return b;
  };
  for (const id of [...nodes.keys()]) boxOf(id);

  return {
    id: def.id,
    nodes,
    rootIds: [...nodes.values()].filter((n) => n.parentId === null).map((n) => n.id),
    notModelled: def.notModelled,
    nodeOfPart,
  };
}

function materialise(
  d: NodeDefinition,
  partsByName: Map<string, CatalogueAtlas["parts"]>,
  conceptById: Map<string, CatalogueAtlas["concepts"][number]>,
  partById: Map<string, CatalogueAtlas["parts"][number]>,
  source: string
): CatalogueNode {
  const base = {
    parentId: d.parent,
    relation: d.relation ?? "part-of",
    childIds: [] as string[],
    region: d.region,
    classification: d.classification ?? null,
    residesIn: d.residesIn ?? null,
    basis: d.basis ?? "",
    reviewed: false as const,
    latinName: d.latinName,
    shell: d.shell ?? false,
  };

  if (!d.partName && !d.conceptId) {
    if (!d.id || !d.name) throw new CatalogueError("a group needs an id and a name");
    return {
      ...base,
      id: d.id,
      name: d.name,
      system: "skeletal",
      side: d.side ?? null,
      kind: "group",
      partIds: [],
      source,
      sourceId: null,
      bounds: null,
    };
  }

  let part: CatalogueAtlas["parts"][number];
  if (d.conceptId) {
    const c = conceptById.get(d.conceptId);
    const only = c && c.elements.length === 1 ? partById.get(c.elements[0]) : undefined;
    if (!c || !only) throw new CatalogueError(`concept ${d.conceptId} is missing or has more than one part`);
    part = only;
  } else {
    const matches = partsByName.get(d.partName!) ?? [];
    if (matches.length !== 1) {
      throw new CatalogueError(`"${d.partName}" matches ${matches.length} atlas parts, expected exactly 1`);
    }
    part = matches[0];
  }
  const concept = conceptById.get(part.conceptId);
  if (!concept || concept.elements.length !== 1) {
    throw new CatalogueError(`"${d.partName ?? d.conceptId}" is not a single-part concept`);
  }
  // An explicit null means the name's Left/Right are the structure's own sides, not the body's.
  const side = d.side !== undefined ? d.side : sideOfName(part.name) ?? null;
  return {
    ...base,
    id: part.conceptId,
    name: d.name ?? part.name,
    system: part.system,
    side,
    kind: "mesh",
    partIds: [part.id],
    source,
    sourceId: part.conceptId,
    bounds: [
      [part.bounds[0][0], part.bounds[0][1], part.bounds[0][2]],
      [part.bounds[1][0], part.bounds[1][1], part.bounds[1][2]],
    ],
  };
}

/** Atlas part ids drawn by a node and everything below it. */
export function partsUnder(catalogue: Catalogue, nodeId: string): string[] {
  const out: string[] = [];
  const walk = (id: string) => {
    const n = catalogue.nodes.get(id);
    if (!n) return;
    out.push(...n.partIds);
    n.childIds.forEach(walk);
  };
  walk(nodeId);
  return out;
}

/** The chain from the root down to this node, for a breadcrumb. */
export function pathTo(catalogue: Catalogue, nodeId: string): CatalogueNode[] {
  const path: CatalogueNode[] = [];
  for (let n = catalogue.nodes.get(nodeId); n; n = n.parentId ? catalogue.nodes.get(n.parentId) : undefined) {
    path.unshift(n);
  }
  return path;
}
