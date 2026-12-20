import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01 } from "./scale";

const fs = type.minimum;
const AQUA = series[0].colour;
const CORAL = series[1].colour;
const DUSK = series[2].colour;
const PEACH = series[3].colour;
const LIME = series[4].colour;
const mono = { fontFamily: fonts.mono, fontWeight: 700, fontSize: fs } as const;
const plain = { fontFamily: fonts.mono, fontSize: fs } as const;
const GRID = "rgba(230,246,245,0.14)";
const FRAME = "rgba(230,246,245,0.45)";

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
const money = (v: number, lang: string) => "£" + formatNumber(v, "int", lang);
const kfmt = (v: number, lang: string) => (v >= 1e6 ? "£" + formatNumber(v / 1e6, "fixed2", lang) + "m" : "£" + formatNumber(v / 1000, "int", lang) + "k");

type Stats = { mean: number; median: number; q1: number; q3: number; min: number; max: number; range: number; sd: number };
const AXMAX = 1000000;

/** A stacked dot strip of prices on a £0–£1m axis; anything above sits at the right edge with an arrow. */
const DotStrip: React.FC<{
  prices: number[];
  L: number;
  R: number;
  base: number;
  lang: string;
  t?: number;
  colour?: string;
  ticks?: boolean;
  bigLabel?: boolean;
  maxH?: number;
}> = ({ prices, L, R, base, lang, t = 1, colour = AQUA, ticks = true, bigLabel = true, maxH = 220 }) => {
  const xs = (v: number) => L + (Math.min(v, AXMAX) / AXMAX) * (R - L);
  const counts: Record<number, number> = {};
  const step = dotStep(prices, maxH);
  return (
    <g>
      {ticks &&
        [0, 250000, 500000, 750000, 1000000].map((v) => (
          <g key={v}>
            <line x1={xs(v)} x2={xs(v)} y1={base - 210} y2={base} stroke={GRID} />
            <text x={xs(v)} y={base + 30} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{kfmt(v, lang)}</text>
          </g>
        ))}
      <line x1={L} x2={R} y1={base} y2={base} stroke={FRAME} />
      {prices.map((p, i) => {
        const big = p > AXMAX;
        const bin = big ? 999 : Math.round(p / 20000);
        counts[bin] = (counts[bin] ?? 0) + 1;
        const y = base - 8 - (counts[bin] - 1) * step;
        return <circle key={i} cx={big ? R - 6 : xs(bin * 20000)} cy={y} r={Math.min(5.5, step * 0.46)} fill={big ? CORAL : colour} opacity={clamp01(t * prices.length - i)} />;
      })}
      {bigLabel && prices.some((p) => p > AXMAX) && (
        <text x={R - 6} y={base - 18 - step * prices.filter((p) => p > AXMAX).length} textAnchor="end" {...plain} fontSize={fs - 4} fill={CORAL} opacity={clamp01(t * 2 - 1)}>
          {kfmt(Math.max(...prices), lang)} →
        </text>
      )}
    </g>
  );
};
const binOf = (p: number) => (p > AXMAX ? 999 : Math.round(p / 20000));
function dotStep(prices: number[], maxH: number) {
  const c: Record<number, number> = {};
  prices.forEach((p) => (c[binOf(p)] = (c[binOf(p)] ?? 0) + 1));
  return Math.min(12, (maxH - 8) / Math.max(1, Math.max(...Object.values(c)) - 1));
}
/** Where DotStrip draws each price (same order as prices). */
function dotXY(prices: number[], L: number, R: number, base: number, maxH = 220) {
  const xs = (v: number) => L + (Math.min(v, AXMAX) / AXMAX) * (R - L);
  const step = dotStep(prices, maxH);
  const c: Record<number, number> = {};
  return prices.map((p) => {
    const b = binOf(p);
    c[b] = (c[b] ?? 0) + 1;
    return { x: p > AXMAX ? R - 6 : xs(b * 20000), y: base - 8 - (c[b] - 1) * step };
  });
}
const xsOf = (L: number, R: number) => (v: number) => L + (Math.min(v, AXMAX) / AXMAX) * (R - L);

/** S1: an estate agent's window of sold houses, and the average. */
export const SoldBoard: React.FC<{
  width: number;
  prices: number[];
  nSales: number;
  mean: number;
  lang: string;
  labels: { title: string; sold: string; avg: string; sales: string };
  cardsT?: number;
  avgT?: number;
}> = ({ width, prices, nSales, mean, lang, labels, cardsT = 1, avgT = 0 }) => {
  const idx = [12, 140, 60, prices.length - 1, 95, 30, 170, 110, 5, 150, 80, 175];
  const cols = 4, cw = 200, ch = 86, x0 = (width - cols * cw) / 2;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {idx.map((pi, k) => {
        const c = k % cols, r = Math.floor(k / cols);
        const p = prices[pi];
        const big = pi === prices.length - 1;
        return (
          <g key={k} opacity={clamp01(cardsT * idx.length - k)}>
            <rect x={x0 + c * cw + 8} y={80 + r * (ch + 14)} width={cw - 16} height={ch} rx={10} fill={big ? withAlpha(CORAL, 0.16) : "rgba(230,246,245,0.06)"} stroke={big ? CORAL : GRID} strokeWidth={big ? 2 : 1} />
            <text x={x0 + c * cw + cw / 2} y={80 + r * (ch + 14) + 32} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.sold}</text>
            <text x={x0 + c * cw + cw / 2} y={80 + r * (ch + 14) + 66} textAnchor="middle" {...mono} fill={big ? CORAL : AQUA}>{money(p, lang)}</text>
          </g>
        );
      })}
      <g opacity={clamp01(avgT * 2)}>
        <text x={width / 2} y={470} textAnchor="middle" {...plain} fill={colours.text.muted}>{fill(labels.sales, { n: String(nSales) })}</text>
        <text x={width / 2} y={540} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={60} fill={PEACH}>{money(mean, lang)}</text>
        <text x={width / 2} y={590} textAnchor="middle" {...plain} fontSize={fs - 2} fill={PEACH}>{labels.avg}</text>
      </g>
    </svg>
  );
};

/** S2: the mean as a balance point. */
export const BalancePoint: React.FC<{
  width: number;
  prices: number[];
  stats: Stats;
  lang: string;
  labels: { title: string; mean: string; pull: string };
  dotsT?: number;
  meanT?: number;
}> = ({ width, prices, stats, lang, labels, dotsT = 1, meanT = 0 }) => {
  const L = 60, R = width - 60, base = 470;
  const xs = xsOf(L, R);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <DotStrip prices={prices} L={L} R={R} base={base} lang={lang} t={dotsT} />
      <g opacity={clamp01(meanT * 2)}>
        <line x1={xs(stats.mean)} x2={xs(stats.mean)} y1={base - 230} y2={base} stroke={PEACH} strokeWidth={2} strokeDasharray="6 6" />
        <path d={`M${xs(stats.mean)} ${base + 44} l-20 34 h40 Z`} fill={PEACH} />
        <text x={xs(stats.mean)} y={base + 112} textAnchor="middle" {...mono} fill={PEACH}>{fill(labels.mean, { v: money(Math.round(stats.mean / 1000) * 1000, lang) })}</text>
        <text x={R} y={base + 156} textAnchor="end" {...plain} fontSize={fs - 2} fill={CORAL} opacity={clamp01(meanT * 2 - 1)}>{labels.pull}</text>
      </g>
    </svg>
  );
};

/** S3: prices in order; the middle one is the median. */
export const MedianLine: React.FC<{
  width: number;
  prices: number[];
  stats: Stats;
  lang: string;
  labels: { title: string; median: string; mean: string; half1: string; half2: string; axis: string };
  barsT?: number;
  medT?: number;
  meanT?: number;
}> = ({ width, prices, stats, lang, labels, barsT = 1, medT = 0, meanT = 0 }) => {
  const L = 60, R = width - 60, B = 520, H = 380, cap = 700000;
  const bw = (R - L) / prices.length;
  const ys = (v: number) => B - (Math.min(v, cap) / cap) * H;
  const mid = (prices.length - 1) / 2;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {prices.map((p, i) => {
        const o = clamp01(barsT * prices.length / 30 - i / 30);
        const isMid = Math.abs(i - mid) < 1;
        return <rect key={i} x={L + i * bw} y={ys(p)} width={Math.max(bw - 0.6, 1)} height={B - ys(p)} fill={isMid && medT > 0 ? LIME : p > cap ? CORAL : withAlpha(AQUA, 0.7)} opacity={o} />;
      })}
      <line x1={L} x2={R} y1={B} y2={B} stroke={FRAME} />
      <text x={(L + R) / 2} y={B + 32} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.axis}</text>
      <g opacity={clamp01(medT * 2)}>
        <line x1={L + mid * bw + bw / 2} x2={L + mid * bw + bw / 2} y1={ys(stats.median) - 60} y2={B} stroke={LIME} strokeWidth={3} />
        <text x={L + mid * bw + bw / 2} y={ys(stats.median) - 70} textAnchor="middle" {...mono} fill={LIME}>{fill(labels.median, { v: money(Math.round(stats.median / 1000) * 1000, lang) })}</text>
        <text x={L + 10} y={B + 70} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.half1}</text>
        <text x={R - 10} y={B + 70} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.half2}</text>
      </g>
      <g opacity={clamp01(meanT * 2)}>
        <line x1={L} x2={R} y1={ys(stats.mean)} y2={ys(stats.mean)} stroke={PEACH} strokeWidth={3} strokeDasharray="8 6" />
        <text x={L + 10} y={ys(stats.mean) - 12} {...plain} fontSize={fs - 2} fill={PEACH}>{fill(labels.mean, { v: money(Math.round(stats.mean / 1000) * 1000, lang) })}</text>
      </g>
    </svg>
  );
};

/** S4: two towns, same median, different spread. */
export const TwoTowns: React.FC<{
  width: number;
  prices: number[];
  tight: number[];
  stats: Stats;
  lang: string;
  labels: { title: string; a: string; b: string; median: string };
  aT?: number;
  bT?: number;
}> = ({ width, prices, tight, stats, lang, labels, aT = 1, bT = 0 }) => {
  const L = 60, R = width - 60;
  const xs = xsOf(L, R);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <text x={R} y={110} textAnchor="end" {...mono} fill={AQUA} opacity={clamp01(aT * 2)}>{labels.a}</text>
      <g opacity={clamp01(aT * 2)}>
        <DotStrip prices={prices} L={L} R={R} base={300} lang={lang} t={aT} ticks={false} maxH={170} />
      </g>
      <text x={R} y={380} textAnchor="end" {...mono} fill={DUSK} opacity={clamp01(bT * 2)}>{labels.b}</text>
      <g opacity={clamp01(bT * 2)}>
        <DotStrip prices={tight} L={L} R={R} base={610} lang={lang} t={bT} colour={DUSK} maxH={250} />
      </g>
      <g opacity={clamp01(bT * 2 - 1)}>
        <line x1={xs(stats.median)} x2={xs(stats.median)} y1={100} y2={610} stroke={LIME} strokeWidth={3} strokeDasharray="8 6" />
        <text x={xs(stats.median) + 12} y={96} {...plain} fontSize={fs - 2} fill={LIME}>{labels.median}</text>
      </g>
    </svg>
  );
};

/** S5: the range, and the interquartile range. */
export const RangeIqr: React.FC<{
  width: number;
  prices: number[];
  stats: Stats;
  lang: string;
  labels: { title: string; range: string; iqr: string };
  rangeT?: number;
  iqrT?: number;
}> = ({ width, prices, stats, lang, labels, rangeT = 0, iqrT = 0 }) => {
  const L = 60, R = width - 60, base = 520;
  const xs = xsOf(L, R);
  const k = (v: number) => money(Math.round(v / 1000) * 1000, lang);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <g opacity={clamp01(iqrT * 2)}>
        <rect x={xs(stats.q1)} y={base - 240} width={xs(stats.q3) - xs(stats.q1)} height={240} fill={withAlpha(LIME, 0.14)} stroke={LIME} strokeWidth={2} />
        <text x={(xs(stats.q1) + xs(stats.q3)) / 2} y={base - 256} textAnchor="middle" {...mono} fontSize={fs - 2} fill={LIME}>{fill(labels.iqr, { a: k(stats.q1), b: k(stats.q3) })}</text>
      </g>
      <DotStrip prices={prices} L={L} R={R} base={base} lang={lang} />
      <g opacity={clamp01(rangeT * 2)}>
        <line x1={xs(stats.min)} x2={R - 6} y1={120} y2={120} stroke={CORAL} strokeWidth={3} />
        <line x1={xs(stats.min)} x2={xs(stats.min)} y1={108} y2={132} stroke={CORAL} strokeWidth={3} />
        <line x1={R - 6} x2={R - 6} y1={108} y2={132} stroke={CORAL} strokeWidth={3} />
        <text x={width / 2} y={104} textAnchor="middle" {...mono} fontSize={fs - 2} fill={CORAL}>{fill(labels.range, { v: k(stats.range) })}</text>
      </g>
    </svg>
  );
};

/** S6: standard deviation, the typical distance from the mean. */
export const SdView: React.FC<{
  width: number;
  prices: number[];
  stats: Stats;
  lang: string;
  labels: { title: string; sd: string; mean: string };
  linesT?: number;
  bandT?: number;
}> = ({ width, prices, stats, lang, labels, linesT = 0, bandT = 0 }) => {
  const L = 60, R = width - 60, base = 520;
  const xs = xsOf(L, R);
  const sample = [3, 40, 75, 110, 150, 172, prices.length - 1];
  const pos = dotXY(prices, L, R, base, 200);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <g opacity={clamp01(bandT * 2)}>
        <rect x={xs(Math.max(stats.mean - stats.sd, 0))} y={base - 236} width={xs(stats.mean + stats.sd) - xs(Math.max(stats.mean - stats.sd, 0))} height={236} fill={withAlpha(DUSK, 0.16)} />
        <text x={xs(stats.mean)} y={base - 250} textAnchor="middle" {...mono} fontSize={fs - 2} fill={DUSK}>{fill(labels.sd, { v: money(Math.round(stats.sd / 1000) * 1000, lang) })}</text>
      </g>
      <DotStrip prices={prices} L={L} R={R} base={base} lang={lang} maxH={200} />
      <line x1={xs(stats.mean)} x2={xs(stats.mean)} y1={base - 220} y2={base} stroke={PEACH} strokeWidth={3} />
      <text x={xs(stats.mean)} y={base + 66} textAnchor="middle" {...mono} fontSize={fs - 2} fill={PEACH}>{labels.mean}</text>
      {sample.map((i, k) => {
        const d = pos[i];
        const o = clamp01(linesT * sample.length - k);
        return (
          <g key={i} opacity={o}>
            <line x1={xs(stats.mean)} x2={d.x} y1={d.y} y2={d.y} stroke={CORAL} strokeWidth={3} />
            <circle cx={d.x} cy={d.y} r={8} fill="none" stroke={CORAL} strokeWidth={2.5} />
          </g>
        );
      })}
    </svg>
  );
};

/** S7: real figures, England and Wales, 2025. */
export const RealFigures: React.FC<{
  width: number;
  realMean: number;
  realMedian: number;
  real: { shareBelowMean: number; n: number };
  lang: string;
  labels: { title: string; mean: string; median: string; below: string; source: string; licence: string };
  numsT?: number;
  barT?: number;
}> = ({ width, realMean, realMedian, real, lang, labels, numsT = 1, barT = 0 }) => {
  const W = width - 120;
  const s = real.shareBelowMean;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <g opacity={clamp01(numsT * 2)}>
        {[
          { l: labels.mean, v: realMean, c: PEACH, x: width / 4 + 20 },
          { l: labels.median, v: realMedian, c: LIME, x: (3 * width) / 4 - 20 },
        ].map((b) => (
          <g key={b.l}>
            <text x={b.x} y={140} textAnchor="middle" {...plain} fill={colours.text.muted}>{b.l}</text>
            <text x={b.x} y={214} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={58} fill={b.c}>{money(b.v, lang)}</text>
          </g>
        ))}
      </g>
      <g opacity={clamp01(barT * 2)}>
        <rect x={60} y={320} width={W} height={60} fill={withAlpha(AQUA, 0.25)} />
        <rect x={60} y={320} width={W * s * clamp01(barT * 1.5)} height={60} fill={AQUA} />
        <text x={60} y={428} {...mono} fill={AQUA}>{fill(labels.below, { p: formatNumber(s, "percent0", lang) })}</text>
      </g>
      <text x={width / 2} y={600} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{fill(labels.source, { n: formatNumber(real.n, "int", lang) })}</text>
      <text x={width / 2} y={636} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.licence}</text>
    </svg>
  );
};
