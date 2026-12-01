import { describe, it, expect } from "bun:test";
import full from "../../public/models/atlas.json";
import lite from "../../public/models/atlas-lite.json";
import { matchKypStructure } from "@/lib/anatomy/structure-bridge";

/** Guards the fixes made by scripts/anatomy/clean_manifest.py, which a rebuild must keep. */
describe.each([
  ["atlas", full],
  ["atlas-lite", lite],
])("%s — fixed model defects", (_label, atlas) => {
  it("keeps muscle attachment patches out of the skeleton, with readable names", () => {
    expect(atlas.parts.filter((p) => /\.[a-z]\d*[lr]$/i.test(p.name))).toEqual([]);
    const patches = atlas.parts.filter((p) => p.system === "attachments");
    expect(patches).toHaveLength(354);
    expect(patches.every((p) => /^(Left|Right) .+ attachment$/.test(p.name))).toBe(true);
    expect(atlas.parts.some((p) => p.system === "skeletal" && / attachment$/.test(p.name))).toBe(false);
  });

  it("names each patch for the side it sits on", () => {
    const wrong = atlas.parts.filter((p) => {
      if (p.system !== "attachments") return false;
      const x = (p.bounds[0][0] + p.bounds[1][0]) / 2;
      // Positive x is the body's left.
      return Math.abs(x) > 0.01 && p.name.startsWith("Left") !== x > 0;
    });
    expect(wrong.map((p) => p.name)).toEqual([]);
  });

  it("has one lacrimal bone on each side", () => {
    const names = atlas.parts.filter((p) => /lacrimal bone/i.test(p.name)).map((p) => `${p.system}:${p.name}`);
    expect(names.sort()).toEqual(["skeletal:Left lacrimal bone", "skeletal:Right lacrimal bone"]);
  });

  it("draws the liver once, as its eight segments", () => {
    expect(atlas.parts.some((p) => p.name === "Liver")).toBe(false);
    const segments = atlas.parts.filter((p) => /segment of liver/i.test(p.name));
    expect(segments).toHaveLength(8);
    const liver = atlas.concepts.find((c) => c.name === "Liver");
    expect([...(liver?.elements ?? [])].sort()).toEqual(segments.map((p) => p.id).sort());
    expect(segments.every((p) => matchKypStructure(p.name)?.id === "liver")).toBe(true);
  });

  it("lists no concept element that is not a part", () => {
    const ids = new Set(atlas.parts.map((p) => p.id));
    expect(atlas.concepts.filter((c) => c.elements.some((e) => !ids.has(e))).map((c) => c.name)).toEqual([]);
    expect(atlas.parts).toHaveLength(3098);
  });
});
