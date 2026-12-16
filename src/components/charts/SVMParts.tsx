import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { shapePath } from "../markers/Marker";
import { clipHalf, segment } from "./NeuronParts";
import { clamp01, lerp, makeScale } from "./scale";

type Vec = readonly number[];
const fs = type.minimum;
const HEALTHY = series[0]; // aqua circle
const FAILING = series[1]; // coral triangle
const SIGNAL = colours.accent.signal;
const STREET = series[3].colour; // peach

/**
 * A linear support vector machine on two features. `f` = [a, c, d] is the decision function in the
 * chart's units (failing where a·x + c·y + d > 0); the street's edges are f = ±1.
 * `f2` + `blendT` move to another fit. `candidates` (+ `candT`, `candOutT`) are other separating lines.
 * `streetT` grows the street from the line to its full width; `svT` rings the support vectors;
 * `moves` (two of them, `moveAT`, `moveBT`) slide points to new places; `insideT` rings every point
 * inside the street or on the wrong side.
 */
export const SVMView: React.FC<{
  width: number;
  height: number;
  points: readonly Vec[];
  domain: { x: Vec; y: Vec };
  labels: { x: string; y: string; healthy: string; failing: string };
  xTicks?: readonly number[];
  yTicks?: readonly number[];
  f?: Vec | null;
  f2?: Vec | null;
  blendT?: number;
  candidates?: readonly Vec[];
  candT?: number;
  candOutT?: number;
  sv?: readonly number[];
  moves?: readonly { i: number; to: Vec }[];
  reveal?: number;
  lineT?: number;
  streetT?: number;
  svT?: number;
  moveAT?: number;
  moveBT?: number;
  insideT?: number;
  lang?: string;
}> = ({ width, height, points, domain, labels, xTicks = [], yTicks = [], f = null, f2 = null, blendT = 0, candidates = [], candT = 0, candOutT = 0, sv = [], moves = [], reveal = 1, lineT = 0, streetT = 0, svT = 0, moveAT = 0, moveBT = 0, insideT = 0, lang = "en" }) => {
  const s = makeScale(width, height, { top: 150, right: 40, bottom: 104, left: 100 }, domain);
  const cur = f ? (f2 ? f.map((v, i) => lerp(v, f2[i], clamp01(blendT))) : [...f]) : null;
  const rect = [[domain.x[0], domain.y[0]], [domain.x[1], domain.y[0]], [domain.x[1], domain.y[1]], [domain.x[0], domain.y[1]]];
  const poly = (p: number[][]) => (p.length ? p.map((q, i) => `${i ? "L" : "M"} ${s.x(q[0])} ${s.y(q[1])}`).join(" ") + " Z" : "");
  const shifted = (l: Vec, k: number) => [l[0], l[1], l[2] - k]; // the line f = k
  const drawLine = (l: Vec, c: string, t: number, key: string, w = 5, dash?: string, o = 1) => {
    const seg = segment(l, domain);
    if (!seg || t <= 0) return null;
    const [p, q] = seg;
    const e = [lerp(p[0], q[0], clamp01(t)), lerp(p[1], q[1], clamp01(t))];
    return <line key={key} x1={s.x(p[0])} y1={s.y(p[1])} x2={s.x(e[0])} y2={s.y(e[1])} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} opacity={o} />;
  };
  const pos = (i: number): number[] => {
    const p = [points[i][0], points[i][1]];
    moves.forEach((m, k) => {
      if (m.i === i) {
        const t = clamp01(k === 0 ? moveAT : moveBT);
        p[0] = lerp(p[0], m.to[0], t);
        p[1] = lerp(p[1], m.to[1], t);
      }
    });
    return p;
  };
  const sw = clamp01(streetT);
  const fval = (p: number[]) => (cur ? cur[0] * p[0] + cur[1] * p[1] + cur[2] : 0);
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      <defs><clipPath id="svm-clip"><rect x={s.rect.x} y={s.rect.y} width={s.rect.w} height={s.rect.h} /></clipPath></defs>
      <g opacity={clamp01(reveal * 3)} fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>
        <line x1={s.rect.x} x2={s.rect.x + s.rect.w} y1={s.rect.y + s.rect.h} y2={s.rect.y + s.rect.h} stroke={colours.text.muted} strokeWidth={2} />
        <line x1={s.rect.x} x2={s.rect.x} y1={s.rect.y} y2={s.rect.y + s.rect.h} stroke={colours.text.muted} strokeWidth={2} />
        {xTicks.map((v) => <text key={`x${v}`} x={s.x(v)} y={s.rect.y + s.rect.h + 34} textAnchor="middle">{formatNumber(v, "int", lang)}</text>)}
        {yTicks.map((v) => <text key={`y${v}`} x={s.rect.x - 12} y={s.y(v) + 9} textAnchor="end">{formatNumber(v, "int", lang)}</text>)}
        <text x={s.rect.x + s.rect.w / 2} y={s.rect.y + s.rect.h + 76} textAnchor="middle" fill={colours.text.warm}>{labels.x}</text>
        <text x={s.rect.x - 84} y={s.rect.y - 16} fill={colours.text.warm}>{labels.y}</text>
        <g transform={`translate(${s.rect.x + s.rect.w - 360}, 104)`}>
          <path d={shapePath(HEALTHY.shape, 11)} transform="translate(12, -8)" fill={HEALTHY.colour} />
          <text x={32} y={0} fill={colours.text.primary}>{labels.healthy}</text>
          <path d={shapePath(FAILING.shape, 11)} transform="translate(192, -8)" fill={FAILING.colour} />
          <text x={212} y={0} fill={colours.text.primary}>{labels.failing}</text>
        </g>
      </g>
      <g clipPath="url(#svm-clip)">
        {cur && sw > 0 && (
          <path d={poly(clipHalf(clipHalf(rect, shifted(cur, -sw)), [-cur[0], -cur[1], -(cur[2] - sw)]))} fill={withAlpha(STREET, 0.14)} />
        )}
        {candidates.map((l, i) => drawLine(l, colours.text.primary, 1, `c${i}`, 3.5, undefined, clamp01(candT - i) * (1 - clamp01(candOutT)) * 0.8))}
        {points.map((_, i) => {
          const t = clamp01(reveal * 1.5 - (i / points.length) * 0.5);
          if (t <= 0) return null;
          const c = points[i][2] ? FAILING : HEALTHY;
          const p = pos(i);
          return <path key={i} d={shapePath(c.shape, 10 * t)} transform={`translate(${s.x(p[0])}, ${s.y(p[1])})`} fill={c.colour} opacity={0.92} />;
        })}
        {cur && sw > 0 && drawLine(shifted(cur, sw), STREET, 1, "e1", 3, "10 8")}
        {cur && sw > 0 && drawLine(shifted(cur, -sw), STREET, 1, "e2", 3, "10 8")}
        {cur && drawLine(cur, SIGNAL, lineT, "cur")}
        {svT > 0 && sv.map((i) => {
          const p = pos(i);
          return <circle key={`sv${i}`} cx={s.x(p[0])} cy={s.y(p[1])} r={20} fill="none" stroke={colours.text.warm} strokeWidth={3.5} opacity={clamp01(svT)} />;
        })}
        {insideT > 0 && cur && points.map((pt, i) => {
          const y = pt[2] ? 1 : -1;
          const p = pos(i);
          return y * fval(p) < 1 ? <circle key={`in${i}`} cx={s.x(p[0])} cy={s.y(p[1])} r={18} fill="none" stroke={colours.text.warm} strokeWidth={3} opacity={clamp01(insideT)} /> : null;
        })}
      </g>
    </svg>
  );
};

/**
 * The kernel idea, drawn: points in standardised units (u, v) on a flat chart; `liftT` tilts the
 * view and raises each point to height u² + v²; `planeT` shows the flat cut [a, b, c, d]
 * (a·u + b·v + c·z + d = 0) that separates them up there; `circleT` shows the circle it makes back
 * on the flat chart (bring `liftT` back to 0 first).
 */
export const SVMLift: React.FC<{
  width: number;
  height: number;
  points: readonly Vec[];
  plane: Vec;
  circle: { cx: number; cy: number; r: number };
  labels: { x: string; y: string; healthy: string; failing: string; height: string };
  reveal?: number;
  liftT?: number;
  planeT?: number;
  circleT?: number;
}> = ({ width, height, points, plane, circle, labels, reveal = 1, liftT = 0, planeT = 0, circleT = 0 }) => {
  const t = clamp01(liftT);
  const L = 2.7;
  const S = 98;
  const H = 40;
  const cx = width / 2;
  const cy0 = 150 + L * S + 6;
  const P = (u: number, v: number, z: number) => [cx + u * S, cy0 + t * 150 - v * S * (1 - 0.62 * t) - z * H * t];
  const path = (pts: number[][]) => pts.map((q, i) => `${i ? "L" : "M"} ${q[0]} ${q[1]}`).join(" ") + " Z";
  const floor = [P(-L, -L, 0), P(L, -L, 0), P(L, L, 0), P(-L, L, 0)];
  const zp = (u: number, v: number) => -(plane[0] * u + plane[1] * v + plane[3]) / plane[2];
  const planeQuad = [P(-L, -L, zp(-L, -L)), P(L, -L, zp(L, -L)), P(L, L, zp(L, L)), P(-L, L, zp(-L, L))];
  const circ = Array.from({ length: 73 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2;
    return P(circle.cx + circle.r * Math.cos(a), circle.cy + circle.r * Math.sin(a), 0);
  });
  const below = points.map((p, i) => i).filter((i) => !points[i][2]);
  const above = points.map((p, i) => i).filter((i) => points[i][2]);
  const order = (ids: number[]) => [...ids].sort((i, j) => points[j][1] - points[i][1]); // far (large v) first
  const dot = (i: number) => {
    const p = points[i];
    const z = p[0] * p[0] + p[1] * p[1];
    const q = P(p[0], p[1], z);
    const base = P(p[0], p[1], 0);
    const c = p[2] ? FAILING : HEALTHY;
    const rv = clamp01(reveal * 1.5 - (i / points.length) * 0.5);
    return (
      <g key={i} opacity={rv}>
        {t > 0.02 && <line x1={base[0]} y1={base[1]} x2={q[0]} y2={q[1]} stroke={withAlpha(c.colour, 0.3)} strokeWidth={1.5} />}
        <path d={shapePath(c.shape, 10)} transform={`translate(${q[0]}, ${q[1]})`} fill={c.colour} opacity={0.95} />
      </g>
    );
  };
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      <g fontFamily={fonts.mono} fontSize={fs}>
        <path d={path(floor)} fill={withAlpha(colours.text.primary, 0.03)} stroke={withAlpha(colours.text.primary, 0.35)} strokeWidth={2} opacity={clamp01(reveal * 3)} />
        <text x={floor[1][0]} y={floor[1][1] + 34} textAnchor="end" fill={colours.text.warm} opacity={clamp01(reveal * 3) * (1 - t)}>{labels.x}</text>
        <text x={floor[3][0]} y={floor[3][1] - 14} fill={colours.text.warm} opacity={clamp01(reveal * 3) * (1 - t)}>{labels.y}</text>
        <g transform={`translate(${width - 380}, 104)`} opacity={clamp01(reveal * 3)}>
          <path d={shapePath(HEALTHY.shape, 11)} transform="translate(12, -8)" fill={HEALTHY.colour} />
          <text x={32} y={0} fill={colours.text.primary}>{labels.healthy}</text>
          <path d={shapePath(FAILING.shape, 11)} transform="translate(192, -8)" fill={FAILING.colour} />
          <text x={212} y={0} fill={colours.text.primary}>{labels.failing}</text>
        </g>
        {circleT > 0 && <path d={path(circ)} fill={withAlpha(HEALTHY.colour, 0.12)} stroke={SIGNAL} strokeWidth={5} opacity={clamp01(circleT)} />}
        {order(below).map(dot)}
        {planeT > 0 && <path d={path(planeQuad)} fill={withAlpha(SIGNAL, 0.16)} stroke={SIGNAL} strokeWidth={3} opacity={clamp01(planeT) * t} />}
        {order(above).map(dot)}
        <text x={40} y={150} fill={colours.text.muted} opacity={t}>{labels.height}</text>
      </g>
    </svg>
  );
};
