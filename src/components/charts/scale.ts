/** Data → pixel mapping shared by the chart components. y grows upwards in data space. */
export type Pad = { top: number; right: number; bottom: number; left: number };
export type Dom = { x: readonly number[]; y: readonly number[] };

export function makeScale(width: number, height: number, pad: Pad, domain: Dom, equal = false) {
  const w = width - pad.left - pad.right;
  const h = height - pad.top - pad.bottom;
  let dx = [domain.x[0], domain.x[1]];
  let dy = [domain.y[0], domain.y[1]];
  if (equal) {
    // Widen one axis so one unit has the same length on both.
    const sx = w / (dx[1] - dx[0]);
    const sy = h / (dy[1] - dy[0]);
    if (sx > sy) {
      const extra = (w / sy - (dx[1] - dx[0])) / 2;
      dx = [dx[0] - extra, dx[1] + extra];
    } else {
      const extra = (h / sx - (dy[1] - dy[0])) / 2;
      dy = [dy[0] - extra, dy[1] + extra];
    }
  }
  const kx = w / (dx[1] - dx[0]);
  const ky = h / (dy[1] - dy[0]);
  return {
    x: (v: number) => pad.left + (v - dx[0]) * kx,
    y: (v: number) => pad.top + (dy[1] - v) * ky,
    kx,
    ky,
    dx,
    dy,
    rect: { x: pad.left, y: pad.top, w, h },
  };
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
