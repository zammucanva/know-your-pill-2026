import { describe, it, expect } from "bun:test";
import atlas from "../../public/models/atlas.json";
import { buildStructureIndex, searchStructures } from "@/lib/anatomy/structure-search";

const index = buildStructureIndex(atlas);

describe("anatomy structure search", () => {
  it("lists each concept once, with a part that belongs to it", () => {
    const parts = new Map(atlas.parts.map((p) => [p.id, p]));
    expect(new Set(index.map((e) => e.conceptId)).size).toBe(index.length);
    expect(index.length).toBe(new Set(atlas.parts.map((p) => p.conceptId)).size);
    expect(index.every((e) => parts.get(e.partId)?.conceptId === e.conceptId)).toBe(true);
  });

  it("searches across systems, ignoring case and outer spaces", () => {
    // The liver is modelled as its eight segments (there is no whole-liver mesh), so a search finds them.
    const liver = searchStructures(index, "  LIVER ");
    expect(liver).toHaveLength(8);
    expect(liver.every((e) => e.systemId === "digestive" && /segment of liver/i.test(e.name))).toBe(true);
    expect(searchStructures(index, "hippocampus").length).toBeGreaterThan(0);
    expect(new Set(searchStructures(index, "left").map((e) => e.systemId)).size).toBeGreaterThan(3);
  });

  it("ranks names that start with the query before names that only contain it", () => {
    const names = searchStructures(index, "stomach").map((e) => e.name.toLowerCase());
    expect(names[0]).toBe("stomach");
    const left = searchStructures(index, "left").map((e) => e.name.toLowerCase());
    const lastPrefix = left.map((n) => n.startsWith("left")).lastIndexOf(true);
    expect(left.slice(0, lastPrefix + 1).every((n) => n.startsWith("left"))).toBe(true);
  });

  it("returns nothing for an empty or unknown query", () => {
    expect(searchStructures(index, "   ")).toEqual([]);
    expect(searchStructures(index, "zzzznotathing")).toEqual([]);
  });

  it("lists brain ventricles under the nervous system", () => {
    expect(index.find((e) => e.name === "Third ventricle")?.systemId).toBe("nervous");
  });
});
