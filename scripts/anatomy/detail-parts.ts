/**
 * List the atlas parts a dissection shows, for export_detail.py.
 *
 *     bun scripts/anatomy/detail-parts.ts skull > parts.json
 *
 * Prints [{id, name, bounds}] from the full atlas. Part ids are the same in the lite atlas.
 */
import atlas from "../../public/models/atlas.json";
import { getDissections } from "../../src/lib/anatomy/dissection/specs";
import type { CatalogueAtlas } from "../../src/lib/anatomy/catalogue/build";

const specId = process.argv[2];
const entry = getDissections(atlas as unknown as CatalogueAtlas).find((e) => e.spec.id === specId);
if (!entry) throw new Error(`No dissection "${specId}"`);
const ids = new Set([...entry.catalogue.nodes.values()].filter((n) => n.kind === "mesh").flatMap((n) => n.partIds));
const parts = (atlas as unknown as { parts: { id: string; name: string; bounds: number[][] }[] }).parts
  .filter((p) => ids.has(p.id))
  .map((p) => ({ id: p.id, name: p.name, bounds: p.bounds }));
console.log(JSON.stringify(parts));
