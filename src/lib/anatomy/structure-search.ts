/**
 * Name search over every selectable structure in the atlas, across all systems.
 *
 * One entry per concept that has its own part, so selecting a result shows the
 * same name in the inspector.
 */

export interface StructureEntry {
  conceptId: string;
  /** Part selected when the entry is clicked. */
  partId: string;
  name: string;
  systemId: string;
  /** Number of pieces in the concept. */
  pieces: number;
}

interface SearchableAtlas {
  parts: { id: string; conceptId: string; system: string }[];
  concepts: { id: string; name: string; elements: string[] }[];
}

export function buildStructureIndex(atlas: SearchableAtlas): StructureEntry[] {
  const concepts = new Map(atlas.concepts.map((c) => [c.id, c]));
  const entries = new Map<string, StructureEntry>();
  for (const part of atlas.parts) {
    if (entries.has(part.conceptId)) continue;
    const concept = concepts.get(part.conceptId);
    if (!concept) continue;
    entries.set(concept.id, {
      conceptId: concept.id,
      partId: part.id,
      name: concept.name,
      systemId: part.system,
      pieces: concept.elements.length,
    });
  }
  return [...entries.values()].sort((a, b) => a.name.localeCompare(b.name));
}

/** Lower is a better match; null means no match. */
function rank(entry: StructureEntry, query: string): number | null {
  const name = entry.name.toLowerCase();
  if (name === query) return 0;
  if (name.startsWith(query)) return 1;
  if (name.includes(` ${query}`)) return 2;
  if (name.includes(query)) return 3;
  if (entry.conceptId.toLowerCase() === query) return 4;
  return null;
}

/** Matches for a query, best first. An empty query matches nothing. */
export function searchStructures(index: StructureEntry[], query: string): StructureEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return index
    .map((entry) => ({ entry, score: rank(entry, q) }))
    .filter((m): m is { entry: StructureEntry; score: number } => m.score !== null)
    // The index is already alphabetical and the sort is stable.
    .sort((a, b) => a.score - b.score)
    .map((m) => m.entry);
}
