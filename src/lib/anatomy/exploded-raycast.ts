/**
 * Picking for parts that are moved apart in the vertex shader.
 *
 * The GPU draws each part displaced by `direction * distance * level`, but
 * three.js raycasts the untouched geometry. This builds a CPU copy displaced
 * the same way and raycasts that instead. The copy shares the index and part
 * attributes, so a hit's face still identifies the same part. It is built only
 * when a pointer event needs it and the level has changed.
 */
import * as THREE from "three";

export function createExplodedRaycast(
  /** Per part: direction x, y, z and distance. The same data the shader reads. */
  partOffsets: ArrayLike<number>,
  level: { readonly current: { value: number } },
  /** Bumped whenever `partOffsets` is rewritten in place, so a cached copy is not reused after it changes. */
  version?: { readonly current: number },
  /** True while every offset is zero: the displaced copy is then skipped (it would copy the whole geometry). */
  identity?: { readonly current: boolean }
) {
  let cache: { source: THREE.BufferGeometry; level: number; version: number; moved: THREE.BufferGeometry } | null = null;

  const displaced = (source: THREE.BufferGeometry, amount: number): THREE.BufferGeometry => {
    const v = version?.current ?? 0;
    if (cache && cache.source === source && cache.level === amount && cache.version === v) return cache.moved;
    const positions = source.getAttribute("position");
    const partIndex = source.getAttribute("partIndex");
    const out = new Float32Array(positions.count * 3);
    for (let v = 0; v < positions.count; v++) {
      const o = Math.round(partIndex.getX(v)) * 4;
      const move = partOffsets[o + 3] * amount;
      out[v * 3] = positions.getX(v) + partOffsets[o] * move;
      out[v * 3 + 1] = positions.getY(v) + partOffsets[o + 1] * move;
      out[v * 3 + 2] = positions.getZ(v) + partOffsets[o + 2] * move;
    }
    const moved = new THREE.BufferGeometry();
    moved.setAttribute("position", new THREE.BufferAttribute(out, 3));
    moved.setAttribute("partIndex", partIndex);
    moved.setIndex(source.getIndex());
    moved.computeBoundingBox();
    moved.computeBoundingSphere();
    cache = { source, level: amount, version: v, moved };
    return moved;
  };

  return function raycast(this: THREE.Mesh, raycaster: THREE.Raycaster, intersects: THREE.Intersection[]) {
    const amount = level.current.value;
    if (amount === 0 || identity?.current) {
      THREE.Mesh.prototype.raycast.call(this, raycaster, intersects);
      return;
    }
    const drawn = this.geometry;
    this.geometry = displaced(drawn, amount);
    try {
      THREE.Mesh.prototype.raycast.call(this, raycaster, intersects);
    } finally {
      this.geometry = drawn;
    }
  };
}
