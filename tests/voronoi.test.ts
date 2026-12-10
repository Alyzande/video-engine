import { describe, expect, it } from "vitest";
import { voronoiCells, voronoiEdges } from "../src/engine/geometry/voronoi";

const rect = { x0: 0, y0: 0, x1: 10, y1: 10 };
const area = (p: readonly (readonly [number, number])[]) =>
  Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;

describe("voronoiCells", () => {
  it("splits a square in half for two symmetric centroids", () => {
    const cells = voronoiCells([[2.5, 5], [7.5, 5]], rect);
    expect(area(cells[0])).toBeCloseTo(50);
    expect(area(cells[1])).toBeCloseTo(50);
    expect(Math.max(...cells[0].map((p) => p[0]))).toBeCloseTo(5);
  });

  it("cells tile the rectangle exactly", () => {
    const cells = voronoiCells([[1, 1], [8, 2], [4, 9], [6, 6]], rect);
    expect(cells.reduce((s, c) => s + area(c), 0)).toBeCloseTo(100, 6);
  });

  it("every cell vertex is at least as close to its own centroid as to any other", () => {
    const cs: [number, number][] = [[1, 1], [8, 2], [4, 9], [6, 6]];
    voronoiCells(cs, rect).forEach((cell, i) =>
      cell.forEach((p) => {
        const d = (c: readonly number[]) => (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2;
        cs.forEach((c) => expect(d(cs[i])).toBeLessThanOrEqual(d(c) + 1e-9));
      })
    );
  });

  it("reports shared interior edges once", () => {
    expect(voronoiEdges(voronoiCells([[2.5, 5], [7.5, 5]], rect))).toHaveLength(1);
  });
});
