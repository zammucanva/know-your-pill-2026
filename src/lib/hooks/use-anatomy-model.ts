"use client";

import * as React from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { fetchWithRetry, isAbortError } from "@/lib/hooks/fetch-with-retry";
import { imgPath } from "@/lib/kyp/image-path";
import { atlasManifestPath } from "@/lib/anatomy/atlas-source";
import { useModelLoadingStore, type ModelErrorCategory } from "@/lib/anatomy/store/model-loading-store";
import { useAnatomyStore } from "@/lib/anatomy/store/anatomy-store";
import { chunksForSystems, wantedSystemsKey } from "@/lib/anatomy/chunk-plan";
import { applyFocusLink } from "@/lib/anatomy/focus-link";

/**
 * BodyParts3D atlas data types.
 *
 * The atlas is distributed as:
 *  - atlas.json: a manifest with 2,234 parts, 3,432 concepts, 15 chunks
 *  - body-0.bin.gz through body-14.bin.gz: packed binary geometry data
 *
 * Each part has offsets into its chunk's binary buffer:
 *  - positions: Float32Array at offset `positions`, length vertexCount * 3
 *  - normals: Int16Array (normalized) at offset `normals`, length vertexCount * 3
 *  - indices: Uint32Array at offset `indices`, length indexCount
 *
 * License: CC BY 4.0 — BodyParts3D, © The Database Center for Life Science.
 * See public/models/ATTRIBUTION.md for full attribution.
 */

export type BP3DSystemId = string;

export interface BP3DPart {
  id: string;
  name: string;
  conceptId: string;
  system: BP3DSystemId;
  chunk: number;
  positions: number;
  normals: number;
  indices: number;
  vertexCount: number;
  indexCount: number;
  bounds: [number[], number[]];
}

export interface BP3DConcept {
  id: string;
  name: string;
  elements: string[];
}

export interface BP3DChunk {
  url: string;
  bytes: number;
  gzip?: string;
  gzipBytes?: number;
  /** Short content hash; appended as ?v= so chunks can be cached as immutable. */
  hash?: string;
}

export interface BP3DAtlas {
  version: string;
  parts: BP3DPart[];
  concepts: BP3DConcept[];
  chunks: BP3DChunk[];
  triangles: number;
}

/**
 * Loaded geometry per system — a single merged BufferGeometry with a
 * `partIndex` attribute so the shader can control per-part visibility,
 * selection, and explode offset.
 */
export interface SystemGeometry {
  systemId: string;
  geometry: THREE.BufferGeometry;
  /** Map of partIndex → part metadata, for picking. */
  parts: BP3DPart[];
}

/**
 * A load failure that knows which overlay category it belongs to:
 *  - "anatomy-asset": the manifest or a chunk could not be fetched, even
 *    after fetchWithRetry's backoff was exhausted.
 *  - "runtime": the data arrived but could not be decoded or merged into
 *    renderable geometry.
 *
 * Anything else reaching the final catch is a network-level error thrown by
 * fetchWithRetry and is treated as an "anatomy-asset" failure.
 */
class CategorizedLoadError extends Error {
  readonly category: ModelErrorCategory;

  constructor(message: string, category: ModelErrorCategory) {
    super(message);
    this.name = "CategorizedLoadError";
    this.category = category;
  }
}


/** One manifest load: the downloaded chunks and the geometry built from them. Replaced on retry. */
interface LoadSession {
  atlas: BP3DAtlas;
  signal: AbortSignal;
  buffers: (ArrayBuffer | null)[];
  inflight: Map<number, Promise<ArrayBuffer>>;
  /** Parts of each system, in manifest order (the order sets each part's per-system index). */
  systemParts: Map<string, BP3DPart[]>;
  systemChunks: Map<string, number[]>;
  /** The systems with parts in each chunk. A chunk is released once all of them are built. */
  chunkSystems: Set<string>[];
  /** Built systems. A system is built once and kept: hiding it costs nothing to draw. */
  result: Map<string, SystemGeometry>;
}

function createSession(atlas: BP3DAtlas, signal: AbortSignal): LoadSession {
  const systemParts = new Map<string, BP3DPart[]>();
  for (const part of atlas.parts) {
    let list = systemParts.get(part.system);
    if (!list) systemParts.set(part.system, (list = []));
    list.push(part);
  }
  const systemChunks = new Map<string, number[]>();
  systemParts.forEach((parts, sys) => systemChunks.set(sys, chunksForSystems({ parts }, [sys])));
  const chunkSystems = atlas.chunks.map(() => new Set<string>());
  for (const part of atlas.parts) chunkSystems[part.chunk].add(part.system);
  return {
    atlas,
    signal,
    buffers: new Array(atlas.chunks.length).fill(null),
    inflight: new Map(),
    systemParts,
    systemChunks,
    chunkSystems,
    result: new Map(),
  };
}

/** Download and unpack one chunk. */
async function downloadChunk(chunk: BP3DChunk, ci: number, signal: AbortSignal): Promise<ArrayBuffer> {
  const base = chunk.gzip ? chunk.gzip : chunk.url;
  const response = await fetchWithRetry(imgPath(chunk.hash ? `${base}?v=${chunk.hash}` : base), { signal });
  if (!response.ok) {
    throw new CategorizedLoadError(`Could not load chunk ${ci} (HTTP ${response.status}).`, "anatomy-asset");
  }
  const payload = await response.arrayBuffer();
  // The server may already have undone the gzip; check the magic bytes.
  const signature = new Uint8Array(payload, 0, Math.min(2, payload.byteLength));
  const isGzip = signature[0] === 0x1f && signature[1] === 0x8b;
  let buffer: ArrayBuffer;
  try {
    if (isGzip) {
      const stream = new Blob([payload]).stream().pipeThrough(new DecompressionStream("gzip"));
      buffer = await new Response(stream).arrayBuffer();
    } else {
      buffer = payload;
    }
  } catch {
    throw new CategorizedLoadError(`Could not decode chunk ${ci}.`, "runtime");
  }
  if (buffer.byteLength !== chunk.bytes) {
    throw new CategorizedLoadError(`Chunk ${ci} was incomplete.`, "anatomy-asset");
  }
  return buffer;
}

/** A chunk's data, downloading it at most once per session even when several systems ask at the same time. */
function fetchChunk(session: LoadSession, ci: number): Promise<ArrayBuffer> {
  const have = session.buffers[ci];
  if (have) return Promise.resolve(have);
  let pending = session.inflight.get(ci);
  if (!pending) {
    pending = downloadChunk(session.atlas.chunks[ci], ci, session.signal)
      .then((buf) => {
        session.buffers[ci] = buf;
        return buf;
      })
      .finally(() => session.inflight.delete(ci));
    session.inflight.set(ci, pending);
  }
  return pending;
}

/**
 * Build the merged geometry of each listed system whose chunks have all arrived. Returns true if any was built.
 *
 * IMPORTANT: the `partIndex` attribute written into each geometry MUST be the per-system index
 * (0 .. parts.length-1), NOT the global part index. SystemMesh sizes its per-part DataTexture by the
 * per-system part count and indexes it with these values; a global index would read out-of-bounds texels
 * and per-part visibility, selection and hover would silently break.
 */
function buildSystems(session: LoadSession, systemIds: readonly string[]): boolean {
  let added = false;
  for (const sys of systemIds) {
    const parts = session.systemParts.get(sys);
    const chunks = session.systemChunks.get(sys);
    if (!parts || !chunks || session.result.has(sys) || !chunks.every((c) => session.buffers[c])) continue;
    const geoms: THREE.BufferGeometry[] = [];
    try {
      parts.forEach((part, perSystemIndex) => {
        const buffer = session.buffers[part.chunk]!;
        const g = new THREE.BufferGeometry();
        g.setAttribute(
          "position",
          new THREE.BufferAttribute(new Float32Array(buffer, part.positions, part.vertexCount * 3), 3)
        );
        g.setAttribute(
          "normal",
          new THREE.BufferAttribute(new Int16Array(buffer, part.normals, part.vertexCount * 3), 3, true)
        );
        g.setIndex(new THREE.BufferAttribute(new Uint32Array(buffer, part.indices, part.indexCount), 1));
        g.setAttribute(
          "partIndex",
          new THREE.BufferAttribute(new Float32Array(part.vertexCount).fill(perSystemIndex), 1)
        );
        geoms.push(g);
      });
      // mergeGeometries() does not compute bounds; without them the merged mesh is frustum-culled away.
      const merged = mergeGeometries(geoms, false);
      if (merged) {
        merged.computeBoundingBox();
        merged.computeBoundingSphere();
        session.result.set(sys, { systemId: sys, geometry: merged, parts });
        added = true;
      }
    } catch (e) {
      throw new CategorizedLoadError(
        e instanceof Error && e.message ? e.message : "Could not build anatomy geometry.",
        "runtime"
      );
    } finally {
      geoms.forEach((g) => g.dispose());
    }
  }
  // The merged geometry holds its own copy of the data, so a chunk whose systems are all built is no
  // longer needed (about 60 MB unpacked for the whole full body).
  if (added) {
    session.chunkSystems.forEach((owners, ci) => {
      if (session.buffers[ci] && [...owners].every((sys) => session.result.has(sys))) session.buffers[ci] = null;
    });
  }
  return added;
}

function reportFailure(e: unknown) {
  const msg = e instanceof Error && e.message ? e.message : "Failed to load anatomy model.";
  // Anything uncategorised is a network-level error thrown by fetchWithRetry after its backoff ran out.
  const category: ModelErrorCategory = e instanceof CategorizedLoadError ? e.category : "anatomy-asset";
  const store = useModelLoadingStore.getState();
  store.setLoadingSystems([]);
  // The full overlay (with "Try again") only shows while not loaded.
  store.setLoaded(false);
  store.setError(msg, category);
}

/**
 * useAnatomyModel — loads the atlas manifest, then the geometry of the systems on screen, and nothing else.
 *
 * The body is split into chunk files. Only the chunks holding a system that is switched on are
 * downloaded, so the first view skips the systems that start hidden, and focusing on one structure (a
 * dissection, Brain Mode, or `?focus=heart` on the page URL) downloads just that structure's files.
 * Switching another system on later downloads its chunks then, with a small "Loading…" chip instead of
 * the full overlay. A chunk is never downloaded twice and a built system is never rebuilt.
 *
 * Loading is resilient: every request goes through fetchWithRetry (exponential backoff on network errors,
 * 5xx and 429). "Try again" in the overlay calls retry() in the model-loading store, which bumps
 * `retryToken`; the manifest effect depends on it, so the whole load starts over, after aborting every
 * in-flight fetch of the previous attempt.
 *
 * Returns:
 *  - atlas: the parsed manifest (for the structure tree, inspector, etc.)
 *  - geometries: a map of systemId → SystemGeometry, holding the systems loaded so far
 *  - progress: 0–100 for the current download (mirrored from the model-loading store)
 *  - error: string if loading failed (mirrored from the model-loading store)
 */
export function useAnatomyModel() {
  const [atlas, setAtlas] = React.useState<BP3DAtlas | null>(null);
  const [geometries, setGeometries] = React.useState<Map<string, SystemGeometry> | null>(null);
  const [session, setSession] = React.useState<LoadSession | null>(null);

  const progress = useModelLoadingStore((s) => s.progress);
  const error = useModelLoadingStore((s) => s.error);
  const retryToken = useModelLoadingStore((s) => s.retryToken);
  const wantedKey = useAnatomyStore(wantedSystemsKey);

  // 1. The manifest. Re-runs on retry.
  React.useEffect(() => {
    let disposed = false;
    const abort = new AbortController();
    setAtlas(null);
    setGeometries(null);
    setSession(null);

    (async () => {
      try {
        const res = await fetchWithRetry(imgPath(atlasManifestPath()), { signal: abort.signal });
        if (!res.ok) {
          throw new CategorizedLoadError(`Could not load anatomy manifest (HTTP ${res.status}).`, "anatomy-asset");
        }
        let data: BP3DAtlas;
        try {
          data = await res.json();
        } catch {
          throw new CategorizedLoadError("Anatomy manifest is corrupt.", "anatomy-asset");
        }
        if (disposed) return;
        // A focus link narrows what is on screen before any geometry is requested.
        applyFocusLink(data);
        setAtlas(data);
        setSession(createSession(data, abort.signal));
      } catch (e) {
        if (disposed || isAbortError(e)) return;
        reportFailure(e);
      }
    })();

    return () => {
      disposed = true;
      // Cancels in-flight fetches and pending backoff waits of this attempt.
      abort.abort();
    };
  }, [retryToken]);

  // 2. The geometry of the systems on screen. Re-runs whenever that set changes.
  React.useEffect(() => {
    if (!session) return;
    let stale = false;
    const store = useModelLoadingStore.getState();
    const wanted = wantedKey ? wantedKey.split(",") : [];
    const missing = wanted.filter((s) => session.systemParts.has(s) && !session.result.has(s));
    const needed = [...new Set(missing.flatMap((s) => session.systemChunks.get(s) ?? []))].sort((a, b) => a - b);

    const publish = () => {
      if (stale || session.signal.aborted) return;
      if (buildSystems(session, missing)) {
        setGeometries(new Map(session.result));
        store.setPartial(true);
      }
    };

    if (needed.length === 0) {
      publish();
      store.setLoadingSystems([]);
      store.setProgress(100);
      store.setLoaded(true);
      return;
    }

    let done = needed.filter((c) => session.buffers[c]).length;
    store.setProgress(Math.round((done / needed.length) * 100));
    store.setLoadingSystems(missing);
    // Systems whose chunks are already here appear at once.
    publish();

    (async () => {
      try {
        const queue = needed.filter((c) => !session.buffers[c]);
        let cursor = 0;
        // Three downloads at a time. When the wanted set changes, this round stops starting new ones; a
        // download already running still finishes and lands in the session for the next round to use.
        await Promise.all(
          Array.from({ length: Math.min(3, queue.length) }, async () => {
            while (cursor < queue.length && !stale) {
              await fetchChunk(session, queue[cursor++]);
              done++;
              if (stale) return;
              store.setProgress(Math.round((done / needed.length) * 100));
              publish();
            }
          })
        );
        if (stale || session.signal.aborted) return;
        publish();
        store.setLoadingSystems([]);
        store.setLoaded(true);
      } catch (e) {
        if (stale || session.signal.aborted || isAbortError(e)) return;
        reportFailure(e);
      }
    })();

    return () => {
      stale = true;
    };
  }, [session, wantedKey]);

  return { atlas, geometries, progress, error };
}
