import React, { useMemo } from "react";
import { lerpPoint, mixColour, withAlpha } from "../../animation";
import { colours, fonts, glow, series, stroke, type } from "../../design/tokens";
import { Pt, voronoiCells, voronoiEdges } from "../../engine/geometry/voronoi";
import { CentroidMarker, Marker } from "../markers/Marker";

type Vec = readonly number[];
export type Domain = { x: readonly number[]; y: readonly number[] };

export type ScatterPlotProps = {
  width: number;
  height: number;
  points: readonly Vec[];
  domain: Domain;
  padding?: { top: number; right: number; bottom: number; left: number };

  /** Per-point reveal 0..1 (or one value for all). */
  reveal?: number | readonly number[];
  /** Cluster index per point; null = unassigned neutral points. */
  assignments?: readonly number[] | null;
  /** Previous assignment, for animated recolouring; `assignT` blends prev → current. */
  prevAssignments?: readonly number[] | null;
  assignT?: number | readonly number[];

  centroids?: readonly Vec[];
  /** If set, centroids are drawn at lerp(prevCentroids, centroids, moveT). */
  prevCentroids?: readonly Vec[];
  moveT?: number;
  centroidVariant?: "diamond" | "mean";
  centroidReveal?: number;
  centroidTicks?: number;
  /** Show faint trails of where centroids moved from. */
  trails?: readonly Vec[][];

  connectors?: number; // 0..1 draw-on
  voronoi?: number; // 0..1 opacity
  axes?: { x?: string; y?: string; ticks?: boolean } | null;
  /** Point indices to emphasise (ring + enlarge). */
  highlight?: readonly number[];
  highlightT?: number;
  dimOthers?: number;
  pointRadius?: number;
  idPrefix?: string;
};

const DEFAULT_PAD = { top: 90, right: 56, bottom: 56, left: 56 };

export const ScatterPlot: React.FC<ScatterPlotProps> = (props) => {
  const {
    width,
    height,
    points,
  } = props;
  let domain: Domain = props.domain;
  const {
    padding = DEFAULT_PAD,
    reveal = 1,
    assignments = null,
    prevAssignments = null,
    assignT = 1,
    centroids,
    prevCentroids,
    moveT = 1,
    centroidVariant = "diamond",
    centroidReveal = 1,
    centroidTicks = 0,
    trails,
    connectors = 0,
    voronoi = 0,
    axes = null,
    highlight = [],
    highlightT = 0,
    dimOthers = 0,
    pointRadius = 11,
    idPrefix = "sp",
  } = props;

  const plot = {
    x0: padding.left,
    y0: padding.top,
    x1: width - padding.right,
    y1: height - padding.bottom,
  };
  // Equal scale on both axes (distances must look like distances for K-means).
  // Unless axes are drawn, the data domain is widened symmetrically to fill the plot area.
  {
    const w = plot.x1 - plot.x0;
    const h = plot.y1 - plot.y0;
    const sx0 = domain.x[1] - domain.x[0];
    const sy0 = domain.y[1] - domain.y[0];
    if (!axes) {
      if (w / h > sx0 / sy0) {
        const extra = (sy0 * (w / h) - sx0) / 2;
        domain = { x: [domain.x[0] - extra, domain.x[1] + extra], y: domain.y };
      } else {
        const extra = (sx0 * (h / w) - sy0) / 2;
        domain = { x: domain.x, y: [domain.y[0] - extra, domain.y[1] + extra] };
      }
    }
  }
  const spanX = domain.x[1] - domain.x[0];
  const spanY = domain.y[1] - domain.y[0];
  const s = Math.min((plot.x1 - plot.x0) / spanX, (plot.y1 - plot.y0) / spanY);
  const ox = plot.x0 + ((plot.x1 - plot.x0) - spanX * s) / 2;
  const oy = plot.y0 + ((plot.y1 - plot.y0) - spanY * s) / 2;
  const sx = (v: number) => ox + (v - domain.x[0]) * s;
  const sy = (v: number) => oy + (domain.y[1] - v) * s;
  const map = (p: Vec): [number, number] => [sx(p[0]), sy(p[1])];

  const at = (v: number | readonly number[], i: number) => (typeof v === "number" ? v : v[i] ?? 0);

  const shownCentroids: [number, number][] | undefined = centroids?.map((c, j) =>
    map(prevCentroids ? lerpPoint(prevCentroids[j], c, moveT) : c)
  );

  const cells = useMemo(() => {
    if (!shownCentroids || voronoi <= 0) return null;
    const rect = { x0: sx(domain.x[0]), y0: sy(domain.y[1]), x1: sx(domain.x[1]), y1: sy(domain.y[0]) };
    const c = voronoiCells(shownCentroids as Pt[], rect);
    return { cells: c, edges: voronoiEdges(c) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(shownCentroids), voronoi > 0]);

  const hl = new Set(highlight);
  const g = glow.intensity;

  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <defs>
        {series.map((sr, j) => (
          <radialGradient key={j} id={`${idPrefix}-halo-${j}`}>
            <stop offset="0%" stopColor={sr.colour} stopOpacity={0.9 * g} />
            <stop offset="35%" stopColor={sr.colour} stopOpacity={0.35 * g} />
            <stop offset="100%" stopColor={sr.colour} stopOpacity={0} />
          </radialGradient>
        ))}
        <radialGradient id={`${idPrefix}-halo-n`}>
          <stop offset="0%" stopColor="#E6F6F5" stopOpacity={0.35 * g} />
          <stop offset="100%" stopColor="#E6F6F5" stopOpacity={0} />
        </radialGradient>
      </defs>

      {axes && (
        <g>
          <line x1={sx(domain.x[0])} y1={sy(domain.y[0])} x2={sx(domain.x[1])} y2={sy(domain.y[0])} stroke="rgba(230,246,245,0.45)" strokeWidth={stroke.axis} />
          <line x1={sx(domain.x[0])} y1={sy(domain.y[0])} x2={sx(domain.x[0])} y2={sy(domain.y[1])} stroke="rgba(230,246,245,0.45)" strokeWidth={stroke.axis} />
          {axes.x && (
            <text x={(sx(domain.x[0]) + sx(domain.x[1])) / 2} y={sy(domain.y[0]) + 44} textAnchor="middle" fill={colours.text.muted} fontFamily={fonts.sans} fontWeight={600} fontSize={type.axis}>
              {axes.x}
            </text>
          )}
          {axes.y && (
            <text x={sx(domain.x[0]) + 8} y={sy(domain.y[1]) - 16} fill={colours.text.muted} fontFamily={fonts.sans} fontWeight={600} fontSize={type.axis}>
              {axes.y}
            </text>
          )}
        </g>
      )}

      {cells && (
        <g opacity={voronoi}>
          {cells.cells.map((poly, j) =>
            poly.length ? (
              <polygon key={j} points={poly.map((p) => p.join(",")).join(" ")} fill={withAlpha(series[j % series.length].colour, 0.07)} />
            ) : null
          )}
          {cells.edges.map(([a, b], i) => (
            <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="rgba(230,246,245,0.5)" strokeWidth={2.5} strokeDasharray="10 9" />
          ))}
        </g>
      )}

      {trails?.map((trail, j) => (
        <polyline
          key={`t${j}`}
          points={trail.map((p) => map(p).join(",")).join(" ")}
          fill="none"
          stroke={withAlpha(series[j].colour, 0.55)}
          strokeWidth={3}
          strokeDasharray="2 8"
          strokeLinecap="round"
        />
      ))}

      {connectors > 0 && assignments && shownCentroids && (
        <g>
          {points.map((p, i) => {
            const a = assignments[i];
            const [x, y] = map(p);
            const [cx, cy] = shownCentroids[a];
            return (
              <line
                key={i}
                x1={x}
                y1={y}
                x2={x + (cx - x) * connectors}
                y2={y + (cy - y) * connectors}
                stroke={withAlpha(series[a].colour, 0.42)}
                strokeWidth={stroke.connector}
                strokeLinecap="round"
              />
            );
          })}
        </g>
      )}

      {points.map((p, i) => {
        const r = at(reveal, i);
        if (r <= 0) return null;
        const [x, y] = map(p);
        const cur = assignments ? assignments[i] : null;
        const prev = prevAssignments ? prevAssignments[i] : null;
        const t = at(assignT, i);
        const target = cur === null ? null : series[cur % series.length];
        const from = prev === null ? null : series[prev % series.length];
        const fromColour = from ? from.colour : "#C9DCDB";
        const colour = target ? mixColour(fromColour, target.colour, t) : fromColour;
        const shape = target && t >= 0.5 ? target.shape : from ? from.shape : "circle";
        const isHl = hl.has(i);
        const scale = (0.4 + 0.6 * r) * (isHl ? 1 + 0.5 * highlightT : 1);
        const opacity = r * (isHl ? 1 : 1 - 0.7 * dimOthers);
        const haloId = target && t > 0 ? `${idPrefix}-halo-${cur! % series.length}` : `${idPrefix}-halo-n`;
        return (
          <g key={i}>
            <Marker x={x} y={y} r={pointRadius} shape={shape} fill={colour} opacity={opacity} scale={scale} haloId={g > 0 ? haloId : undefined} haloScale={glow.pointHalo} haloOpacity={glow.pointHaloOpacity * (target ? 0.4 + 0.6 * t : 0.6)} />
            {isHl && highlightT > 0 && (
              <circle cx={x} cy={y} r={pointRadius * 2.6} fill="none" stroke={colours.accent.signal} strokeWidth={3.5} opacity={highlightT} />
            )}
          </g>
        );
      })}

      {shownCentroids?.map(([x, y], j) => (
        <CentroidMarker
          key={`c${j}`}
          x={x}
          y={y}
          colour={series[j % series.length].colour}
          haloId={g > 0 ? `${idPrefix}-halo-${j % series.length}` : undefined}
          ticks={centroidTicks}
          opacity={centroidReveal}
          variant={centroidVariant}
        />
      ))}
    </svg>
  );
};
