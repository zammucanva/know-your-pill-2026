"use client";

import * as React from "react";
import * as THREE from "three";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { useAnatomyModel, type BP3DAtlas } from "@/lib/hooks/use-anatomy-model";
import { useAnatomyStore } from "@/lib/anatomy/store/anatomy-store";
import { useCameraStore } from "@/lib/anatomy/store/camera-store";
import { ALL_BRAIN_CONCEPT_IDS, conceptIdsForPreset } from "@/lib/anatomy/brain-registry";
import {
  computeExplodeOffsets,
  computeBrainExplodeOffsets,
  classifyMusclePart,
  stepExplodeLevel,
  explodeFov,
  type ExplodableSystem,
  DEFAULT_EXPLODE_DISTANCE,
} from "@/lib/anatomy/explode";
import { createExplodedRaycast } from "@/lib/anatomy/exploded-raycast";
import { partPresentation, type SelectionView } from "@/lib/anatomy/occlusion";
import { useClearViewOfSelection } from "./use-clear-view";
import { useDissectionRender } from "./use-dissection-render";
import { useDissectionStore } from "@/lib/anatomy/store/dissection-store";

const SYSTEM_COLORS: Record<string, string> = {
  skeletal: "#e8dfc4", muscular: "#9c3f38", cardiac: "#b96760", sensory: "#b0c8ce",
  arterial: "#c05245", venous: "#527c9f", nervous: "#d9b8aa", respiratory: "#b98991",
  digestive: "#b8916b", urinary: "#b47961", lymphatic: "#879f7c", endocrine: "#c5a09a",
  reproductive: "#bda098", integumentary: "#ba9b7d", connective: "#aec3bb",
  attachments: "#a9705f",
};

/**
 * The part under the pointer, ignoring parts that are ghosted or hidden while a structure is selected,
 * so clicking the see-through blockers selects the structure behind them instead.
 */
function pickablePart(e: ThreeEvent<MouseEvent | PointerEvent>): { id: string } | null {
  const { selectedStructureId, selectionView, blockers } = useAnatomyStore.getState();
  for (const hit of e.intersections) {
    const parts = hit.object.userData.kypParts as BP3DAtlas["parts"] | undefined;
    const partIndex = hit.object.userData.kypPartIndex as THREE.BufferAttribute | undefined;
    if (!parts || !partIndex || !hit.face) continue;
    const part = parts[Math.round(partIndex.getX(hit.face.a))];
    if (!part) continue;
    const look = partPresentation(part.id, selectedStructureId, selectionView, blockers);
    if (look.hidden || look.ghost) continue;
    const dissect = useDissectionStore.getState().view;
    if (dissect && (!dissect.scope.has(part.id) || dissect.hidden.has(part.id))) continue;
    return part;
  }
  return null;
}

/** Surface finish per system: dry bone, damp muscle, glossy vessels and wet organs. */
const SYSTEM_ROUGHNESS: Record<string, number> = {
  skeletal: 0.6, muscular: 0.52, cardiac: 0.38, sensory: 0.3, arterial: 0.36, venous: 0.36, nervous: 0.45,
  respiratory: 0.42, digestive: 0.4, urinary: 0.4, lymphatic: 0.5, endocrine: 0.42, reproductive: 0.42,
  integumentary: 0.55, connective: 0.5, attachments: 0.5,
};

const SYSTEM_ORDER = [
  "integumentary", "connective", "muscular", "skeletal",
  "arterial", "venous", "cardiac", "respiratory",
  "digestive", "urinary", "endocrine", "reproductive",
  "lymphatic", "sensory", "nervous", "attachments",
];

export function AnatomyModel() {
  const { atlas, geometries, error } = useAnatomyModel();
  const systemVisibility = useAnatomyStore((s) => s.systemVisibility);
  const selectedStructureId = useAnatomyStore((s) => s.selectedStructureId);
  const hoveredStructureId = useAnatomyStore((s) => s.hoveredStructureId);
  const selectStructure = useAnatomyStore((s) => s.selectStructure);
  const setHovered = useAnatomyStore((s) => s.setHovered);
  const brainModeActive = useAnatomyStore((s) => s.brainModeActive);
  const activeBrainPreset = useAnatomyStore((s) => s.activeBrainPreset);
  const selectionView = useAnatomyStore((s) => s.selectionView);
  const blockers = useAnatomyStore((s) => s.blockers);
  useClearViewOfSelection(atlas, geometries);
  const dissection = useDissectionRender(atlas, geometries);

  // Atlas system ids and store ids are the same namespace (see SystemId in lib/anatomy/types.ts).
  const isSystemVisible = React.useCallback(
    (system: string): boolean => systemVisibility[system as keyof typeof systemVisibility] ?? false,
    [systemVisibility]
  );

  // One eased explode level drives every system and the muscle shader, so they
  // move together. It is a ref, not state: dragging the slider re-renders nothing.
  const explodeLevelRef = React.useRef({ value: useCameraStore.getState().explodeLevel });
  const invalidate = useThree((s) => s.invalidate);
  React.useEffect(() => useCameraStore.subscribe(() => invalidate()), [invalidate]);
  // Coming back to the page with the model already exploded: start at that view.
  const get = useThree((s) => s.get);
  React.useEffect(() => {
    const { camera } = get();
    if (!(camera instanceof THREE.PerspectiveCamera)) return;
    camera.fov = explodeFov(explodeLevelRef.current.value);
    camera.updateProjectionMatrix();
    invalidate();
  }, [get, invalidate]);
  // Priority -1: runs before the meshes read the value in the same frame.
  useFrame(({ camera }, delta) => {
    const shown = explodeLevelRef.current;
    const target = useCameraStore.getState().explodeLevel;
    if (shown.value === target) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    shown.value = reduced ? target : stepExplodeLevel(shown.value, target, delta);
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = explodeFov(shown.value);
      camera.updateProjectionMatrix();
    }
    invalidate();
  }, -1);

  // Fully exploded offsets per system (mesh.position for all systems except muscular)
  const explodeOffsets = React.useMemo<Map<string, [number, number, number]>>(() => {
    const result = new Map<string, [number, number, number]>();
    if (!geometries) return result;
    const explodable: ExplodableSystem[] = [];
    for (const sysId of SYSTEM_ORDER) {
      const sg = geometries.get(sysId);
      if (!sg || !sg.geometry.boundingBox) continue;
      const visible = brainModeActive ? sysId === "nervous" : isSystemVisible(sysId);
      explodable.push({
        id: sysId,
        bounds: {
          min: [sg.geometry.boundingBox.min.x, sg.geometry.boundingBox.min.y, sg.geometry.boundingBox.min.z],
          max: [sg.geometry.boundingBox.max.x, sg.geometry.boundingBox.max.y, sg.geometry.boundingBox.max.z],
        },
        visible,
      });
    }
    const offsets = brainModeActive
      ? computeBrainExplodeOffsets(explodable, 1)
      : computeExplodeOffsets(explodable, 1, DEFAULT_EXPLODE_DISTANCE);
    for (const o of offsets) result.set(o.systemId, o.offset);
    // Muscular system-level offset is ALWAYS zero when per-part explode is active
    if (!brainModeActive) result.set("muscular", [0, 0, 0]);
    return result;
  }, [geometries, isSystemVisible, brainModeActive]);

  // Compute per-part explode DataTexture data for the muscular system. Keyed on the muscular geometry
  // itself, not the map: the map is republished whenever another system finishes loading, and a new array
  // would not reach the shader, which keeps the texture it was compiled with.
  const muscleSG = geometries?.get("muscular") ?? null;
  const muscleExplodeData = React.useMemo<Float32Array<ArrayBuffer> | null>(() => {
    if (!muscleSG || !atlas || brainModeActive) return null;
    const conceptNames = new Map<string, string>();
    for (const c of atlas.concepts) conceptNames.set(c.id, c.name);
    const partCount = muscleSG.parts.length;
    const texWidth = THREE.MathUtils.ceilPowerOfTwo(partCount);
    const data = new Float32Array(texWidth * 4);
    muscleSG.parts.forEach((part, i) => {
      const idx = i * 4;
      const name = conceptNames.get(part.conceptId) ?? "";
      const config = classifyMusclePart(part, name);
      data[idx] = config.direction[0];
      data[idx + 1] = config.direction[1];
      data[idx + 2] = config.direction[2];
      data[idx + 3] = config.distance;
    });
    return data;
  }, [muscleSG, atlas, brainModeActive]);

  if (error || !atlas) return null;

  return (
    <group>
      {SYSTEM_ORDER.map((sysId) => {
        const sg = geometries?.get(sysId);
        if (!sg) return null;
        let visible: boolean;
        if (brainModeActive) {
          visible = sysId === "nervous";
        } else {
          visible = isSystemVisible(sysId);
        }
        const color = SYSTEM_COLORS[sysId] ?? "#aebbb8";
        const offset = explodeOffsets.get(sysId) ?? [0, 0, 0];
        // The muscles and the skeleton move part by part in the shader; every other system moves as a block.
        const dissected = dissection.bySystem.get(sysId);
        const perPart: PerPart | null =
          sysId === "muscular" && muscleExplodeData
            ? { data: muscleExplodeData, levelRef: explodeLevelRef, versionRef: null, identityRef: null }
            : dissected
              ? { data: dissected.data, levelRef: dissected.levelRef, versionRef: dissected.versionRef, identityRef: dissected.identityRef }
              : null;
        return (
          <SystemMesh
            key={sysId}
            systemId={sysId}
            geometry={sg.geometry}
            parts={sg.parts}
            color={color}
            visible={visible}
            selectedPartId={selectedStructureId}
            hoveredPartId={hoveredStructureId}
            selectionView={selectionView}
            blockers={blockers}
            explodeOffset={offset}
            explodeLevelRef={explodeLevelRef}
            perPart={perPart}
            brainModeActive={brainModeActive}
            brainPreset={activeBrainPreset}
            onSelect={(partId) => selectStructure(partId)}
            onHover={(partId) => setHovered(partId)}
          />
        );
      })}
    </group>
  );
}

/** Per-part displacement for one system: direction x, y, z and distance per part, scaled by the level. */
interface PerPart {
  data: Float32Array<ArrayBuffer>;
  levelRef: React.RefObject<{ value: number }>;
  /** Goes up whenever `data` is rewritten in place; null when it never is. */
  versionRef: React.RefObject<number> | null;
  /** True while every offset is zero (picking then skips the displaced copy). */
  identityRef: React.RefObject<boolean> | null;
}

interface SystemMeshProps {
  systemId: string;
  geometry: THREE.BufferGeometry;
  parts: BP3DAtlas["parts"];
  color: string;
  visible: boolean;
  selectedPartId: string | null;
  hoveredPartId: string | null;
  selectionView: SelectionView;
  blockers: ReadonlySet<string>;
  explodeOffset: [number, number, number];
  explodeLevelRef: React.RefObject<{ value: number }>;
  perPart: PerPart | null;
  brainModeActive: boolean;
  brainPreset: string | null;
  onSelect: (partId: string) => void;
  onHover: (partId: string | null) => void;
}

function SystemMesh({
  systemId, geometry, parts, color, visible,
  selectedPartId, hoveredPartId, selectionView, blockers, explodeOffset, explodeLevelRef,
  perPart, brainModeActive, brainPreset,
  onSelect, onHover,
}: SystemMeshProps) {
  const meshRef = React.useRef<THREE.Mesh | null>(null);
  const materialRef = React.useRef<THREE.MeshStandardMaterial | null>(null);
  const { invalidate } = useThree();

  const partCount = parts.length;
  const textureWidth = THREE.MathUtils.ceilPowerOfTwo(partCount);
  const perPartData = perPart?.data ?? null;
  const hasPerPartExplode = !!perPartData;
  const dissect = useDissectionStore((st) => st.view);

  // ── Per-part state texture (visibility/selection/hover) ──────────
  //
  // Created once after mount (React-Compiler-safe: no ref writes during
  // render) and disposed on unmount. The Float32Array data is written
  // from effects and flagged via needsUpdate — the standard DataTexture
  // update path. The mesh is gated on `ready` so the first shader
  // compile always finds a live texture.
  const [stateReady, setStateReady] = React.useState(false);
  const stateDataRef = React.useRef<Float32Array | null>(null);
  const stateTextureRef = React.useRef<THREE.DataTexture | null>(null);

  React.useEffect(() => {
    const data = new Float32Array(textureWidth * 4);
    const tex = new THREE.DataTexture(data, textureWidth, 1, THREE.RGBAFormat, THREE.FloatType);
    tex.needsUpdate = true;
    stateDataRef.current = data;
    stateTextureRef.current = tex;
    setStateReady(true);
    return () => {
      tex.dispose();
      stateTextureRef.current = null;
      stateDataRef.current = null;
    };
  }, [textureWidth]);

  // ── Per-part explode texture (muscular only) ─────────────────────
  //
  // One texture per muscleExplodeData version, created inside the memo
  // factory (mutation allowed there) and disposed on replacement.
  const explodeTexture = React.useMemo<THREE.DataTexture | null>(() => {
    if (!perPartData) return null;
    const tex = new THREE.DataTexture(
      perPartData, textureWidth, 1, THREE.RGBAFormat, THREE.FloatType
    );
    tex.needsUpdate = true;
    return tex;
  }, [perPartData, textureWidth]);

  // ── GPU resource disposal ────────────────────────────────────────
  React.useEffect(() => {
    return () => {
      explodeTexture?.dispose();
    };
  }, [explodeTexture]);

  // ── Write visibility/selection/hover into the state texture ──────
  React.useEffect(() => {
    const data = stateDataRef.current;
    const tex = stateTextureRef.current;
    if (!data || !tex) return;
    data.fill(0);
    parts.forEach((part, i) => {
      const idx = i * 4;
      let isVisible = 1;
      // Brain Mode isolates the brain: the nervous system also holds spinal cord and peripheral nerves.
      if (brainModeActive && systemId === "nervous") {
        const shown = conceptIdsForPreset(brainPreset) ?? ALL_BRAIN_CONCEPT_IDS;
        isVisible = shown.has(part.conceptId) ? 1 : 0;
      }
      // While something is selected, the parts in front of it are ghosted or hidden (or, in isolate
      // view, everything else is hidden). This is drawing state only and is rebuilt from scratch.
      const look = partPresentation(part.id, selectedPartId, selectionView, blockers);
      if (look.hidden) isVisible = 0;
      // Dissection: only the dissected structure is drawn, minus what was hidden, and ghosted parts stay see-through.
      let ghosted = look.ghost;
      if (dissect) {
        if (!dissect.scope.has(part.id) || dissect.hidden.has(part.id)) isVisible = 0;
        if (dissect.ghost.has(part.id)) ghosted = true;
      }
      data[idx] = isVisible;
      if (selectedPartId === part.id) data[idx + 1] = 1;
      if (hoveredPartId === part.id) data[idx + 2] = 1;
      if (ghosted) data[idx + 3] = 1;
    });
    tex.needsUpdate = true;
    invalidate();
  }, [stateReady, parts, selectedPartId, hoveredPartId, selectionView, blockers, dissect, brainModeActive, brainPreset, systemId, invalidate]);

  // The offsets array is rewritten in place while dissecting; tell the GPU copy.
  const uploadedVersion = React.useRef(0);
  const explodeTextureRef = React.useRef<THREE.DataTexture | null>(null);
  React.useEffect(() => {
    explodeTextureRef.current = explodeTexture;
  }, [explodeTexture]);
  useFrame(() => {
    const v = perPart?.versionRef?.current ?? 0;
    const tex = explodeTextureRef.current;
    if (tex && v !== uploadedVersion.current) {
      uploadedVersion.current = v;
      tex.needsUpdate = true;
    }
  }, -1);

  // ── Follow the shared eased explode level ────────────────────────
  useFrame(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const level = explodeLevelRef.current.value;
    mesh.position.set(explodeOffset[0] * level, explodeOffset[1] * level, explodeOffset[2] * level);
  });
  React.useEffect(() => {
    invalidate();
  }, [explodeOffset, visible, invalidate]);

  // ── Separate shader program per explode variant ──────────────────
  //
  // The cache key must be on the material from its FIRST compile (set as a JSX prop below).
  // Setting it later, from an effect, let every system reuse the program compiled for the
  // muscles (whose vertex shader reads the per-part explode texture), so other systems read
  // garbage offsets and parts flew apart.
  const programCacheKey = React.useMemo(
    () => () => (hasPerPartExplode ? "kyp-per-part-explode-v3" : "kyp-standard-v3"),
    [hasPerPartExplode]
  );

  // Muscles are moved apart by the shader, so picking has to move them too.
  // The mesh is only mounted once visible and ready, hence those dependencies.
  React.useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh || !perPart) return;
    mesh.raycast = createExplodedRaycast(perPart.data, perPart.levelRef, perPart.versionRef ?? undefined, perPart.identityRef ?? undefined);
    return () => {
      mesh.raycast = THREE.Mesh.prototype.raycast;
    };
  }, [perPart, visible, stateReady]);

  // ── Raycast handlers (typed) ─────────────────────────────────────
  const handleClick = React.useCallback((e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const part = pickablePart(e);
    if (part) onSelect(part.id);
  }, [onSelect]);

  const handlePointerOver = React.useCallback((e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const part = pickablePart(e);
    if (part) {
      onHover(part.id);
      document.body.style.cursor = "pointer";
    }
  }, [onHover]);

  const handlePointerOut = React.useCallback(() => {
    onHover(null);
    document.body.style.cursor = "default";
  }, [onHover]);

  if (!visible || !stateReady) return null;

  // ── Shader injection ─────────────────────────────────────────────
  const shaderHeader = hasPerPartExplode
    ? `attribute float partIndex;\nuniform sampler2D partState;\nuniform float stateWidth;\nuniform sampler2D uExplodeState;\nuniform float uExplodeLevel;\nvarying float vPartVisible;\nvarying float vPartSelected;\nvarying float vPartHovered;\nvarying float vPartGhost;\nvarying float vPartId;\n`
    : `attribute float partIndex;\nuniform sampler2D partState;\nuniform float stateWidth;\nvarying float vPartVisible;\nvarying float vPartSelected;\nvarying float vPartHovered;\nvarying float vPartGhost;\nvarying float vPartId;\n`;

  const vertexReplace = hasPerPartExplode
    ? `#include <begin_vertex>
       vec2 stateUv = vec2((partIndex + 0.5) / stateWidth, 0.5);
       vec4 state = texture2D(partState, stateUv);
       vec4 explodeData = texture2D(uExplodeState, stateUv);
       transformed += explodeData.xyz * explodeData.w * uExplodeLevel;
       vPartId = partIndex;
       vPartVisible = state.x;
       vPartSelected = state.y;
       vPartHovered = state.z;
       vPartGhost = state.w;`
    : `#include <begin_vertex>
       vec2 stateUv = vec2((partIndex + 0.5) / stateWidth, 0.5);
       vec4 state = texture2D(partState, stateUv);
       vPartId = partIndex;
       vPartVisible = state.x;
       vPartSelected = state.y;
       vPartHovered = state.z;
       vPartGhost = state.w;`;

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      userData={{ kypParts: parts, kypPartIndex: geometry.getAttribute("partIndex") }}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      <meshStandardMaterial
        ref={materialRef}
        color={color}
        metalness={0.04}
        roughness={SYSTEM_ROUGHNESS[systemId] ?? 0.45}
        side={THREE.DoubleSide}
        customProgramCacheKey={programCacheKey}
        transparent={systemId === "integumentary"}
        opacity={systemId === "integumentary" ? 0.1 : 1}
        depthWrite={systemId !== "integumentary"}
        onBeforeCompile={(shader) => {
          shader.uniforms.partState = { value: stateTextureRef.current };
          shader.uniforms.stateWidth = { value: textureWidth };
          if (hasPerPartExplode && explodeTexture) {
            // Shared uniform object: updating .value later updates every
            // compiled program that received this reference.
            shader.uniforms.uExplodeState = { value: explodeTexture };
            shader.uniforms.uExplodeLevel = perPart!.levelRef.current;
          }
          shader.vertexShader = shaderHeader + shader.vertexShader;
          shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", vertexReplace);
          shader.fragmentShader =
            `varying float vPartVisible;\nvarying float vPartSelected;\nvarying float vPartHovered;\nvarying float vPartGhost;\nvarying float vPartId;\n` +
            shader.fragmentShader;
          shader.fragmentShader = shader.fragmentShader.replace(
            "#include <clipping_planes_fragment>",
            `#include <clipping_planes_fragment>\nif (vPartVisible < 0.5) discard;`
          );
          shader.fragmentShader = shader.fragmentShader.replace(
            "#include <color_fragment>",
            `#include <color_fragment>\n` +
            `float tone = fract(sin(vPartId * 12.9898) * 43758.5453);\n` +
            `diffuseColor.rgb *= 0.92 + 0.16 * tone;\n` +
            `diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.08, 0.58, 0.53), vPartSelected * 0.75);\n` +
            `diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.95, 0.77, 0.36), vPartHovered * 0.4);\n` +
            // Ghosted parts keep about 30% of their pixels, chosen by interleaved gradient noise: see-through
            // without sorting transparent meshes, and without the regular grid a fixed pattern leaves.
            `if (vPartGhost > 0.5) {\n` +
            `  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));\n` +
            `  if (ign > 0.3) discard;\n` +
            `}`
          );
        }}
      />
    </mesh>
  );
}
