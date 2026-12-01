import { describe, it, expect } from "bun:test";
import { findBlockers, partPresentation, samplePoints, segmentHitsBox, type OcclusionPart } from "@/lib/anatomy/occlusion";
import { focusFraming } from "@/lib/anatomy/focus";

/** An axis-aligned box as 12 triangles, nine numbers each. */
function box(min: number[], max: number[]): number[] {
  const [x0, y0, z0] = min;
  const [x1, y1, z1] = max;
  const v = [
    [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0],
    [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1],
  ];
  const faces = [
    [0, 1, 2], [0, 2, 3], [4, 6, 5], [4, 7, 6], [0, 4, 5], [0, 5, 1],
    [3, 2, 6], [3, 6, 7], [0, 3, 7], [0, 7, 4], [1, 5, 6], [1, 6, 2],
  ];
  return faces.flatMap((f) => f.flatMap((i) => v[i]));
}

const part = (id: string, min: number[], max: number[], visible = true): OcclusionPart => ({
  id,
  bounds: [min, max],
  visible,
});

// A small organ at the origin, a muscle sheet in front of it (towards +z), another off to the side.
const organ = part("organ", [-0.05, -0.05, -0.05], [0.05, 0.05, 0.05]);
const muscle = part("muscle", [-0.2, -0.2, 0.2], [0.2, 0.2, 0.25]);
const aside = part("aside", [0.5, -0.2, 0.2], [0.9, 0.2, 0.25]);
const behind = part("behind", [-0.2, -0.2, -0.3], [0.2, 0.2, -0.25]);
const tris: Record<string, number[]> = {
  organ: box(organ.bounds[0] as number[], organ.bounds[1] as number[]),
  muscle: box(muscle.bounds[0] as number[], muscle.bounds[1] as number[]),
  aside: box(aside.bounds[0] as number[], aside.bounds[1] as number[]),
  behind: box(behind.bounds[0] as number[], behind.bounds[1] as number[]),
};
const triangles = (id: string) => tris[id] ?? [];
const view = (camera: [number, number, number], parts = [organ, muscle, aside, behind]) =>
  findBlockers({ targetId: "organ", parts, triangles, camera }).sort();

describe("finding what blocks the view of a structure", () => {
  it("finds the structure standing between the camera and the target, and nothing else", () => {
    expect(view([0, 0, 2])).toEqual(["muscle"]);
  });

  it("depends on where the camera is", () => {
    expect(view([0, 0, -2])).toEqual(["behind"]);
    expect(view([2, 0, 0])).toEqual([]);
  });

  it("ignores structures that are not visible and the target itself", () => {
    const hidden = [organ, { ...muscle, visible: false }, aside, behind];
    expect(view([0, 0, 2], hidden)).toEqual([]);
  });

  it("does not count a structure that only surrounds the camera side of nothing", () => {
    // A camera between the muscle and the organ sees the organ unobstructed.
    expect(view([0, 0, 0.12])).toEqual([]);
  });

  it("samples inside the target's bounding box", () => {
    const points = samplePoints(organ.bounds);
    expect(points).toHaveLength(7);
    for (const p of points) {
      for (let i = 0; i < 3; i++) {
        expect(p[i]).toBeGreaterThanOrEqual(-0.05);
        expect(p[i]).toBeLessThanOrEqual(0.05);
      }
    }
  });

  it("tests segments against boxes", () => {
    expect(segmentHitsBox([0, 0, 2], [0, 0, 0], muscle.bounds)).toBe(true);
    expect(segmentHitsBox([0, 0, 2], [0, 0, 0.3], muscle.bounds)).toBe(false);
    expect(segmentHitsBox([2, 0, 2], [2, 0, 0], muscle.bounds)).toBe(false);
  });
});

describe("how a part is drawn while something is selected", () => {
  const blockers = new Set(["muscle"]);
  it("changes nothing without a selection", () => {
    expect(partPresentation("muscle", null, "hide", blockers)).toEqual({ hidden: false, ghost: false });
  });
  it("ghosts or hides only the blockers", () => {
    expect(partPresentation("muscle", "organ", "ghost", blockers)).toEqual({ hidden: false, ghost: true });
    expect(partPresentation("muscle", "organ", "hide", blockers)).toEqual({ hidden: true, ghost: false });
    expect(partPresentation("aside", "organ", "ghost", blockers)).toEqual({ hidden: false, ghost: false });
    expect(partPresentation("organ", "organ", "hide", blockers)).toEqual({ hidden: false, ghost: false });
  });
  it("isolates by hiding everything except the selection", () => {
    expect(partPresentation("aside", "organ", "isolate", blockers)).toEqual({ hidden: true, ghost: false });
    expect(partPresentation("organ", "organ", "isolate", blockers)).toEqual({ hidden: false, ghost: false });
  });
});

describe("camera framing for a focused structure", () => {
  it("looks at the centre from a distance that grows with the size", () => {
    const small = focusFraming([[0, 0, 0], [0.1, 0.1, 0.1]]);
    const large = focusFraming([[0, 0, 0], [1, 1, 1]]);
    expect(small.center).toEqual([0.05, 0.05, 0.05]);
    expect(large.position[0] - large.center[0]).toBeGreaterThan(small.position[0] - small.center[0]);
  });
});
