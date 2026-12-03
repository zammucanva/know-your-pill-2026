"use client";

import * as React from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import type { BP3DAtlas, SystemGeometry } from "@/lib/hooks/use-anatomy-model";
import { getDissections } from "@/lib/anatomy/dissection/specs";
import { displacementOf } from "@/lib/anatomy/dissection/layout";
import {
  boneOpenTarget, residentOpenTarget, rideOpenTarget, useDissectionStore,
} from "@/lib/anatomy/store/dissection-store";
import { stepExplodeLevel } from "@/lib/anatomy/explode";

/** The offsets of one system's parts while something in it is dissected. */
export interface SystemOffsets {
  /** direction (the displacement) x, y, z and distance 1, per part, backing a DataTexture. */
  data: Float32Array<ArrayBuffer>;
  /** The constant 1 the shader multiplies the data by. */
  levelRef: React.RefObject<{ value: number }>;
  /** Goes up whenever `data` is rewritten, so picking does not use a stale copy. */
  versionRef: React.RefObject<number>;
  /** True while every offset is zero, so picking can use the plain geometry. */
  identityRef: React.RefObject<boolean>;
}

/**
 * One SystemOffsets per system geometry, kept for as long as the geometry lives. The geometries map is
 * republished while the model streams in, but its entries stay the same objects; the offsets array must
 * stay the same too, because the shader captures its texture once, when the material first compiles.
 */
const offsetsByGeometry = new WeakMap<object, SystemOffsets>();
function offsetsFor(sg: SystemGeometry): SystemOffsets {
  // Keyed on the system's identity, which a detail swap keeps, not on the geometry object it replaces.
  let out = offsetsByGeometry.get(sg.identity);
  if (!out) {
    out = {
      data: new Float32Array(THREE.MathUtils.ceilPowerOfTwo(sg.parts.length) * 4),
      levelRef: { current: { value: 1 } },
      versionRef: { current: 0 },
      identityRef: { current: true },
    };
    offsetsByGeometry.set(sg.identity, out);
  }
  return out;
}

/** Record that the offsets were rewritten (outside the hook, which treats its memoised values as read-only). */
function markRewritten(out: SystemOffsets, identity: boolean) {
  out.versionRef.current++;
  out.identityRef.current = identity;
}

/**
 * Drives the per-part offsets while a structure is dissected.
 *
 * Every system a dissection can move (skeleton, heart, ...) gets one Float32Array that backs a
 * DataTexture on its mesh. Each frame the eased openness of every mover and resident is moved towards its
 * target and the arrays are rewritten in place (no new texture, so the shader keeps seeing it). Those
 * systems always use the per-part shader with an all-zero array, because the shader variant is fixed when
 * the material is first compiled.
 */
export function useDissectionRender(atlas: BP3DAtlas | null, geometries: Map<string, SystemGeometry> | null) {
  const invalidate = useThree((s) => s.invalidate);
  const entries = React.useMemo(() => (atlas ? getDissections(atlas) : []), [atlas]);

  React.useEffect(() => {
    useDissectionStore.getState().setEntries(entries);
  }, [entries]);

  // The systems any dissection moves.
  const systemIds = React.useMemo(() => {
    const ids = new Set<string>();
    for (const e of entries) for (const n of e.catalogue.nodes.values()) if (n.kind === "mesh") ids.add(n.system);
    return [...ids];
  }, [entries]);

  const bySystem = React.useMemo(() => {
    const map = new Map<string, SystemOffsets>();
    for (const id of systemIds) {
      const sg = geometries?.get(id);
      if (sg) map.set(id, offsetsFor(sg));
    }
    return map;
  }, [systemIds, geometries]);

  const eased = React.useRef({
    bones: new Map<string, number>(),
    residents: new Map<string, number>(),
    rides: new Map<string, number>(),
  });

  // Wake the on-demand render loop when the dissection changes.
  React.useEffect(() => useDissectionStore.subscribe(() => invalidate()), [invalidate]);

  useFrame((_, delta) => {
    const s = useDissectionStore.getState();
    const { catalogue, plan } = s;
    if (!catalogue || !plan || !geometries) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { bones, residents, rides } = eased.current;
    let moved = false;
    let anyOpen = false;

    for (const p of plan.placed) {
      const map = p.stage === 1 ? bones : residents;
      const target = !s.active ? 0 : p.stage === 1 ? boneOpenTarget(s, p.nodeId) : residentOpenTarget(s, plan, p.nodeId);
      const current = map.get(p.nodeId) ?? 0;
      if (current !== target) {
        map.set(p.nodeId, reduced ? target : stepExplodeLevel(current, target, delta));
        moved = true;
      }
      if ((map.get(p.nodeId) ?? 0) !== 0) anyOpen = true;
      if (p.stage === 2) {
        const ride = rides.get(p.nodeId) ?? 0;
        const rideTarget = s.active ? rideOpenTarget(s, plan, p.nodeId) : 0;
        if (ride !== rideTarget) {
          rides.set(p.nodeId, reduced ? rideTarget : stepExplodeLevel(ride, rideTarget, delta));
          moved = true;
        }
        if ((rides.get(p.nodeId) ?? 0) !== 0) anyOpen = true;
      }
    }
    if (!moved) return;

    for (const [systemId, out] of bySystem) {
      const sg = geometries.get(systemId);
      if (!sg) continue;
      sg.parts.forEach((part, i) => {
        const nodeId = catalogue.nodeOfPart.get(part.id);
        const d = nodeId
          ? displacementOf(plan, nodeId, (id) => bones.get(id) ?? 0, (id) => residents.get(id) ?? 0, (id) => rides.get(id) ?? 0)
          : ([0, 0, 0] as const);
        out.data[i * 4] = d[0];
        out.data[i * 4 + 1] = d[1];
        out.data[i * 4 + 2] = d[2];
        out.data[i * 4 + 3] = 1;
      });
      markRewritten(out, !anyOpen);
    }
    invalidate();
  }, -1);

  return { bySystem };
}
