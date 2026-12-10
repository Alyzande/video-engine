import { measureText } from "@remotion/layout-utils";
import React, { useMemo } from "react";
import { lerpPoint, mixColour, withAlpha } from "../../animation";
import { useFontsReady } from "../../design/fonts";
import { colours, fonts, glow, series, stroke, type } from "../../design/tokens";
import { Pt, voronoiCells, voronoiEdges } from "../../engine/geometry/voronoi";
import { CentroidMarker, Marker } from "../markers/Marker";

type Vec = readonly number[];
export type Domain = { x: readonly number[]; y: readonly number[] };

export type Callout = {
  /** Anchor in data coordinates. */
  at: Vec;
  text: string;
  series: number;
  /** Label offset from anchor in px. */
  dx?: number;
  dy?: number;
};

export type ScatterPlotProps = {
  width: number;
  height: number;
  points: readonly Vec[];
  domain: Domain;
  padding?: { top: number; right: number; bottom: number; left: number };
  /** true: one unit is the same length on both axes (needed when distance is meaningful). */
  equalScale?: boolean;

  /** 0..1 reveal; with `revealStagger` > 0 points appear one after another. */
  reveal?: number;
  revealStagger?: number;
  /** Cluster index per point; null = unassigned neutral points. */
  assignments?: readonly number[] | null;
  prevAssignments?: readonly number[] | null;
  /** 0..1 blend prevAssignments → assignments. */
  assignT?: number;
  assignStagger?: number;

  centroids?: readonly Vec[] | null;
  prevCentroids?: readonly Vec[] | null;
  moveT?: number;
  centroidVariant?: "diamond" | "mean";
  centroidReveal?: number;
  centroidTicks?: number;
  trails?: number; // 0..1 show path of centroid history (requires centroidHistory)
  centroidHistory?: readonly (readonly Vec[])[] | null; // [step][cluster] -> point

  connectors?: number;
  voronoi?: number;
  axes?: { x?: string; y?: string } | null;
  axesT?: number;
  highlight?: readonly number[];
  highlightT?: number;
  dimOthers?: number;
  pointRadius?: number;
  glyph?: "auto" | "person";
  callouts?: readonly Callout[];
  calloutT?: number;
  glowScale?: number;
  idPrefix?: string;
};

const DEFAULT_PAD = { top: 96, right: 56, bottom: 56, left: 56 };
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
/** Per-item progress for a global 0..1 value with stagger s (fraction of time used for spreading). */
const staggered = (t: number, i: number, n: number, s: number) =>
  s <= 0 || n <= 1 ? clamp01(t) : clamp01((t - (s * i) / (n - 1)) / (1 - s));

export const ScatterPlot: React.FC<ScatterPlotProps> = (props) => {
  const {
    width,
    height,
    points,
    padding = DEFAULT_PAD,
    equalScale = true,
    reveal = 1,
    revealStagger = 0,
    assignments = null,
    prevAssignments = null,
    assignT = 1,
    assignStagger = 0,
    centroids = null,
    prevCentroids = null,
    moveT = 1,
    centroidVariant = "diamond",
    centroidReveal = 1,
    centroidTicks = 0,
    trails = 0,
    centroidHistory = null,
    connectors = 0,
    voronoi = 0,
    axes = null,
    axesT = 1,
    highlight = [],
    highlightT = 0,
    dimOthers = 0,
    pointRadius = 11,
    glyph = "auto",
    callouts = [],
    calloutT = 0,
    glowScale = 1,
    idPrefix = "sp",
  } = props;
  let domain: Domain = props.domain;

  const plot = { x0: padding.left, y0: padding.top, x1: width - padding.right, y1: height - padding.bottom };
  const w = plot.x1 - plot.x0;
  const h = plot.y1 - plot.y0;
  let sxk: number;
  let syk: number;
  let ox = plot.x0;
  let oy = plot.y0;
  if (equalScale) {
    // Widen the domain symmetrically so the plot fills the area at equal scale.
    if (!axes) {
      const dx = domain.x[1] - domain.x[0];
      const dy = domain.y[1] - domain.y[0];
      if (w / h > dx / dy) {
        const extra = (dy * (w / h) - dx) / 2;
        domain = { x: [domain.x[0] - extra, domain.x[1] + extra], y: domain.y };
      } else {
        const extra = (dx * (h / w) - dy) / 2;
        domain = { x: domain.x, y: [domain.y[0] - extra, domain.y[1] + extra] };
      }
    }
    const s = Math.min(w / (domain.x[1] - domain.x[0]), h / (domain.y[1] - domain.y[0]));
    sxk = syk = s;
    ox += (w - (domain.x[1] - domain.x[0]) * s) / 2;
    oy += (h - (domain.y[1] - domain.y[0]) * s) / 2;
  } else {
    sxk = w / (domain.x[1] - domain.x[0]);
    syk = h / (domain.y[1] - domain.y[0]);
  }
  const sx = (v: number) => ox + (v - domain.x[0]) * sxk;
  const sy = (v: number) => oy + (domain.y[1] - v) * syk;
  const map = (p: Vec): [number, number] => [sx(p[0]), sy(p[1])];

  const shownCentroids: [number, number][] | null = centroids
    ? centroids.map((c, j) => map(prevCentroids && prevCentroids[j] ? lerpPoint(prevCentroids[j], c, moveT) : c))
    : null;

  const centroidKey = shownCentroids ? shownCentroids.map((c) => c.map((v) => v.toFixed(2)).join(",")).join(";") : "";
  const cells = useMemo(() => {
    if (!shownCentroids || voronoi <= 0) return null;
    const rect = { x0: sx(domain.x[0]), y0: sy(domain.y[1]), x1: sx(domain.x[1]), y1: sy(domain.y[0]) };
    const c = voronoiCells(shownCentroids as Pt[], rect);
    return { cells: c, edges: voronoiEdges(c) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [centroidKey, voronoi > 0, width, height]);

  const fontsReady = useFontsReady();
  const hl = new Set(highlight);
  const g = glow.intensity * glowScale;
  const n = points.length;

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

      {axes && axesT > 0 && (
        <g opacity={axesT}>
          <line x1={sx(domain.x[0])} y1={sy(domain.y[0])} x2={sx(domain.x[1])} y2={sy(domain.y[0])} stroke="rgba(230,246,245,0.5)" strokeWidth={stroke.axis} />
          <line x1={sx(domain.x[0])} y1={sy(domain.y[0])} x2={sx(domain.x[0])} y2={sy(domain.y[1])} stroke="rgba(230,246,245,0.5)" strokeWidth={stroke.axis} />
          <path d={`M ${sx(domain.x[1]) - 12} ${sy(domain.y[0]) - 8} L ${sx(domain.x[1])} ${sy(domain.y[0])} L ${sx(domain.x[1]) - 12} ${sy(domain.y[0]) + 8}`} fill="none" stroke="rgba(230,246,245,0.5)" strokeWidth={stroke.axis} />
          <path d={`M ${sx(domain.x[0]) - 8} ${sy(domain.y[1]) + 12} L ${sx(domain.x[0])} ${sy(domain.y[1])} L ${sx(domain.x[0]) + 8} ${sy(domain.y[1]) + 12}`} fill="none" stroke="rgba(230,246,245,0.5)" strokeWidth={stroke.axis} />
          {axes.x && (
            <text x={(sx(domain.x[0]) + sx(domain.x[1])) / 2} y={sy(domain.y[0]) + 46} textAnchor="middle" fill={colours.text.muted} fontFamily={fonts.sans} fontWeight={600} fontSize={type.axis}>
              {axes.x}
            </text>
          )}
          {axes.y && (
            <text x={sx(domain.x[0]) + 18} y={sy(domain.y[1]) + 6} fill={colours.text.muted} fontFamily={fonts.sans} fontWeight={600} fontSize={type.axis}>
              {axes.y}
            </text>
          )}
        </g>
      )}

      {cells && (
        <g opacity={voronoi}>
          {cells.cells.map((poly, j) =>
            poly.length ? <polygon key={j} points={poly.map((p) => p.join(",")).join(" ")} fill={withAlpha(series[j % series.length].colour, 0.07)} /> : null
          )}
          {cells.edges.map(([a, b], i) => (
            <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="rgba(230,246,245,0.5)" strokeWidth={2.5} strokeDasharray="10 9" />
          ))}
        </g>
      )}

      {trails > 0 && centroidHistory && centroidHistory.length > 1 &&
        centroidHistory[0].map((_, j) => (
          <polyline
            key={`t${j}`}
            points={centroidHistory.map((step) => map(step[j]).join(",")).join(" ")}
            fill="none"
            stroke={withAlpha(series[j % series.length].colour, 0.7 * trails)}
            strokeWidth={3}
            strokeDasharray="2 8"
            strokeLinecap="round"
          />
        ))}

      {connectors > 0 && assignments && shownCentroids && (
        <g>
          {points.map((p, i) => {
            const a = assignments[i];
            if (!shownCentroids[a]) return null;
            const [x, y] = map(p);
            const [cx, cy] = shownCentroids[a];
            return (
              <line key={i} x1={x} y1={y} x2={x + (cx - x) * connectors} y2={y + (cy - y) * connectors}
                stroke={withAlpha(series[a % series.length].colour, 0.42)} strokeWidth={stroke.connector} strokeLinecap="round" />
            );
          })}
        </g>
      )}

      {points.map((p, i) => {
        const r = staggered(reveal, i, n, revealStagger);
        if (r <= 0) return null;
        const [x, y] = map(p);
        const cur = assignments ? assignments[i] : null;
        const prev = prevAssignments ? prevAssignments[i] : null;
        const t = assignments ? staggered(assignT, i, n, assignStagger) : 0;
        const target = cur === null ? null : series[cur % series.length];
        const from = prev === null ? null : series[prev % series.length];
        const fromColour = from ? from.colour : "#C9DCDB";
        const colour = target ? mixColour(fromColour, target.colour, t) : fromColour;
        const shape = glyph === "person" ? "person" : target && t >= 0.5 ? target.shape : from ? from.shape : "circle";
        const isHl = hl.has(i);
        const scale = (0.4 + 0.6 * r) * (isHl ? 1 + 0.5 * highlightT : 1);
        const opacity = r * (isHl ? 1 : 1 - 0.7 * dimOthers);
        const haloId = target && t > 0 ? `${idPrefix}-halo-${cur! % series.length}` : `${idPrefix}-halo-n`;
        return (
          <g key={i}>
            <Marker x={x} y={y} r={pointRadius} shape={shape} fill={colour} opacity={opacity} scale={scale}
              haloId={g > 0 ? haloId : undefined} haloScale={glow.pointHalo} haloOpacity={glow.pointHaloOpacity * (target ? 0.4 + 0.6 * t : 0.6)} />
            {isHl && highlightT > 0 && (
              <circle cx={x} cy={y} r={pointRadius * 2.6} fill="none" stroke={colours.accent.signal} strokeWidth={3.5} opacity={highlightT} />
            )}
          </g>
        );
      })}

      {shownCentroids?.map(([x, y], j) => (
        <CentroidMarker key={`c${j}`} x={x} y={y} colour={series[j % series.length].colour}
          haloId={g > 0 ? `${idPrefix}-halo-${j % series.length}` : undefined}
          ticks={centroidTicks} opacity={centroidReveal} variant={centroidVariant} size={Math.max(12, pointRadius * 2)} />
      ))}

      {calloutT > 0 && fontsReady &&
        callouts.map((c, i) => {
          const t = staggered(calloutT, i, callouts.length, 0.5);
          if (t <= 0) return null;
          const [ax, ay] = map(c.at);
          const fs = type.body - 4;
          const tw = measureText({ text: c.text, fontFamily: fonts.sans, fontSize: fs, fontWeight: "800" }).width;
          const bw = tw + 40;
          const bh = fs + 28;
          const lx = ax + (c.dx ?? 0);
          const ly = ay + (c.dy ?? -70);
          const colour = series[c.series % series.length].colour;
          return (
            <g key={i} opacity={t} transform={`translate(0 ${(1 - t) * 10})`}>
              <line x1={ax} y1={ay} x2={lx} y2={ly} stroke={withAlpha(colour, 0.7)} strokeWidth={2.5} />
              <rect x={lx - bw / 2} y={ly - bh / 2} width={bw} height={bh} rx={bh / 2} fill="rgba(6,26,28,0.92)" stroke={colour} strokeWidth={3} />
              <text x={lx} y={ly + fs * 0.35} textAnchor="middle" fill={colour} fontFamily={fonts.sans} fontWeight={800} fontSize={fs}>
                {c.text}
              </text>
            </g>
          );
        })}
    </svg>
  );
};
