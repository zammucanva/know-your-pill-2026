import { describe, it, expect } from "bun:test";
import full from "../../public/models/atlas.json";
import lite from "../../public/models/atlas-lite.json";
import { chunksForSystems, wantedSystems, wantedSystemsKey } from "@/lib/anatomy/chunk-plan";
import { getDissections } from "@/lib/anatomy/dissection/specs";
import type { CatalogueAtlas } from "@/lib/anatomy/catalogue/build";
import { systems } from "@/lib/anatomy/systems";

type Atlas = { parts: { system: string; chunk: number }[]; chunks: { gzipBytes: number }[] };
const mb = (a: Atlas, cs: number[]) => cs.reduce((n, c) => n + a.chunks[c].gzipBytes, 0) / 1e6;

describe("which systems the page wants", () => {
  const vis = Object.fromEntries(systems.map((s) => [s.id, s.defaultVisible]));

  it("follows the switched-on systems, and only the nervous system in Brain Mode", () => {
    expect(wantedSystems({ systemVisibility: vis, brainModeActive: false })).toEqual(
      systems.filter((s) => s.defaultVisible).map((s) => s.id).sort()
    );
    expect(wantedSystems({ systemVisibility: vis, brainModeActive: true })).toEqual(["nervous"]);
    expect(wantedSystemsKey({ systemVisibility: { cardiac: true, skeletal: false }, brainModeActive: false })).toBe("cardiac");
  });
});

describe.each([
  ["atlas", full as unknown as Atlas],
  ["atlas-lite", lite as unknown as Atlas],
])("chunks on %s", (_label, atlas) => {
  const all = atlas.chunks.map((_, i) => i);

  it("covers every chunk when every system is wanted, and none when none is", () => {
    expect(chunksForSystems(atlas, new Set(atlas.parts.map((p) => p.system)))).toEqual(all);
    expect(chunksForSystems(atlas, [])).toEqual([]);
  });

  it("lists exactly the chunks holding a system's parts", () => {
    for (const s of new Set(atlas.parts.map((p) => p.system))) {
      const expected = [...new Set(atlas.parts.filter((p) => p.system === s).map((p) => p.chunk))].sort((a, b) => a - b);
      expect(chunksForSystems(atlas, [s]), s).toEqual(expected);
    }
  });

  it("keeps one system per chunk on the phone build (scripts/anatomy/repack_by_system.py)", () => {
    if (atlas !== (lite as unknown as Atlas)) return;
    const owners = atlas.chunks.map(() => new Set<string>());
    for (const p of atlas.parts) owners[p.chunk].add(p.system);
    for (const [ci, o] of owners.entries()) expect(o.size, `chunk ${ci}`).toBe(1);
  });

  it("downloads a fraction of the body for one dissection", () => {
    const whole = mb(atlas, all);
    for (const e of getDissections(atlas as unknown as CatalogueAtlas)) {
      const sys = new Set([...e.catalogue.nodes.values()].filter((n) => n.kind === "mesh").map((n) => n.system));
      const share = mb(atlas, chunksForSystems(atlas, sys)) / whole;
      expect(share, e.spec.id).toBeLessThan(0.35);
    }
  });

  it("skips the systems that start hidden on the first view", () => {
    const shown = systems.filter((s) => s.defaultVisible).map((s) => s.id);
    expect(chunksForSystems(atlas, shown).length).toBeLessThan(all.length);
  });
});
