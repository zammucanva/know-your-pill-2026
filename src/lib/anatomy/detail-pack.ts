import * as THREE from "three";
import type { BP3DChunk, BP3DPart, SystemGeometry } from "@/lib/hooks/use-anatomy-model";

/**
 * A detail pack: some parts at full source detail (scripts/anatomy/export_detail.py), in one chunk laid out
 * like the atlas's. A dissection names its pack; the page loads it only while that dissection is open.
 */
export interface DetailPart {
  id: string;
  vertexCount: number;
  indexCount: number;
  positions: number;
  normals: number;
  indices: number;
}

export interface DetailPack {
  name: string;
  chunk: BP3DChunk;
  triangles: number;
  parts: DetailPart[];
}

/**
 * A system's merged geometry with the pack's parts swapped in.
 *
 * Parts keep their order and per-system index, so the per-part state, offsets and picking still line up.
 * Every other part is copied from the current geometry. The returned system keeps the same `identity`
 * (per-part offsets are keyed on it) and its `parts` carry the new vertex and index counts. Returns null
 * when the pack has none of this system's parts.
 */
export function withDetail(sg: SystemGeometry, pack: DetailPack, buffer: ArrayBuffer): SystemGeometry | null {
  const detail = new Map(pack.parts.map((p) => [p.id, p]));
  if (!sg.parts.some((p) => detail.has(p.id))) return null;

  let vertices = 0;
  let indices = 0;
  for (const p of sg.parts) {
    const d = detail.get(p.id);
    vertices += d ? d.vertexCount : p.vertexCount;
    indices += d ? d.indexCount : p.indexCount;
  }

  const basePos = sg.geometry.getAttribute("position").array as Float32Array;
  const baseNor = sg.geometry.getAttribute("normal").array as Int16Array;
  const baseIdx = sg.geometry.getIndex()!.array;
  const pos = new Float32Array(vertices * 3);
  const nor = new Int16Array(vertices * 3);
  const partIndex = new Float32Array(vertices);
  const idx = new Uint32Array(indices);
  const parts: BP3DPart[] = [];

  let baseV = 0;
  let baseI = 0;
  let v = 0;
  let i = 0;
  sg.parts.forEach((p, n) => {
    const d = detail.get(p.id);
    if (d) {
      pos.set(new Float32Array(buffer, d.positions, d.vertexCount * 3), v * 3);
      nor.set(new Int16Array(buffer, d.normals, d.vertexCount * 3), v * 3);
      const src = new Uint32Array(buffer, d.indices, d.indexCount);
      for (let k = 0; k < d.indexCount; k++) idx[i + k] = src[k] + v;
      parts.push({ ...p, vertexCount: d.vertexCount, indexCount: d.indexCount });
    } else {
      pos.set(basePos.subarray(baseV * 3, (baseV + p.vertexCount) * 3), v * 3);
      nor.set(baseNor.subarray(baseV * 3, (baseV + p.vertexCount) * 3), v * 3);
      for (let k = 0; k < p.indexCount; k++) idx[i + k] = baseIdx[baseI + k] - baseV + v;
      parts.push(p);
    }
    const count = d ? d.vertexCount : p.vertexCount;
    partIndex.fill(n, v, v + count);
    v += count;
    i += d ? d.indexCount : p.indexCount;
    baseV += p.vertexCount;
    baseI += p.indexCount;
  });

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geometry.setAttribute("normal", new THREE.BufferAttribute(nor, 3, true));
  geometry.setAttribute("partIndex", new THREE.BufferAttribute(partIndex, 1));
  geometry.setIndex(new THREE.BufferAttribute(idx, 1));
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return { systemId: sg.systemId, geometry, parts, identity: sg.identity };
}
