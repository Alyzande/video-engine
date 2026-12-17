import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01, lerp } from "./scale";

const fs = type.minimum;
const AQUA = series[0].colour;
const CORAL = series[1].colour;
const DUSK = series[2].colour;
const PEACH = series[3].colour;
const LIME = series[4].colour;

const pdfFn = (x: number, m: number, s: number) => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI));
const pct1 = (v: number, lang: string) => formatNumber(v, "percent1", lang);

type Hist = { edges: readonly number[]; counts: readonly number[]; binWidth?: number };

/** Plot frame shared by the bell charts. */
const frame = (width: number, domain: readonly [number, number], yMax: number) => {
  const px0 = 60, px1 = width - 40, py0 = 70, py1 = 540;
  return {
    px0, px1, py0, py1,
    sx: (v: number) => px0 + ((v - domain[0]) / (domain[1] - domain[0])) * (px1 - px0),
    sy: (v: number) => py1 - (v / yMax) * (py1 - py0),
  };
};

const curvePath = (sx: (v: number) => number, sy: (v: number) => number, lo: number, hi: number, f: (x: number) => number, from?: number, to?: number) => {
  const a = from ?? lo, b = to ?? hi;
  const pts: string[] = [];
  for (let k = 0; k <= 160; k++) {
    const x = a + ((b - a) * k) / 160;
    pts.push(`${sx(x).toFixed(1)},${sy(f(x)).toFixed(1)}`);
  }
  return pts;
};

/**
 * Loaf weights as a histogram that fills as loaves arrive (`reveal`), with the normal curve of the
 * data's mean and standard deviation (`curveT`). `sdMul` widens or narrows the curve; `histO` fades
 * the bars; `meanT`/`sdT` label the two numbers; `bandT` (0–3) shades ±1, ±2, ±3 SD and `shareT` shows the share in each;
 * `limitT` shades the tail under the limit; `shiftT` slides the curve to `newMean`.
 */
export const BellHist: React.FC<{
  width: number;
  weights: readonly number[];
  hist: Hist;
  mean: number;
  sd: number;
  domain?: [number, number];
  yMax?: number;
  within?: readonly number[];
  limit?: number;
  newMean?: number;
  shareUnder?: number;
  newShareUnder?: number;
  labels: { x: string; mean: string; sd: string; within: string; under: string; unit: string };
  reveal?: number;
  curveT?: number;
  sdMul?: number;
  histO?: number;
  meanT?: number;
  sdT?: number;
  bandT?: number;
  limitT?: number;
  shiftT?: number;
  shareT?: number;
  lang?: string;
}> = ({ width, weights, hist, mean, sd, domain = [760, 840], yMax = 140, within = [], limit = 0, newMean = 0, shareUnder = 0,
  newShareUnder = 0, labels, reveal = 1, curveT = 0, sdMul = 1, histO = 1, meanT = 0, sdT = 0, bandT = 0, limitT = 0, shiftT = 0, shareT = 0, lang = "en" }) => {
  const { px0, px1, py0, py1, sx, sy } = frame(width, domain, yMax);
  const bw = hist.binWidth ?? hist.edges[1] - hist.edges[0];
  const shown = Math.round(clamp01(reveal) * weights.length);
  const counts = new Array(hist.counts.length).fill(0);
  for (let i = 0; i < shown; i++) {
    const k = Math.floor((weights[i] - hist.edges[0]) / bw);
    if (k >= 0 && k < counts.length) counts[k]++;
  }
  const st = clamp01(shiftT);
  const m = lerp(mean, newMean || mean, st);
  const s = sd * sdMul;
  const scale = weights.length * bw;
  const f = (x: number) => scale * pdfFn(x, m, s);
  const ct = clamp01(curveT);
  const curve = curvePath(sx, sy, domain[0], domain[1], f);
  const ticks: number[] = [];
  for (let v = Math.ceil(domain[0] / 10) * 10; v <= domain[1]; v += 10) ticks.push(v);
  const bands = [3, 2, 1];
  const bandCol = [withAlpha(AQUA, 0.12), withAlpha(AQUA, 0.2), withAlpha(AQUA, 0.3)];
  const lt = clamp01(limitT);
  const g = (v: number) => `${formatNumber(v, "fixed1", lang)} ${labels.unit}`;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {/* SD bands under the curve */}
      {bands.map((j, i) => {
        const t = clamp01(bandT - (j - 1));
        if (t <= 0) return null;
        const pts = curvePath(sx, sy, domain[0], domain[1], f, m - j * s, m + j * s);
        return <polygon key={j} points={`${sx(m - j * s)},${py1} ${pts.join(" ")} ${sx(m + j * s)},${py1}`} fill={bandCol[i]} opacity={t} />;
      })}
      {/* histogram */}
      <g opacity={clamp01(histO)}>
        {counts.map((c, k) => (
          <rect key={k} x={sx(hist.edges[k]) + 1} y={sy(c)} width={Math.max(0, sx(hist.edges[k] + bw) - sx(hist.edges[k]) - 2)} height={py1 - sy(c)} fill={withAlpha(DUSK, 0.7)} />
        ))}
      </g>
      {/* tail under the limit */}
      {lt > 0 && (
        <g opacity={lt}>
          <polygon points={`${sx(domain[0])},${py1} ${curvePath(sx, sy, domain[0], domain[1], f, domain[0], limit).join(" ")} ${sx(limit)},${py1}`} fill={withAlpha(CORAL, 0.55)} />
          <line x1={sx(limit)} x2={sx(limit)} y1={py0 + 40} y2={py1} stroke={CORAL} strokeWidth={3} />
          <text x={sx(limit) - 12} y={py0 + 60} textAnchor="end" fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={CORAL}>{labels.under}</text>
          <text x={sx(limit) - 12} y={py0 + 100} textAnchor="end" fontFamily={fonts.mono} fontWeight={700} fontSize={fs + 8} fill={CORAL}>
            {pct1(st < 0.5 ? shareUnder : newShareUnder, lang)}
          </text>
        </g>
      )}
      {/* curve */}
      {ct > 0 && <polyline points={curve.slice(0, Math.max(2, Math.round(curve.length * ct))).join(" ")} fill="none" stroke={PEACH} strokeWidth={5} strokeLinejoin="round" />}
      {/* mean */}
      <g opacity={clamp01(meanT)}>
        <line x1={sx(m)} x2={sx(m)} y1={py0 - 30} y2={py1} stroke={LIME} strokeWidth={3} strokeDasharray="10 8" />
        <text x={sx(m) + 14} y={py0 - 32} textAnchor="start" fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={LIME}>{`${labels.mean} ${g(m)}`}</text>
      </g>
      <g opacity={clamp01(sdT)}>
        <line x1={sx(m)} x2={sx(m + s)} y1={sy(f(m + s))} y2={sy(f(m + s))} stroke={AQUA} strokeWidth={4} />
        <path d={`M ${sx(m + s) - 12} ${sy(f(m + s)) - 9} L ${sx(m + s)} ${sy(f(m + s))} L ${sx(m + s) - 12} ${sy(f(m + s)) + 9}`} fill="none" stroke={AQUA} strokeWidth={4} />
        <text x={sx(m + s) + 18} y={sy(f(m + s)) + 9} fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={AQUA}>{`${labels.sd} ${g(s)}`}</text>
      </g>
      {/* band shares */}
      {within.map((w, i) => (
        <text key={i} x={px0 + 10} y={py0 + 10 + i * 40} fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={AQUA} opacity={clamp01(shareT * 3 - i)}>
          {`±${i + 1} ${labels.within}  ${pct1(w, lang)}`}
        </text>
      ))}
      <line x1={px0} x2={px1} y1={py1} y2={py1} stroke={colours.text.muted} strokeWidth={2} />
      {ticks.map((v) => (
        <text key={v} x={sx(v)} y={py1 + 36} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{formatNumber(v, "int", lang)}</text>
      ))}
      <text x={(px0 + px1) / 2} y={py1 + 80} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{labels.x}</text>
    </svg>
  );
};

/**
 * Loaves as random walks: each row is one nudge, each line one loaf's running weight from the
 * target. `reveal` draws the nudges row by row; the end points stack into a dot plot at the bottom.
 */
export const NudgeWalks: React.FC<{
  width: number;
  walks: readonly (readonly number[])[];
  domain?: [number, number];
  labels: { start: string; nudges: string; x: string };
  reveal?: number;
  lang?: string;
}> = ({ width, walks, domain = [780, 820], labels, reveal = 1, lang = "en" }) => {
  const px0 = 60, px1 = width - 40, top = 70, bot = 400, dotBase = 560;
  const sx = (v: number) => px0 + ((v - domain[0]) / (domain[1] - domain[0])) * (px1 - px0);
  const steps = walks[0].length - 1;
  const sy = (k: number) => top + (k / steps) * (bot - top);
  const upto = clamp01(reveal) * steps;
  const kk = Math.floor(upto), fr = upto - kk;
  const done = clamp01((upto - steps) + 1) >= 1 && upto >= steps;
  // Dot plot of end points in 2 g bins.
  const stacks = new Map<number, number>();
  const dots = walks.map((w) => {
    const b = Math.round(w[steps] / 2) * 2;
    const h = stacks.get(b) ?? 0;
    stacks.set(b, h + 1);
    return { x: sx(b), y: dotBase - 14 - h * 24 };
  });
  const ticks: number[] = [];
  for (let v = Math.ceil(domain[0] / 5) * 5; v <= domain[1]; v += 5) ticks.push(v);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <line x1={sx(walks[0][0])} x2={sx(walks[0][0])} y1={top - 14} y2={bot} stroke={withAlpha(colours.text.primary, 0.25)} strokeWidth={2} strokeDasharray="6 8" />
      <text x={sx(walks[0][0])} y={top - 26} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{labels.start}</text>
      <text x={px0 - 30} y={top - 26} fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{labels.nudges}</text>
      {walks.map((w, i) => {
        const pts: string[] = [];
        for (let k = 0; k <= Math.min(kk, steps); k++) pts.push(`${sx(w[k]).toFixed(1)},${sy(k).toFixed(1)}`);
        if (kk < steps && fr > 0) pts.push(`${sx(lerp(w[kk], w[kk + 1], fr)).toFixed(1)},${sy(kk + fr).toFixed(1)}`);
        return <polyline key={i} points={pts.join(" ")} fill="none" stroke={withAlpha(AQUA, 0.45)} strokeWidth={2.5} strokeLinejoin="round" />;
      })}
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={10} fill={PEACH} opacity={done ? 1 : 0} />
      ))}
      <line x1={px0} x2={px1} y1={dotBase} y2={dotBase} stroke={colours.text.muted} strokeWidth={2} />
      {ticks.map((v) => (
        <text key={v} x={sx(v)} y={dotBase + 36} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{formatNumber(v, "int", lang)}</text>
      ))}
      <text x={(px0 + px1) / 2} y={dotBase + 80} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{labels.x}</text>
    </svg>
  );
};

/**
 * A skewed histogram (counter waits) with the normal curve of the same mean and SD. `curveT` draws
 * the curve; `tailT` marks the long tail with the share in the data vs the curve, and the part of the
 * curve below zero.
 */
export const SkewHist: React.FC<{
  width: number;
  waits: { edges: readonly number[]; counts: readonly number[]; mean: number; sd: number; over: number; overData: number; overCurve: number };
  labels: { x: string; over: string; data: string; curve: string; negative: string };
  yMax?: number;
  reveal?: number;
  curveT?: number;
  tailT?: number;
  lang?: string;
}> = ({ width, waits, labels, yMax = 150, reveal = 1, curveT = 0, tailT = 0, lang = "en" }) => {
  const domain: [number, number] = [-3, 14];
  const { px0, px1, py0, py1, sx, sy } = frame(width, domain, yMax);
  const bw = waits.edges[1] - waits.edges[0];
  const n = waits.counts.reduce((a, b) => a + b, 0);
  const f = (x: number) => n * bw * pdfFn(x, waits.mean, waits.sd);
  const curve = curvePath(sx, sy, domain[0], domain[1], f);
  const tt = clamp01(tailT);
  const ticks = [0, 2, 4, 6, 8, 10, 12, 14];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {waits.counts.map((c, k) => {
        const t = clamp01(reveal * 1.4 - (k / waits.counts.length) * 0.4);
        const tail = waits.edges[k] >= waits.over;
        return (
          <rect key={k} x={sx(waits.edges[k]) + 1} y={sy(c * t)} width={Math.max(0, sx(waits.edges[k] + bw) - sx(waits.edges[k]) - 2)} height={py1 - sy(c * t)}
            fill={tail && tt > 0 ? withAlpha(CORAL, lerp(0.7, 1, tt)) : withAlpha(DUSK, 0.7)} />
        );
      })}
      {tt > 0 && (
        <g opacity={tt}>
          <polygon points={`${sx(domain[0])},${py1} ${curvePath(sx, sy, domain[0], domain[1], f, domain[0], 0).join(" ")} ${sx(0)},${py1}`} fill={withAlpha(PEACH, 0.5)} />
          <text x={px0 + 4} y={py1 - 240} fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={PEACH}>
            {labels.negative.split("\n").map((l, i) => <tspan key={i} x={px0 + 4} dy={i ? 32 : 0}>{l}</tspan>)}
          </text>
          <line x1={sx(-1.2)} x2={sx(-1.2)} y1={py1 - 194} y2={sy(f(-1.2)) - 6} stroke={PEACH} strokeWidth={2} />
          <line x1={sx(waits.over)} x2={sx(waits.over)} y1={py0 + 120} y2={py1} stroke={CORAL} strokeWidth={3} />
          <text x={px1} y={py0 + 20} textAnchor="end" fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={CORAL}>{labels.over}</text>
          <text x={px1} y={py0 + 62} textAnchor="end" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.primary}>{`${labels.data} ${pct1(waits.overData, lang)}`}</text>
          <text x={px1} y={py0 + 100} textAnchor="end" fontFamily={fonts.mono} fontSize={fs} fill={PEACH}>{`${labels.curve} ${pct1(waits.overCurve, lang)}`}</text>
        </g>
      )}
      {curveT > 0 && <polyline points={curve.slice(0, Math.max(2, Math.round(curve.length * clamp01(curveT)))).join(" ")} fill="none" stroke={PEACH} strokeWidth={5} strokeLinejoin="round" />}
      <line x1={px0} x2={px1} y1={py1} y2={py1} stroke={colours.text.muted} strokeWidth={2} />
      {ticks.map((v) => (
        <text key={v} x={sx(v)} y={py1 + 36} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{formatNumber(v, "int", lang)}</text>
      ))}
      <text x={(px0 + px1) / 2} y={py1 + 80} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{labels.x}</text>
    </svg>
  );
};
