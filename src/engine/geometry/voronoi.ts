/**
 * Exact Voronoi cells of centroids, clipped to a rectangle, via half-plane clipping
 * (Sutherland–Hodgman). O(k²·v): trivial for k ≤ 8, cheap enough to recompute per frame
 * while centroids move. No dependency needed.
 */
export type Pt = readonly [number, number];

export function clipHalfPlane(poly: Pt[], keep: (p: Pt) => number): Pt[] {
  // keep(p) <= 0 means inside.
  const out: Pt[] = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const fa = keep(a);
    const fb = keep(b);
    if (fa <= 0) out.push(a);
    if ((fa <= 0) !== (fb <= 0)) {
      const t = fa / (fa - fb);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  return out;
}

/** Cell i = {p : |p - c_i|² ≤ |p - c_j|² ∀j}. Linear in p: 2p·(c_j - c_i) - (|c_j|² - |c_i|²) ≤ 0. */
export function voronoiCells(centroids: readonly Pt[], rect: { x0: number; y0: number; x1: number; y1: number }): Pt[][] {
  const box: Pt[] = [
    [rect.x0, rect.y0],
    [rect.x1, rect.y0],
    [rect.x1, rect.y1],
    [rect.x0, rect.y1],
  ];
  return centroids.map((ci, i) => {
    let poly = box;
    centroids.forEach((cj, j) => {
      if (i === j || poly.length === 0) return;
      const nx = 2 * (cj[0] - ci[0]);
      const ny = 2 * (cj[1] - ci[1]);
      const c = cj[0] ** 2 + cj[1] ** 2 - ci[0] ** 2 - ci[1] ** 2;
      if (nx === 0 && ny === 0) return; // coincident centroids: tie, leave cell as is
      poly = clipHalfPlane(poly, (p) => nx * p[0] + ny * p[1] - c);
    });
    return poly;
  });
}

/** Shared edges between cells (for drawing boundaries once, dashed). */
export function voronoiEdges(cells: Pt[][], eps = 1e-6): [Pt, Pt][] {
  const edges: [Pt, Pt][] = [];
  const key = (p: Pt) => `${Math.round(p[0] / eps)},${Math.round(p[1] / eps)}`;
  const seen = new Map<string, number>();
  cells.forEach((cell) => {
    for (let i = 0; i < cell.length; i++) {
      const a = cell[i];
      const b = cell[(i + 1) % cell.length];
      const k = [key(a), key(b)].sort().join("|");
      seen.set(k, (seen.get(k) ?? 0) + 1);
      if (seen.get(k) === 2) edges.push([a, b]);
    }
  });
  return edges;
}
