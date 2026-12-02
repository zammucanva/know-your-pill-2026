"use client";

import * as React from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import type { BP3DAtlas, SystemGeometry } from "@/lib/hooks/use-anatomy-model";
import { getSkullCatalogue } from "@/lib/anatomy/catalogue";
import { displacementOf, planDissection } from "@/lib/anatomy/dissection/layout";
import {
  boneOpenTarget, residentOpenTarget, useDissectionStore,
} from "@/lib/anatomy/store/dissection-store";
import { stepExplodeLevel } from "@/lib/anatomy/explode";

/**
 * Drives the skeleton's per-part offsets while the skull is dissected.
 *
 * The offsets live in one Float32Array that backs a DataTexture on the skeleton mesh. Each frame the
 * eased openness of every bone and resident is moved towards its target and the array is rewritten in
 * place (no new texture, so the shader keeps seeing it); `version` goes up whenever it changes so
 * picking does not use a stale copy. The skeleton always uses the per-part shader with an all-zero array,
 * because the shader variant is fixed when the material is first compiled.
 *
 * Every part is written as a direction (its displacement) with distance 1, and the level the shader
 * multiplies by is the constant 1 in `levelRef`.
 */
export function useDissectionRender(atlas: BP3DAtlas | null, geometries: Map<string, SystemGeometry> | null) {
  const invalidate = useThree((s) => s.invalidate);
  const catalogue = React.useMemo(() => (atlas ? getSkullCatalogue(atlas) : null), [atlas]);
  const plan = React.useMemo(() => (catalogue ? planDissection(catalogue) : null), [catalogue]);
  const skeleton = geometries?.get("skeletal") ?? null;

  React.useEffect(() => {
    if (catalogue && plan) useDissectionStore.getState().setCatalogue(catalogue, plan);
  }, [catalogue, plan]);

  const offsets = React.useMemo(
    () => (skeleton ? new Float32Array(THREE.MathUtils.ceilPowerOfTwo(skeleton.parts.length) * 4) : null),
    [skeleton]
  );
  const version = React.useRef(0);
  const levelRef = React.useRef({ value: 1 });
  const eased = React.useRef({ bones: new Map<string, number>(), residents: new Map<string, number>() });

  // Wake the on-demand render loop when the dissection changes.
  React.useEffect(() => useDissectionStore.subscribe(() => invalidate()), [invalidate]);

  useFrame((_, delta) => {
    if (!offsets || !skeleton || !catalogue || !plan) return;
    const s = useDissectionStore.getState();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { bones, residents } = eased.current;
    let moved = false;

    for (const p of plan.placed) {
      const map = p.stage === 1 ? bones : residents;
      const target = !s.active ? 0 : p.stage === 1 ? boneOpenTarget(s, p.nodeId) : residentOpenTarget(s, plan, p.nodeId);
      const current = map.get(p.nodeId) ?? 0;
      if (current === target) continue;
      map.set(p.nodeId, reduced ? target : stepExplodeLevel(current, target, delta));
      moved = true;
    }
    if (!moved) return;

    skeleton.parts.forEach((part, i) => {
      const nodeId = catalogue.nodeOfPart.get(part.id);
      const d = nodeId
        ? displacementOf(plan, nodeId, (id) => bones.get(id) ?? 0, (id) => residents.get(id) ?? 0)
        : ([0, 0, 0] as const);
      offsets[i * 4] = d[0];
      offsets[i * 4 + 1] = d[1];
      offsets[i * 4 + 2] = d[2];
      offsets[i * 4 + 3] = 1;
    });
    version.current++;
    invalidate();
  }, -1);

  return { offsets, version, levelRef };
}
