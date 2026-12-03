import { describe, it, expect } from "bun:test";
import full from "../../public/models/atlas.json";
import lite from "../../public/models/atlas-lite.json";
import { buildCatalogue, partsUnder, pathTo, CatalogueError, type CatalogueAtlas } from "@/lib/anatomy/catalogue/build";
import { SKULL_CATALOGUE } from "@/lib/anatomy/catalogue/skull";
import type { CatalogueDefinition } from "@/lib/anatomy/catalogue/types";

const CRANIAL_NAMES = [
  "Frontal bone", "Left parietal bone", "Right parietal bone", "Left temporal bone", "Right temporal bone",
  "Occipital bone", "Sphenoid bone", "Ethmoid bone",
];
const FACIAL_NAMES = [
  "Left maxilla", "Right maxilla", "Mandible", "Left zygomatic bone", "Right zygomatic bone",
  "Left nasal bone", "Right nasal bone", "Left lacrimal bone", "Right lacrimal bone",
  "Left palatine bone", "Right palatine bone", "Left inferior nasal concha bone",
  "Right inferior nasal concha bone", "Vomer",
];

describe.each([
  ["atlas", full],
  ["atlas-lite", lite],
])("skull catalogue on %s", (_label, atlas) => {
  const cat = buildCatalogue(atlas as CatalogueAtlas, SKULL_CATALOGUE);
  const byName = (n: string) => [...cat.nodes.values()].find((x) => x.name === n)!;
  const names = (groupId: string) => cat.nodes.get(groupId)!.childIds.map((id) => cat.nodes.get(id)!.name);

  it("has the 8 cranial and 14 facial bones, each backed by exactly one real part", () => {
    expect(names("group:neurocranium").sort()).toEqual([...CRANIAL_NAMES].sort());
    expect(names("group:viscerocranium").sort()).toEqual([...FACIAL_NAMES].sort());
    for (const name of [...CRANIAL_NAMES, ...FACIAL_NAMES]) {
      const n = byName(name);
      expect(n.kind, name).toBe("mesh");
      expect(n.partIds, name).toHaveLength(1);
      expect(atlas.parts.find((p) => p.id === n.partIds[0])?.name, name).toBe(name);
    }
  });

  it("uses each part in one node only, and keeps every skull part's source identity", () => {
    const all = [...cat.nodes.values()].flatMap((n) => n.partIds);
    expect(new Set(all).size).toBe(all.length);
    for (const n of cat.nodes.values()) {
      if (n.kind === "mesh") expect(n.sourceId).toBe(n.id);
      expect(n.reviewed).toBe(false);
    }
  });

  it("puts the sides on the sides of the body (positive x is the body's left)", () => {
    for (const n of cat.nodes.values()) {
      if (n.kind !== "mesh" || !n.bounds) continue;
      const cx = (n.bounds[0][0] + n.bounds[1][0]) / 2;
      if (n.side === "left") expect(cx, n.name).toBeGreaterThan(0);
      else if (n.side === "right") expect(cx, n.name).toBeLessThan(0);
      else if (n.side === "midline") expect(Math.abs(cx), n.name).toBeLessThan(0.01);
    }
  });

  it("holds the associated structures that exist in the atlas", () => {
    expect(partsUnder(cat, "group:ossicles")).toHaveLength(6);
    expect(partsUnder(cat, "group:teeth")).toHaveLength(28);
    expect(byName("Hyoid bone").parentId).toBe("group:associated");
    expect(byName("Sinus of frontal bone").relation).toBe("cavity-of");
    expect(partsUnder(cat, "ZA-ethmoid-bone")).toHaveLength(1 + 6);
  });

  it("knows where resident structures sit, and every container is a real node", () => {
    expect(byName("Left malleus").residesIn).toBe("ZA-left-temporal-bone");
    expect(byName("Right lower canine").residesIn).toBe("ZA-mandible");
    expect(byName("Left upper canine").residesIn).toBe("ZA-left-maxilla");
    for (const n of cat.nodes.values()) if (n.residesIn) expect(cat.nodes.has(n.residesIn)).toBe(true);
  });

  it("gives groups a box around their members, and paths run from the root", () => {
    const skull = cat.nodes.get("group:skull")!;
    expect(skull.kind).toBe("group");
    for (const id of skull.childIds) {
      const b = cat.nodes.get(id)!.bounds!;
      expect(b[0][1]).toBeGreaterThanOrEqual(skull.bounds![0][1] - 1e-9);
      expect(b[1][1]).toBeLessThanOrEqual(skull.bounds![1][1] + 1e-9);
    }
    expect(pathTo(cat, byName("Left parietal bone").id).map((n) => n.name)).toEqual([
      "Skeletal system", "Skull", "Neurocranium", "Left parietal bone",
    ]);
  });

  it("does not claim anything that has no geometry", () => {
    expect(cat.notModelled.length).toBeGreaterThan(0);
    expect([...cat.nodes.values()].some((n) => n.kind === "concept")).toBe(false);
  });
});

describe("building a catalogue refuses what it cannot back with geometry", () => {
  const atlas = full as CatalogueAtlas;
  const def = (nodes: CatalogueDefinition["nodes"]): CatalogueDefinition => ({
    id: "t", source: "t", notModelled: [], nodes,
  });
  it("rejects a name that is not in the atlas", () => {
    expect(() => buildCatalogue(atlas, def([{ partName: "Not a real bone", parent: null, region: "x" }]))).toThrow(CatalogueError);
  });
  it("rejects a name shared by several parts", () => {
    expect(() => buildCatalogue(atlas, def([{ partName: "Left choroid", parent: null, region: "x" }]))).toThrow(CatalogueError);
  });
  it("rejects an unknown parent and a part-of child of a mesh", () => {
    expect(() => buildCatalogue(atlas, def([{ partName: "Vomer", parent: "nowhere", region: "x" }]))).toThrow(CatalogueError);
    expect(() =>
      buildCatalogue(atlas, def([
        { partName: "Vomer", parent: null, region: "x" },
        { partName: "Mandible", parent: "ZA-vomer", region: "x" },
      ]))
    ).toThrow(CatalogueError);
  });
});
