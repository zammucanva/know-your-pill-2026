/**
 * Which geometry files the page needs right now.
 *
 * The body is stored in a few files ("chunks"), each holding the parts of one or more systems. The page
 * downloads only the chunks that hold a system on screen, so focusing on one structure (the heart, say)
 * downloads that structure's file and nothing else. The mapping is read from the manifest, never
 * hard-coded: the full and lite builds pack their chunks differently.
 */

export interface ChunkAtlas {
  parts: readonly { system: string; chunk: number }[];
}

export interface WantedState {
  systemVisibility: Readonly<Record<string, boolean>>;
  brainModeActive: boolean;
}

/**
 * The systems the scene will draw. It follows the same rule as the render loop in AnatomyModel: Brain Mode
 * shows only the nervous system, otherwise the switched-on systems. A dissection switches its own systems
 * on and the rest off, so it is covered by the visibility map.
 */
export function wantedSystems(s: WantedState): string[] {
  if (s.brainModeActive) return ["nervous"];
  return Object.keys(s.systemVisibility).filter((id) => s.systemVisibility[id]).sort();
}

/** A stable string for the wanted set, so a store selector only changes when the set does. */
export function wantedSystemsKey(s: WantedState): string {
  return wantedSystems(s).join(",");
}

/** Chunk indices holding any part of the given systems, in ascending order. */
export function chunksForSystems(atlas: ChunkAtlas, systems: Iterable<string>): number[] {
  const want = new Set(systems);
  const out = new Set<number>();
  for (const p of atlas.parts) if (want.has(p.system)) out.add(p.chunk);
  return [...out].sort((a, b) => a - b);
}
