import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { shapePath } from "../markers/Marker";
import { clamp01, lerp, makeScale } from "./scale";

type Vec = readonly number[];
const fs = type.minimum;
const OPEN = series[0]; // aqua circle
const CLOSED = series[2]; // dusk square
const WRONG = series[1].colour;
const SIGNAL = colours.accent.signal;

/** Keep the part of a polygon where a·x + c·y + d > 0 (Sutherland–Hodgman, one edge). */
export function clipHalf(poly: number[][], [a, c, d]: Vec): number[][] {
  const f = (p: number[]) => a * p[0] + c * p[1] + d;
  const out: number[][] = [];
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length];
    const fp = f(p), fq = f(q);
    if (fp > 0) out.push(p);
    if ((fp > 0) !== (fq > 0)) {
      const t = fp / (fp - fq);
      out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
    }
  }
  return out;
}
const neg = (l: Vec) => [-l[0], -l[1], -l[2]];
/** Line through the domain rectangle, as two end points (or null if it misses). */
export function segment(l: Vec, dom: { x: Vec; y: Vec }): number[][] | null {
  const rect = [[dom.x[0], dom.y[0]], [dom.x[1], dom.y[0]], [dom.x[1], dom.y[1]], [dom.x[0], dom.y[1]]];
  const pts: number[][] = [];
  const f = (p: number[]) => l[0] * p[0] + l[1] * p[1] + l[2];
  for (let i = 0; i < 4; i++) {
    const p = rect[i], q = rect[(i + 1) % 4];
    const fp = f(p), fq = f(q);
    if ((fp > 0) !== (fq > 0)) {
      const t = fp / (fp - fq);
      pts.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
    }
  }
  return pts.length >= 2 ? [pts[0], pts[1]] : null;
}
/** Interpolate between two lines (normalised so the blend doesn't flip). */
function blendLine(a: Vec, b: Vec, t: number): number[] {
  const n = (l: Vec) => Math.hypot(l[0] * 6, l[1] * 15) || 1; // rough unit scaling for °C and %
  const A = a.map((v) => v / n(a)), B = b.map((v) => v / n(b));
  return A.map((v, i) => lerp(v, B[i], t));
}

/**
 * Greenhouse hours on temperature × humidity, open (aqua circle) or closed (dusk square).
 * `line` (a·temp + c·hum + d, open where > 0) or, with `snapshots`, the line at snapshot `step`
 * (fractional steps blend). `lineT` draws it, `shadeT` shades the open side, `wrongT` rings the
 * hours the current line gets wrong. `extraLines` + `extraT` draw more lines; `band` (two lines)
 * with `bandT` shades where the first is on and the second is off.
 */
export const NeuronPlot: React.FC<{
  width: number;
  height: number;
  points: readonly Vec[];
  domain: { x: Vec; y: Vec };
  labels: { x: string; y: string; open: string; closed: string; lineLabel?: string };
  xTicks?: readonly number[];
  yTicks?: readonly number[];
  line?: Vec | null;
  snapshots?: readonly Vec[];
  step?: number;
  extraLines?: readonly Vec[];
  band?: readonly Vec[] | null;
  reveal?: number;
  lineT?: number;
  shadeT?: number;
  wrongT?: number;
  extraT?: number;
  bandT?: number;
  lang?: string;
}> = ({ width, height, points, domain, labels, xTicks = [], yTicks = [], line = null, snapshots, step = 0, extraLines = [], band = null, reveal = 1, lineT = 0, shadeT = 0, wrongT = 0, extraT = 0, bandT = 0, lang = "en" }) => {
  const s = makeScale(width, height, { top: 150, right: 40, bottom: 104, left: 100 }, domain);
  let cur: number[] | null = line ? [...line] : null;
  if (snapshots && snapshots.length) {
    const k = Math.max(0, Math.min(snapshots.length - 1, step));
    const k0 = Math.floor(k), k1 = Math.min(snapshots.length - 1, k0 + 1);
    cur = blendLine(snapshots[k0], snapshots[k1], k - k0);
  }
  const rect = [[domain.x[0], domain.y[0]], [domain.x[1], domain.y[0]], [domain.x[1], domain.y[1]], [domain.x[0], domain.y[1]]];
  const poly = (p: number[][]) => p.map((q, i) => `${i ? "L" : "M"} ${s.x(q[0])} ${s.y(q[1])}`).join(" ") + " Z";
  const drawLine = (l: Vec, c: string, t: number, key: string, dash?: string) => {
    const seg = segment(l, domain);
    if (!seg || t <= 0) return null;
    const [p, q] = seg;
    const e = [lerp(p[0], q[0], clamp01(t)), lerp(p[1], q[1], clamp01(t))];
    return <line key={key} x1={s.x(p[0])} y1={s.y(p[1])} x2={s.x(e[0])} y2={s.y(e[1])} stroke={c} strokeWidth={5} strokeLinecap="round" strokeDasharray={dash} />;
  };
  const wrong = (p: Vec) => (cur ? (cur[0] * p[0] + cur[1] * p[1] + cur[2] > 0 ? 1 : 0) !== p[2] : false);
  const legendY = 104;
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      <defs><clipPath id="nr-clip"><rect x={s.rect.x} y={s.rect.y} width={s.rect.w} height={s.rect.h} /></clipPath></defs>
      <g opacity={clamp01(reveal * 3)} fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>
        <line x1={s.rect.x} x2={s.rect.x + s.rect.w} y1={s.rect.y + s.rect.h} y2={s.rect.y + s.rect.h} stroke={colours.text.muted} strokeWidth={2} />
        <line x1={s.rect.x} x2={s.rect.x} y1={s.rect.y} y2={s.rect.y + s.rect.h} stroke={colours.text.muted} strokeWidth={2} />
        {xTicks.map((v) => <text key={`x${v}`} x={s.x(v)} y={s.rect.y + s.rect.h + 34} textAnchor="middle">{formatNumber(v, "int", lang)}</text>)}
        {yTicks.map((v) => <text key={`y${v}`} x={s.rect.x - 12} y={s.y(v) + 9} textAnchor="end">{formatNumber(v, "int", lang)}</text>)}
        <text x={s.rect.x + s.rect.w / 2} y={s.rect.y + s.rect.h + 76} textAnchor="middle" fill={colours.text.warm}>{labels.x}</text>
        <text x={s.rect.x - 84} y={s.rect.y - 16} fill={colours.text.warm}>{labels.y}</text>
        <g transform={`translate(${s.rect.x + s.rect.w - 420}, ${legendY})`}>
          <path d={shapePath(OPEN.shape, 11)} transform="translate(12, -8)" fill={OPEN.colour} />
          <text x={32} y={0} fill={colours.text.primary}>{labels.open}</text>
          <path d={shapePath(CLOSED.shape, 11)} transform="translate(222, -8)" fill={CLOSED.colour} />
          <text x={242} y={0} fill={colours.text.primary}>{labels.closed}</text>
        </g>
      </g>
      <g clipPath="url(#nr-clip)">
        {cur && shadeT > 0 && (
          <>
            <path d={poly(clipHalf(rect, cur))} fill={withAlpha(OPEN.colour, 0.12)} opacity={clamp01(shadeT)} />
            <path d={poly(clipHalf(rect, neg(cur)))} fill={withAlpha(CLOSED.colour, 0.08)} opacity={clamp01(shadeT)} />
          </>
        )}
        {band && band.length === 2 && bandT > 0 && (
          <path d={poly(clipHalf(clipHalf(rect, band[0]), neg(band[1])))} fill={withAlpha(OPEN.colour, 0.16)} opacity={clamp01(bandT)} />
        )}
        {points.map((p, i) => {
          const t = clamp01(reveal * 1.5 - (i / points.length) * 0.5);
          if (t <= 0) return null;
          const c = p[2] ? OPEN : CLOSED;
          return <path key={i} d={shapePath(c.shape, 10 * t)} transform={`translate(${s.x(p[0])}, ${s.y(p[1])})`} fill={c.colour} opacity={0.9} />;
        })}
        {wrongT > 0 && points.map((p, i) => (wrong(p) ? (
          <circle key={`w${i}`} cx={s.x(p[0])} cy={s.y(p[1])} r={19} fill="none" stroke={WRONG} strokeWidth={3.5} opacity={clamp01(wrongT)} />
        ) : null))}
        {cur && drawLine(cur, SIGNAL, lineT, "cur")}
        {extraLines.map((l, i) => drawLine(l, SIGNAL, clamp01(extraT * extraLines.length - i), `e${i}`))}
      </g>
    </svg>
  );
};

/**
 * The inside of one neuron: two inputs × weights, plus a bias, summed, then a step activation.
 * Reveal in order with `inputsT`, `weightsT`, `biasT`, `sumT`, `actT`, `outT`.
 */
export const NeuronDiagram: React.FC<{
  width: number;
  height: number;
  inputs: readonly { label: string; value: number; unit: string }[];
  weights: readonly number[];
  bias: number;
  sum: number;
  labels: { weight: string; bias: string; sum: string; activation: string; output: string; open: string; closed: string };
  inputsT?: number;
  weightsT?: number;
  biasT?: number;
  sumT?: number;
  actT?: number;
  outT?: number;
  lang?: string;
}> = ({ width, height, inputs, weights, bias, sum, labels, inputsT = 0, weightsT = 0, biasT = 0, sumT = 0, actT = 0, outT = 0, lang = "en" }) => {
  const cx = 520, cy = 380, r = 72;
  const inX = 120;
  const inY = [250, 510];
  const fmt = (v: number, f = "fixed1") => formatNumber(v, f as any, lang);
  const actX = 740, outX = 860;
  const isOpen = sum > 0;
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      <g fontFamily={fonts.mono} fontSize={fs}>
        {inputs.map((inp, i) => (
          <g key={i} opacity={clamp01(inputsT * 2 - i * 0.5)}>
            <rect x={inX - 100} y={inY[i] - 50} width={200} height={100} rx={18} fill={withAlpha(series[3].colour, 0.12)} stroke={series[3].colour} strokeWidth={3} />
            <text x={inX} y={inY[i] - 12} textAnchor="middle" fill={colours.text.muted}>{inp.label}</text>
            <text x={inX} y={inY[i] + 28} textAnchor="middle" fill={colours.text.warm} fontWeight={700} fontSize={fs + 8}>{`${formatNumber(inp.value, "int", lang)}${inp.unit}`}</text>
            <line x1={inX + 100} y1={inY[i]} x2={lerp(inX + 100, cx - r, clamp01(weightsT * 2 - i * 0.5))} y2={lerp(inY[i], cy, clamp01(weightsT * 2 - i * 0.5))} stroke={withAlpha(series[0].colour, 0.8)} strokeWidth={4} />
            <g opacity={clamp01(weightsT * 2 - i * 0.5 - 0.5)}>
              <rect x={(inX + 100 + cx - r) / 2 - 78} y={(inY[i] + cy) / 2 - 26 + (i ? 24 : -24)} width={156} height={44} rx={10} fill={colours.bg.base} stroke={series[0].colour} strokeWidth={2} />
              <text x={(inX + 100 + cx - r) / 2} y={(inY[i] + cy) / 2 + 6 + (i ? 24 : -24)} textAnchor="middle" fill={series[0].colour} fontWeight={700}>{`× ${fmt(weights[i], weights[i] % 1 ? "fixed2" : "int")}`}</text>
            </g>
          </g>
        ))}
        <g opacity={clamp01(biasT * 2)}>
          <line x1={cx} y1={cy - r - 70} x2={cx} y2={cy - r} stroke={withAlpha(series[4].colour, 0.8)} strokeWidth={4} />
          <text x={cx} y={cy - r - 84} textAnchor="middle" fill={series[4].colour} fontWeight={700}>{`${labels.bias} ${fmt(bias)}`}</text>
        </g>
        <g opacity={clamp01(Math.max(weightsT, biasT) * 2)}>
          <circle cx={cx} cy={cy} r={r} fill={withAlpha(series[0].colour, 0.1)} stroke={series[0].colour} strokeWidth={4} />
          <text x={cx} y={cy + 16} textAnchor="middle" fill={colours.text.warm} fontSize={48} fontFamily={fonts.sans} fontWeight={700}>Σ</text>
        </g>
        <g opacity={clamp01(sumT * 2)}>
          <text x={cx} y={cy + r + 46} textAnchor="middle" fill={colours.text.muted}>{labels.sum}</text>
          <text x={cx} y={cy + r + 88} textAnchor="middle" fill={colours.text.warm} fontWeight={700} fontSize={fs + 8}>{fmt(sum)}</text>
        </g>
        <g opacity={clamp01(actT * 2)}>
          <line x1={cx + r} y1={cy} x2={actX - 56} y2={cy} stroke={withAlpha(series[0].colour, 0.8)} strokeWidth={4} />
          <rect x={actX - 56} y={cy - 56} width={112} height={112} rx={16} fill={withAlpha(SIGNAL, 0.1)} stroke={SIGNAL} strokeWidth={3} />
          <path d={`M ${actX - 36} ${cy + 26} L ${actX} ${cy + 26} L ${actX} ${cy - 26} L ${actX + 36} ${cy - 26}`} fill="none" stroke={SIGNAL} strokeWidth={5} />
          <text x={actX} y={cy + 96} textAnchor="middle" fill={SIGNAL}>{labels.activation}</text>
        </g>
        <g opacity={clamp01(outT * 2)}>
          <line x1={actX + 56} y1={cy} x2={outX - 20} y2={cy} stroke={withAlpha(SIGNAL, 0.8)} strokeWidth={4} />
          <path d={`M ${outX - 20} ${cy} l -14 -9 l 0 18 Z`} fill={SIGNAL} />
          <text x={outX + 10} y={cy - 40} textAnchor="middle" fill={colours.text.muted}>{labels.output}</text>
          <text x={outX + 10} y={cy + 14} textAnchor="middle" fill={isOpen ? OPEN.colour : CLOSED.colour} fontWeight={700} fontSize={fs + 8}>{isOpen ? "1" : "0"}</text>
          <text x={outX + 10} y={cy + 52} textAnchor="middle" fill={isOpen ? OPEN.colour : CLOSED.colour} fontWeight={700}>{isOpen ? labels.open : labels.closed}</text>
        </g>
      </g>
    </svg>
  );
};

/**
 * Activation functions, one panel each (step, sigmoid, relu), side by side. `reveal` draws them in
 * turn. With one kind, `notes` labels the two sides (e.g. "closed" / "open").
 */
export const ActivationPlot: React.FC<{
  width: number;
  height: number;
  kinds: readonly ("step" | "sigmoid" | "relu")[];
  names: Record<string, string>;
  notes?: { below: string; above: string } | null;
  axisLabel?: string;
  reveal?: number;
  notesT?: number;
}> = ({ width, height, kinds, names, notes = null, axisLabel, reveal = 0, notesT = 0 }) => {
  const n = kinds.length;
  const gap = 36, top = n === 1 ? 160 : 150, bottom = n === 1 ? 140 : 150;
  const w = (width - 80 - gap * (n - 1)) / n;
  const h = Math.min(height - top - bottom, n === 1 ? 400 : w * 1.45);
  const cols = [series[4].colour, series[0].colour, series[3].colour];
  const f = (k: string, x: number) => (k === "step" ? (x > 0 ? 1 : 0) : k === "sigmoid" ? 1 / (1 + Math.exp(-x)) : Math.max(0, x) / 4);
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      {kinds.map((k, i) => {
        const x0 = 40 + i * (w + gap), y0 = top;
        const t = clamp01(reveal * n - i);
        const X = (v: number) => x0 + ((v + 4) / 8) * w;
        const Y = (v: number) => y0 + h - v * h * 0.85;
        const N = 120;
        const pts: string[] = [];
        for (let j = 0; j <= Math.round(N * t); j++) {
          const v = -4 + (8 * j) / N;
          pts.push(`${j ? "L" : "M"} ${X(v)} ${Y(f(k, v))}`);
        }
        return (
          <g key={k} opacity={clamp01(t * 4)}>
            <rect x={x0} y={y0 - 20} width={w} height={h + 40} rx={16} fill={withAlpha(cols[i % 3], 0.05)} stroke={withAlpha(cols[i % 3], 0.35)} strokeWidth={2} />
            <line x1={X(-4)} x2={X(4)} y1={Y(0)} y2={Y(0)} stroke={colours.text.muted} strokeWidth={2} />
            <line x1={X(0)} x2={X(0)} y1={y0} y2={y0 + h} stroke={colours.text.muted} strokeWidth={2} strokeDasharray="5 6" />
            <path d={pts.join(" ")} fill="none" stroke={cols[i % 3]} strokeWidth={6} strokeLinejoin="round" />
            <text x={x0 + w / 2} y={y0 + h + 70} textAnchor="middle" fontFamily={fonts.sans} fontWeight={700} fontSize={n === 1 ? 36 : 30} fill={cols[i % 3]}>{names[k]}</text>
            {n === 1 && axisLabel && <text x={X(4) - 8} y={Y(0) + 40} textAnchor="end" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{axisLabel}</text>}
          </g>
        );
      })}
      {notes && n === 1 && (
        <g opacity={clamp01(notesT)} fontFamily={fonts.mono} fontWeight={700} fontSize={fs + 4}>
          <text x={40 + w * 0.25} y={top + h - 40} textAnchor="middle" fill={CLOSED.colour}>{notes.below}</text>
          <text x={40 + w * 0.75} y={top + h * 0.15 - 30} textAnchor="middle" fill={OPEN.colour}>{notes.above}</text>
        </g>
      )}
    </svg>
  );
};
