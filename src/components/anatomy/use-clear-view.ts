"use client";

import * as React from "react";
import { useThree } from "@react-three/fiber";
import type { BP3DAtlas, SystemGeometry } from "@/lib/hooks/use-anatomy-model";
import { useAnatomyStore } from "@/lib/anatomy/store/anatomy-store";
import { useCameraStore } from "@/lib/anatomy/store/camera-store";
import { ALL_BRAIN_CONCEPT_IDS, conceptIdsForPreset } from "@/lib/anatomy/brain-registry";
import { findBlockers, type OcclusionPart } from "@/lib/anatomy/occlusion";
import { focusFraming } from "@/lib/anatomy/focus";
import { useDissectionStore } from "@/lib/anatomy/store/dissection-store";

const NO_BLOCKERS: ReadonlySet<string> = new Set();

/**
 * Works out which parts stand between the camera and the selected structure and publishes them to
 * the anatomy store (`blockers`). The model then ghosts or hides them according to the selection view.
 *
 * It looks from where the camera is about to be (when the selection flies the camera there) or where
 * it is now, and looks again whenever an orbit, pan or zoom ends. Nothing here touches anatomy data or
 * materials, and an empty selection clears the result, so the previous view is always restored.
 *
 * While the model is exploded the parts have moved away from the geometry this works on, so the
 * exploded view is left as it is.
 */
export function useClearViewOfSelection(
  atlas: BP3DAtlas | null,
  geometries: Map<string, SystemGeometry> | null
) {
  const selectedId = useAnatomyStore((s) => s.selectedStructureId);
  const systemVisibility = useAnatomyStore((s) => s.systemVisibility);
  const brainModeActive = useAnatomyStore((s) => s.brainModeActive);
  const brainPreset = useAnatomyStore((s) => s.activeBrainPreset);
  // The model is exploded or a structure is being dissected: parts are not where the check looks.
  const dissectionOpen = useDissectionStore((s) => s.active && s.level > 0.01);
  const exploded = useCameraStore((s) => s.explodeLevel > 0.01) || dissectionOpen;
  const camera = useThree((s) => s.camera);
  const controls = useThree((s) => s.controls) as unknown as EventTarget | null;

  // Where each part's triangles live inside its system's merged geometry (parts are stored in order),
  // and a cache of the triangles already read out. Both are rebuilt when the geometry is.
  const { ranges, triangleCache } = React.useMemo(() => {
    const map = new Map<string, { geometry: SystemGeometry["geometry"]; start: number; count: number }>();
    geometries?.forEach((sg) => {
      let start = 0;
      for (const part of sg.parts) {
        map.set(part.id, { geometry: sg.geometry, start, count: part.indexCount });
        start += part.indexCount;
      }
    });
    return { ranges: map, triangleCache: new Map<string, Float32Array>() };
  }, [geometries]);

  const trianglesOf = React.useCallback(
    (partId: string): Float32Array => {
      const cached = triangleCache.get(partId);
      if (cached) return cached;
      const range = ranges.get(partId);
      if (!range) return new Float32Array(0);
      const index = range.geometry.getIndex()!.array;
      const pos = range.geometry.getAttribute("position").array;
      const out = new Float32Array(range.count * 3);
      for (let i = 0; i < range.count; i++) {
        const v = index[range.start + i] * 3;
        out[i * 3] = pos[v];
        out[i * 3 + 1] = pos[v + 1];
        out[i * 3 + 2] = pos[v + 2];
      }
      triangleCache.set(partId, out);
      return out;
    },
    [ranges, triangleCache]
  );

  const publish = React.useCallback((ids: string[]) => {
    const current = useAnatomyStore.getState().blockers;
    if (current.size === ids.length && ids.every((id) => current.has(id))) return;
    useAnatomyStore.getState().setBlockers(ids.length ? new Set(ids) : NO_BLOCKERS);
  }, []);

  React.useEffect(() => {
    if (!selectedId || !atlas || !geometries || exploded) {
      publish([]);
      return;
    }
    const target = atlas.parts.find((p) => p.id === selectedId);
    if (!target) return;

    const shownInBrainMode = conceptIdsForPreset(brainPreset) ?? ALL_BRAIN_CONCEPT_IDS;
    const parts: OcclusionPart[] = atlas.parts.map((p) => ({
      id: p.id,
      bounds: p.bounds,
      visible: brainModeActive
        ? p.system === "nervous" && shownInBrainMode.has(p.conceptId)
        : systemVisibility[p.system as keyof typeof systemVisibility] ?? false,
    }));

    const look = (from: [number, number, number]) => {
      const started = performance.now();
      publish(findBlockers({ targetId: selectedId, parts, triangles: trianglesOf, camera: from }));
      performance.measure("kyp-find-blockers", { start: started });
    };

    // A pick from a list flies the camera to the structure: judge the view from the destination.
    const flying = useCameraStore.getState().focusTarget === selectedId;
    const first = setTimeout(
      () => look(flying ? focusFraming(target.bounds).position : (camera.position.toArray() as [number, number, number])),
      0
    );
    let later: ReturnType<typeof setTimeout> | undefined;
    const onEnd = () => {
      clearTimeout(later);
      later = setTimeout(() => look(camera.position.toArray() as [number, number, number]), 150);
    };
    controls?.addEventListener("end", onEnd);
    return () => {
      clearTimeout(first);
      clearTimeout(later);
      controls?.removeEventListener("end", onEnd);
    };
  }, [selectedId, atlas, geometries, exploded, systemVisibility, brainModeActive, brainPreset, camera, controls, trianglesOf, publish]);
}
