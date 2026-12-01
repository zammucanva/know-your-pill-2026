/**
 * Where the camera goes to look at a structure. Shared by the camera rig (which flies there) and the
 * view-clearing logic (which needs to know the destination before the camera arrives).
 */
type Bounds = readonly [readonly number[], readonly number[]];

export function focusFraming(bounds: Bounds): {
  center: [number, number, number];
  position: [number, number, number];
} {
  const center = [0, 1, 2].map((i) => (bounds[0][i] + bounds[1][i]) / 2) as [number, number, number];
  const maxDim = Math.max(...[0, 1, 2].map((i) => bounds[1][i] - bounds[0][i]));
  const offset = maxDim * 2.5 + 0.3;
  return {
    center,
    position: [center[0] + offset * 0.7, center[1] + offset * 0.3, center[2] + offset * 0.7],
  };
}
