import { describe, it, expect } from "bun:test";
import { gunzipSync } from "node:zlib";
import { readFileSync } from "node:fs";
import * as THREE from "three";
import full from "../../public/models/atlas.json";
import lite from "../../public/models/atlas-lite.json";
import pack from "../../public/models/detail-skull.json";
import { withDetail, type DetailPack } from "@/lib/anatomy/detail-pack";
import { getDissections } from "@/lib/anatomy/dissection/specs";
import type { CatalogueAtlas } from "@/lib/anatomy/catalogue/build";
import type { BP3DPart, SystemGeometry } from "@/lib/hooks/use-anatomy-model";

type Part = { id: string; system: string; bounds: number[][]; indexCount: number };

describe("the skull detail pack", () => {
  const p = pack as unknown as DetailPack & { notMatched: unknown[] };
  const raw = gunzipSync(readFileSync(`public${p.chunk.gzip}`));
  const buffer = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength);
  const skull = getDissections(full as unknown as CatalogueAtlas).find((e) => e.spec.id === "skull")!;
  const skullIds = new Set([...skull.catalogue.nodes.values()].filter((n) => n.kind === "mesh").flatMap((n) => n.partIds));

  it("is named by the skull dissection and covers every skull part", () => {
    expect(skull.spec.detailPack).toBe("/models/detail-skull.json");
    expect(p.notMatched).toEqual([]);
    expect(new Set(p.parts.map((x) => x.id))).toEqual(skullIds);
  });

  it("is complete and adds detail", () => {
    expect(raw.byteLength).toBe(p.chunk.bytes);
    expect(readFileSync(`public${p.chunk.gzip}`).byteLength).toBe(p.chunk.gzipBytes!);
    const atlasTris = (full as unknown as { parts: Part[] }).parts
      .filter((x) => skullIds.has(x.id)).reduce((n, x) => n + x.indexCount / 3, 0);
    expect(p.triangles).toBeGreaterThan(atlasTris * 2);
  });

  it.each([["atlas", full], ["atlas-lite", lite]])("puts every part where the %s has it", (_l, atlas) => {
    const byId = new Map((atlas as unknown as { parts: Part[] }).parts.map((x) => [x.id, x]));
    for (const d of p.parts) {
      const a = byId.get(d.id)!;
      expect(a.system).toBe("skeletal");
      const pos = new Float32Array(buffer, d.positions, d.vertexCount * 3);
      for (let axis = 0; axis < 3; axis++) {
        let lo = Infinity, hi = -Infinity;
        for (let i = axis; i < pos.length; i += 3) { lo = Math.min(lo, pos[i]); hi = Math.max(hi, pos[i]); }
        expect(Math.abs(lo - a.bounds[0][axis]), d.id).toBeLessThan(0.004);
        expect(Math.abs(hi - a.bounds[1][axis]), d.id).toBeLessThan(0.004);
      }
      const idx = new Uint32Array(buffer, d.indices, d.indexCount);
      expect(Math.max(...idx)).toBeLessThan(d.vertexCount);
    }
  });
});

describe("swapping detail into a system", () => {
  // Three one-triangle parts; the middle one gets a two-triangle detail version.
  const part = (id: string): BP3DPart => ({ id, name: id, conceptId: id, system: "s", chunk: 0, positions: 0, normals: 0, indices: 0, vertexCount: 3, indexCount: 3, bounds: [[0, 0, 0], [1, 1, 1]] });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(Array.from({ length: 27 }, (_, i) => i)), 3));
  geometry.setAttribute("normal", new THREE.BufferAttribute(new Int16Array(27).fill(7), 3, true));
  geometry.setAttribute("partIndex", new THREE.BufferAttribute(new Float32Array([0, 0, 0, 1, 1, 1, 2, 2, 2]), 1));
  geometry.setIndex([0, 1, 2, 3, 4, 5, 6, 7, 8]);
  const identity = {};
  const sg: SystemGeometry = { systemId: "s", geometry, parts: [part("a"), part("b"), part("c")], identity };

  const buf = new ArrayBuffer(48 + 24 + 24);
  new Float32Array(buf, 0, 12).set(Array.from({ length: 12 }, (_, i) => 100 + i));
  new Int16Array(buf, 48, 12).fill(9);
  new Uint32Array(buf, 72, 6).set([0, 1, 2, 2, 1, 3]);
  const detail: DetailPack = {
    name: "t", triangles: 2, chunk: { url: "", bytes: 96 },
    parts: [{ id: "b", vertexCount: 4, indexCount: 6, positions: 0, normals: 48, indices: 72 }],
  };
  const next = withDetail(sg, detail, buf)!;

  it("keeps order, identity and the untouched parts", () => {
    expect(next.identity).toBe(identity);
    expect(next.parts.map((x) => [x.id, x.vertexCount, x.indexCount])).toEqual([["a", 3, 3], ["b", 4, 6], ["c", 3, 3]]);
    expect(next.parts[0]).toBe(sg.parts[0]);
    expect([...next.geometry.getAttribute("partIndex").array]).toEqual([0, 0, 0, 1, 1, 1, 1, 2, 2, 2]);
    const pos = next.geometry.getAttribute("position").array;
    expect([...pos.slice(0, 9)]).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
    expect([...pos.slice(9, 21)]).toEqual(Array.from({ length: 12 }, (_, i) => 100 + i));
    expect([...pos.slice(21)]).toEqual([18, 19, 20, 21, 22, 23, 24, 25, 26]);
    expect([...next.geometry.getIndex()!.array]).toEqual([0, 1, 2, 3, 4, 5, 5, 4, 6, 7, 8, 9]);
  });

  it("does nothing for a pack without this system's parts", () => {
    expect(withDetail(sg, { ...detail, parts: [{ ...detail.parts[0], id: "zzz" }] }, buf)).toBeNull();
  });
});
