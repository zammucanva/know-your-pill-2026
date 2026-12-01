import { describe, it, expect } from "bun:test";
import * as THREE from "three";
import { createExplodedRaycast } from "@/lib/anatomy/exploded-raycast";

/** Two small triangles facing +z: part 0 on the left of the axis, part 1 on the right. */
function twoParts() {
  const tri = (x: number) => [x - 0.05, -0.05, 0, x + 0.05, -0.05, 0, x, 0.05, 0];
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array([...tri(-0.1), ...tri(0.1)]), 3));
  geometry.setAttribute("partIndex", new THREE.BufferAttribute(new Float32Array([0, 0, 0, 1, 1, 1]), 1));
  geometry.setIndex([0, 1, 2, 3, 4, 5]);
  // Part 0 moves left by 0.5 at full explode, part 1 moves right by 0.5.
  const offsets = new Float32Array([-1, 0, 0, 0.5, 1, 0, 0, 0.5]);
  const level = { current: { value: 0 } };
  const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
  mesh.raycast = createExplodedRaycast(offsets, level);
  const partAt = (x: number) => {
    const hit = new THREE.Raycaster(new THREE.Vector3(x, 0, 1), new THREE.Vector3(0, 0, -1)).intersectObject(mesh)[0];
    return hit ? geometry.getAttribute("partIndex").getX(hit.face!.a) : null;
  };
  return { geometry, mesh, level, partAt };
}

describe("picking exploded parts", () => {
  it("uses the original positions when not exploded", () => {
    const { partAt } = twoParts();
    expect(partAt(-0.1)).toBe(0);
    expect(partAt(0.1)).toBe(1);
    expect(partAt(0.6)).toBeNull();
  });

  it("finds each part where it is drawn, and no longer where it was", () => {
    const { partAt, level } = twoParts();
    level.current.value = 1;
    expect(partAt(-0.6)).toBe(0);
    expect(partAt(0.6)).toBe(1);
    expect(partAt(-0.1)).toBeNull();
    expect(partAt(0.1)).toBeNull();
  });

  it("follows the level as it changes", () => {
    const { partAt, level } = twoParts();
    level.current.value = 0.5;
    expect(partAt(0.35)).toBe(1);
    level.current.value = 1;
    expect(partAt(0.35)).toBeNull();
    expect(partAt(0.6)).toBe(1);
    level.current.value = 0;
    expect(partAt(0.1)).toBe(1);
  });

  it("leaves the drawn geometry untouched", () => {
    const { geometry, mesh, partAt, level } = twoParts();
    const before = Array.from(geometry.getAttribute("position").array);
    level.current.value = 1;
    partAt(0.6);
    expect(mesh.geometry).toBe(geometry);
    expect(Array.from(geometry.getAttribute("position").array)).toEqual(before);
  });
});
