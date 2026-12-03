/**
 * Which structures stand between the camera and a selected structure.
 *
 * Pure geometry, no three.js scene: rays from the camera to several points inside the target's
 * bounding box are tested against the other visible structures, first by bounding box and then by
 * triangle. A structure that blocks any of those rays is an obstructer. Nothing is changed here; the
 * viewer decides whether to ghost, hide or ignore the result, so every choice is reversible.
 */

type Vec3 = readonly [number, number, number];
type Bounds = readonly [readonly number[], readonly number[]];

export interface OcclusionPart {
  id: string;
  bounds: Bounds;
  visible: boolean;
}

export interface OcclusionInput {
  targetId: string;
  parts: readonly OcclusionPart[];
  /** Triangles of a part as a flat x, y, z list: nine numbers per triangle. */
  triangles: (partId: string) => ArrayLike<number>;
  camera: Vec3;
}

/** Fraction of the target's half size at which the extra sample points sit. */
const SAMPLE_REACH = 0.3;
/** A hit this close to the sample point still counts as touching the target, not blocking it. */
const EPSILON = 1e-4;

export function samplePoints(bounds: Bounds): Vec3[] {
  const c = [0, 1, 2].map((i) => (bounds[0][i] + bounds[1][i]) / 2);
  const h = [0, 1, 2].map((i) => ((bounds[1][i] - bounds[0][i]) / 2) * SAMPLE_REACH);
  const points: Vec3[] = [[c[0], c[1], c[2]]];
  for (let axis = 0; axis < 3; axis++) {
    for (const sign of [-1, 1]) {
      const p = [c[0], c[1], c[2]];
      p[axis] += sign * h[axis];
      points.push([p[0], p[1], p[2]]);
    }
  }
  return points;
}

/** Does the segment from `from` to `to` pass through the box? */
export function segmentHitsBox(from: Vec3, to: Vec3, bounds: Bounds): boolean {
  let t0 = 0;
  let t1 = 1;
  for (let i = 0; i < 3; i++) {
    const d = to[i] - from[i];
    if (Math.abs(d) < 1e-12) {
      if (from[i] < bounds[0][i] || from[i] > bounds[1][i]) return false;
      continue;
    }
    let a = (bounds[0][i] - from[i]) / d;
    let b = (bounds[1][i] - from[i]) / d;
    if (a > b) [a, b] = [b, a];
    t0 = Math.max(t0, a);
    t1 = Math.min(t1, b);
    if (t0 > t1) return false;
  }
  return true;
}

/** Moller-Trumbore: distance along the ray to the triangle, or null. Both faces count. */
function rayTriangle(o: Vec3, d: Vec3, tri: ArrayLike<number>, at: number): number | null {
  const e1x = tri[at + 3] - tri[at], e1y = tri[at + 4] - tri[at + 1], e1z = tri[at + 5] - tri[at + 2];
  const e2x = tri[at + 6] - tri[at], e2y = tri[at + 7] - tri[at + 1], e2z = tri[at + 8] - tri[at + 2];
  const px = d[1] * e2z - d[2] * e2y, py = d[2] * e2x - d[0] * e2z, pz = d[0] * e2y - d[1] * e2x;
  const det = e1x * px + e1y * py + e1z * pz;
  if (Math.abs(det) < 1e-14) return null;
  const inv = 1 / det;
  const sx = o[0] - tri[at], sy = o[1] - tri[at + 1], sz = o[2] - tri[at + 2];
  const u = (sx * px + sy * py + sz * pz) * inv;
  if (u < 0 || u > 1) return null;
  const qx = sy * e1z - sz * e1y, qy = sz * e1x - sx * e1z, qz = sx * e1y - sy * e1x;
  const v = (d[0] * qx + d[1] * qy + d[2] * qz) * inv;
  if (v < 0 || u + v > 1) return null;
  return (e2x * qx + e2y * qy + e2z * qz) * inv;
}

/** Ids of the visible structures that block the view of the target, in no particular order. */
export function findBlockers({ targetId, parts, triangles, camera }: OcclusionInput): string[] {
  const target = parts.find((p) => p.id === targetId);
  if (!target) return [];
  const samples = samplePoints(target.bounds);
  const blockers: string[] = [];

  for (const part of parts) {
    if (part.id === targetId || !part.visible) continue;
    let blocks = false;
    let tris: ArrayLike<number> | null = null;
    for (const sample of samples) {
      if (!segmentHitsBox(camera, sample, part.bounds)) continue;
      const dir: Vec3 = [sample[0] - camera[0], sample[1] - camera[1], sample[2] - camera[2]];
      tris ??= triangles(part.id);
      for (let at = 0; at + 8 < tris.length; at += 9) {
        const t = rayTriangle(camera, dir, tris, at);
        if (t !== null && t > 0 && t < 1 - EPSILON) {
          blocks = true;
          break;
        }
      }
      if (blocks) break;
    }
    if (blocks) blockers.push(part.id);
  }
  return blockers;
}

export type SelectionView = "ghost" | "hide" | "isolate";

/**
 * How a part is drawn while something is selected. `ghost` and `hidden` are drawing states only;
 * the anatomy data is never touched, and an empty selection restores everything.
 */
export function partPresentation(
  partId: string,
  selectedId: string | null,
  view: SelectionView,
  blockers: ReadonlySet<string>
): { hidden: boolean; ghost: boolean } {
  if (!selectedId) return { hidden: false, ghost: false };
  if (view === "isolate") return { hidden: partId !== selectedId, ghost: false };
  if (!blockers.has(partId)) return { hidden: false, ghost: false };
  return view === "hide" ? { hidden: true, ghost: false } : { hidden: false, ghost: true };
}
