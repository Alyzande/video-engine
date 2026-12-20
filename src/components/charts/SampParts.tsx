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
const d1 = (v: number, lang: string) => formatNumber(v, "fixed1", lang);

type Hist = { lo: number; hi: number; width: number; counts: number[]; above: number };

/** Bars of a histogram between x L..R, base B, tallest bar maxH; t reveals bars left to right. */
const Bars: React.FC<{ h: Hist; L: number; R: number; B: number; maxH: number; colour: string; t?: number; peak?: number }> = ({
  h,
  L,
  R,
  B,
  maxH,
  colour,
  t = 1,
  peak,
}) => {
  const n = h.counts.length;
  const bw = (R - L) / n;
  const top = peak ?? Math.max(...h.counts);
  return (
    <g>
      {h.counts.map((c, i) => {
        const hh = (c / top) * maxH * clamp01(t * n * 1.2 - i * 1.2 + 1);
        return <rect key={i} x={L + i * bw + 1} y={B - hh} width={Math.max(bw - 2, 1)} height={hh} fill={colour} />;
      })}
    </g>
  );
};

/** Days axis with ticks every `step` days. */
const DaysAxis: React.FC<{ lo: number; hi: number; step: number; L: number; R: number; B: number; lang: string; label?: string }> = ({
  lo,
  hi,
  step,
  L,
  R,
  B,
  lang,
  label,
}) => {
  const xs = (v: number) => L + ((v - lo) / (hi - lo)) * (R - L);
  const ticks: number[] = [];
  for (let v = lo; v <= hi + 1e-9; v += step) ticks.push(v);
  return (
    <g>
      <line x1={L} x2={R} y1={B} y2={B} stroke={FRAME} />
      {ticks.map((v) => (
        <g key={v}>
          <line x1={xs(v)} x2={xs(v)} y1={B} y2={B + 8} stroke={FRAME} />
          <text x={xs(v)} y={B + 34} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{formatNumber(v, "int", lang)}</text>
        </g>
      ))}
      {label && (
        <text x={R} y={B + 66} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{label}</text>
      )}
    </g>
  );
};

/** S1: a year of licence applications, by days to process. */
export const CaseLoad: React.FC<{
  width: number;
  popHist: Hist;
  nCases: number;
  lang: string;
  labels: { title: string; axis: string; tail: string; count: string };
  barsT?: number;
}> = ({ width, popHist, nCases, lang, labels, barsT = 1 }) => {
  const L = 60, R = width - 100, B = 500;
  const h = { ...popHist, counts: popHist.counts.slice(0, 39) };
  const bw = (R - L) / 40;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <text x={R + 30} y={110} textAnchor="end" {...mono} fill={AQUA} opacity={clamp01(barsT * 3)}>{fill(labels.count, { n: formatNumber(nCases, "int", lang) })}</text>
      <Bars h={h} L={L} R={R - bw} B={B} maxH={320} colour={withAlpha(AQUA, 0.85)} t={barsT} />
      <g opacity={clamp01(barsT * 2 - 1)}>
        <rect x={R - bw + 1} y={B - (popHist.counts[39] / Math.max(...h.counts)) * 320} width={bw - 2} height={(popHist.counts[39] / Math.max(...h.counts)) * 320} fill={CORAL} />
        <text x={R + 30} y={B - 60} textAnchor="end" {...plain} fontSize={fs - 2} fill={CORAL}>{labels.tail}</text>
      </g>
      <DaysAxis lo={0} hi={40} step={10} L={L} R={R} B={B} lang={lang} label={labels.axis} />
    </svg>
  );
};

/** S2: a random sample from the pile, and its average beside the true one. */
export const DrawSample: React.FC<{
  width: number;
  nSample: number;
  sampleMean: number;
  trueMean: number;
  lang: string;
  labels: { title: string; pile: string; sample: string; sampleAvg: string; trueAvg: string };
  pickT?: number;
  meanT?: number;
}> = ({ width, nSample, sampleMean, trueMean, lang, labels, pickT = 0, meanT = 0 }) => {
  const cols = 30, rows = 12, gap = 26, x0 = (width - (cols - 1) * gap) / 2, y0 = 110;
  // A fixed pseudo-random pick of cells.
  const picked = new Set<number>();
  let seed = 7;
  while (picked.size < nSample) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    picked.add(seed % (cols * rows));
  }
  const order = Array.from(picked);
  const B = 610, L = 80, R = width - 80, lo = 0, hi = 12;
  const xs = (v: number) => L + ((v - lo) / (hi - lo)) * (R - L);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {Array.from({ length: cols * rows }, (_, i) => {
        const k = order.indexOf(i);
        const on = k >= 0 && pickT * nSample > k;
        return (
          <rect key={i} x={x0 + (i % cols) * gap - 8} y={y0 + Math.floor(i / cols) * gap - 10} width={16} height={20} rx={2}
            fill={on ? LIME : withAlpha(AQUA, 0.28)} />
        );
      })}
      <text x={x0 - 8} y={y0 + rows * gap + 14} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.pile}</text>
      <text x={width - x0 + 8} y={y0 + rows * gap + 14} textAnchor="end" {...plain} fontSize={fs - 4} fill={LIME} opacity={clamp01(pickT * 2)}>{fill(labels.sample, { n: String(nSample) })}</text>
      <g opacity={clamp01(meanT * 2)}>
        <line x1={L} x2={R} y1={B} y2={B} stroke={FRAME} />
        {[0, 4, 8, 12].map((v) => (
          <text key={v} x={xs(v)} y={B + 34} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{v}</text>
        ))}
        <path d={`M${xs(trueMean)} ${B - 6} l-14 -24 h28 Z`} fill={PEACH} />
        <text x={xs(trueMean) + 22} y={B - 44} {...mono} fill={PEACH}>{fill(labels.trueAvg, { v: d1(trueMean, lang) })}</text>
        <path d={`M${xs(sampleMean)} ${B - 6} l-14 -24 h28 Z`} fill={LIME} opacity={0.9} />
        <text x={xs(sampleMean) - 22} y={B - 44} textAnchor="end" {...mono} fill={LIME}>{fill(labels.sampleAvg, { v: d1(sampleMean, lang) })}</text>
      </g>
    </svg>
  );
};

/** S3: many samples of 50; their averages pile up into a histogram. */
export const ManySamples: React.FC<{
  width: number;
  hist: Hist;
  firstMeans: number[];
  repeats: number;
  lang: string;
  labels: { title: string; axis: string; count: string };
  dropT?: number;
  histT?: number;
}> = ({ width, hist, firstMeans, repeats, lang, labels, dropT = 0, histT = 0 }) => {
  const L = 60, R = width - 60, B = 540;
  const xs = (v: number) => L + ((v - hist.lo) / (hist.hi - hist.lo)) * (R - L);
  const shown = Math.floor(clamp01(dropT) * firstMeans.length);
  const stack: Record<number, number> = {};
  const done = Math.round(clamp01(histT) * repeats);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <g opacity={1 - clamp01(histT * 3)}>
        {firstMeans.slice(0, shown).map((m, i) => {
          const b = Math.floor((m - hist.lo) / hist.width);
          stack[b] = (stack[b] ?? 0) + 1;
          return <circle key={i} cx={xs(hist.lo + (b + 0.5) * hist.width)} cy={B - 10 - (stack[b] - 1) * 18} r={7} fill={LIME} />;
        })}
      </g>
      <g opacity={clamp01(histT * 3)}>
        <Bars h={hist} L={L} R={R} B={B} maxH={360} colour={withAlpha(LIME, 0.85)} t={histT} />
      </g>
      <text x={R} y={110} textAnchor="end" {...mono} fill={LIME}>
        {fill(labels.count, { n: formatNumber(Math.max(shown, done), "int", lang) })}
      </text>
      <DaysAxis lo={hist.lo} hi={hist.hi} step={3} L={L} R={R} B={B} lang={lang} label={labels.axis} />
    </svg>
  );
};

const normal = (x: number, m: number, s: number) => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI));

/** S4: the skewed data beside the bell-shaped averages. */
export const SkewToBell: React.FC<{
  width: number;
  popHist: Hist;
  hist: Hist;
  trueMean: number;
  se: number;
  repeats: number;
  lang: string;
  labels: { title: string; data: string; means: string; curve: string };
  topT?: number;
  botT?: number;
  curveT?: number;
}> = ({ width, popHist, hist, trueMean, se, repeats, lang, labels, topT = 1, botT = 0, curveT = 0 }) => {
  const L = 60, R = width - 60;
  const top = { ...popHist, counts: popHist.counts.slice(0, 30), hi: 30 };
  const B2 = 590, H2 = 210;
  const xs = (v: number) => L + ((v - hist.lo) / (hist.hi - hist.lo)) * (R - L);
  const peak = Math.max(...hist.counts);
  const yOf = (count: number) => B2 - (count / peak) * H2;
  const pts: string[] = [];
  for (let x = hist.lo; x <= hist.hi; x += 0.05) pts.push(`${xs(x).toFixed(1)},${yOf(normal(x, trueMean, se) * repeats * hist.width).toFixed(1)}`);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <g opacity={clamp01(topT * 2)}>
        <text x={R} y={100} textAnchor="end" {...mono} fill={AQUA}>{labels.data}</text>
        <Bars h={top} L={L} R={R} B={260} maxH={150} colour={withAlpha(AQUA, 0.8)} t={topT} />
        <DaysAxis lo={0} hi={30} step={10} L={L} R={R} B={260} lang={lang} />
      </g>
      <g opacity={clamp01(botT * 2)}>
        <text x={R} y={360} textAnchor="end" {...mono} fill={LIME}>{labels.means}</text>
        <Bars h={hist} L={L} R={R} B={B2} maxH={H2} colour={withAlpha(LIME, 0.75)} t={botT} />
        <DaysAxis lo={hist.lo} hi={hist.hi} step={3} L={L} R={R} B={B2} lang={lang} />
      </g>
      <g opacity={clamp01(curveT * 2)}>
        <polyline points={pts.join(" ")} fill="none" stroke={PEACH} strokeWidth={4} />
        <text x={xs(trueMean + 2 * se) + 10} y={B2 - H2 * 0.55} {...plain} fontSize={fs - 2} fill={PEACH}>{labels.curve}</text>
      </g>
    </svg>
  );
};

/** S5: averages of 10, 50 and 200 cases: narrower as samples grow. */
export const SizeCurves: React.FC<{
  width: number;
  hists: Record<string, Hist>;
  trueMean: number;
  within200: number;
  lang: string;
  labels: { title: string; n10: string; n50: string; n200: string; within: string; axis: string };
  t10?: number;
  t50?: number;
  t200?: number;
  bandT?: number;
}> = ({ width, hists, trueMean, within200, lang, labels, t10 = 0, t50 = 0, t200 = 0, bandT = 0 }) => {
  const L = 60, R = width - 60, B = 560, H = 380;
  const h0 = hists["10"];
  const xs = (v: number) => L + ((v - h0.lo) / (h0.hi - h0.lo)) * (R - L);
  const peak = Math.max(...hists["200"].counts);
  const step = (h: Hist) => {
    let d = `M${xs(h.lo)} ${B}`;
    h.counts.forEach((c, i) => {
      const y = B - (c / peak) * H;
      d += ` L${xs(h.lo + i * h.width)} ${y} L${xs(h.lo + (i + 1) * h.width)} ${y}`;
    });
    return d + ` L${xs(h.hi)} ${B}`;
  };
  const rows = [
    { k: "10", c: AQUA, t: t10, l: labels.n10 },
    { k: "50", c: LIME, t: t50, l: labels.n50 },
    { k: "200", c: PEACH, t: t200, l: labels.n200 },
  ];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <g opacity={clamp01(bandT * 2)}>
        <rect x={xs(trueMean - within200)} y={B - H - 20} width={xs(trueMean + within200) - xs(trueMean - within200)} height={H + 20} fill={withAlpha(PEACH, 0.12)} />
        <text x={xs(trueMean + within200) + 12} y={B - H + 10} {...mono} fontSize={fs - 2} fill={PEACH}>{fill(labels.within, { v: d1(within200, lang) })}</text>
      </g>
      {rows.map((r) => (
        <path key={r.k} d={step(hists[r.k])} fill={withAlpha(r.c, 0.12)} stroke={r.c} strokeWidth={3} opacity={clamp01(r.t * 2)} />
      ))}
      {rows.map((r, i) => (
        <g key={r.k} opacity={clamp01(r.t * 2)}>
          <rect x={L + 10} y={106 + i * 40} width={26} height={14} fill={r.c} />
          <text x={L + 48} y={120 + i * 40} {...plain} fill={r.c}>{r.l}</text>
        </g>
      ))}
      <DaysAxis lo={h0.lo} hi={h0.hi} step={3} L={L} R={R} B={B} lang={lang} label={labels.axis} />
    </svg>
  );
};

/** S6: the bell curve behind confidence intervals and significance tests. */
export const BellUses: React.FC<{
  width: number;
  lang: string;
  labels: { title: string; ci: string; test: string; tail: string };
  ciT?: number;
  testT?: number;
}> = ({ width, labels, ciT = 0, testT = 0 }) => {
  const L = 60, R = width - 60, B = 520, H = 300, cx = (L + R) / 2, sx = (R - L) / 8;
  const y = (z: number) => B - Math.exp(-0.5 * z * z) * H;
  const path = (a: number, b: number) => {
    let d = `M${cx + a * sx} ${B}`;
    for (let z = a; z <= b + 1e-9; z += 0.05) d += ` L${cx + z * sx} ${y(z)}`;
    return d + ` L${cx + b * sx} ${B} Z`;
  };
  let curve = "";
  for (let z = -4; z <= 4.0001; z += 0.05) curve += `${z === -4 ? "M" : " L"}${cx + z * sx} ${y(z)}`;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <path d={path(-1.96, 1.96)} fill={withAlpha(LIME, 0.22)} opacity={clamp01(ciT * 2)} />
      <g opacity={clamp01(testT * 2)}>
        <path d={path(-4, -1.96)} fill={withAlpha(CORAL, 0.55)} />
        <path d={path(1.96, 4)} fill={withAlpha(CORAL, 0.55)} />
      </g>
      <path d={curve} fill="none" stroke={PEACH} strokeWidth={4} />
      <line x1={L} x2={R} y1={B} y2={B} stroke={FRAME} />
      <g opacity={clamp01(ciT * 2)}>
        <line x1={cx - 1.96 * sx} x2={cx + 1.96 * sx} y1={B + 40} y2={B + 40} stroke={LIME} strokeWidth={3} />
        <line x1={cx - 1.96 * sx} x2={cx - 1.96 * sx} y1={B + 28} y2={B + 52} stroke={LIME} strokeWidth={3} />
        <line x1={cx + 1.96 * sx} x2={cx + 1.96 * sx} y1={B + 28} y2={B + 52} stroke={LIME} strokeWidth={3} />
        <text x={cx} y={B + 90} textAnchor="middle" {...mono} fill={LIME}>{labels.ci}</text>
      </g>
      <g opacity={clamp01(testT * 2)}>
        <text x={cx} y={130} textAnchor="middle" {...mono} fill={CORAL}>{labels.test}</text>
        <text x={cx} y={168} textAnchor="middle" {...plain} fontSize={fs - 2} fill={CORAL}>{labels.tail}</text>
        <line x1={cx - 160} x2={cx - 2.6 * sx} y1={182} y2={B - 30} stroke={withAlpha(CORAL, 0.6)} strokeWidth={2} />
        <line x1={cx + 160} x2={cx + 2.6 * sx} y1={182} y2={B - 30} stroke={withAlpha(CORAL, 0.6)} strokeWidth={2} />
      </g>
    </svg>
  );
};

/** S7: two traps: an outage that delays many cases together, and a year-long case in a sample of ten. */
export const TailTrap: React.FC<{
  width: number;
  ten: number[];
  heavyMean: number;
  trueMean: number;
  lang: string;
  labels: { title: string; outage: string; outageNote: string; ten: string; avg: string; truth: string };
  outT?: number;
  tenT?: number;
}> = ({ width, ten, heavyMean, trueMean, lang, labels, outT = 0, tenT = 0 }) => {
  const days = 20, gx = (width - 120) / days, base = 250;
  const col = (i: number) => {
    const s = (i * 2654435761) % 1000;
    return 4 + (s % 4);
  };
  const cw = (width - 120 - 9 * 10) / 10;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <g opacity={clamp01(outT * 2)}>
        <text x={60} y={104} {...mono} fill={CORAL}>{labels.outage}</text>
        {Array.from({ length: days }, (_, i) => {
          const out = i === 12;
          const n = out ? 12 : col(i);
          return Array.from({ length: n }, (_, k) => (
            <rect key={`${i}-${k}`} x={60 + i * gx + 4} y={base - (k + 1) * 11} width={gx - 8} height={8}
              fill={out ? CORAL : withAlpha(AQUA, 0.6)} opacity={out ? clamp01(outT * 3 - 1) : 1} />
          ));
        })}
        <line x1={60} x2={width - 60} y1={base + 4} y2={base + 4} stroke={FRAME} />
        <text x={width / 2} y={base + 40} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted}>{labels.outageNote}</text>
      </g>
      <g opacity={clamp01(tenT * 2)}>
        <text x={60} y={366} {...mono} fill={PEACH}>{labels.ten}</text>
        {ten.map((v, i) => {
          const big = v > 300;
          return (
            <g key={i} opacity={clamp01(tenT * 12 - i)}>
              <rect x={60 + i * (cw + 10)} y={392} width={cw} height={64} rx={6} fill={big ? withAlpha(CORAL, 0.3) : withAlpha(AQUA, 0.14)} stroke={big ? CORAL : withAlpha(AQUA, 0.5)} strokeWidth={2} />
              <text x={60 + i * (cw + 10) + cw / 2} y={434} textAnchor="middle" {...mono} fontSize={fs - 2} fill={big ? CORAL : AQUA}>{formatNumber(v, "int", lang)}</text>
            </g>
          );
        })}
        <g opacity={clamp01(tenT * 2 - 1)}>
          <text x={width / 2} y={540} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={50} fill={CORAL}>
            {fill(labels.avg, { v: d1(heavyMean, lang) })}
          </text>
          <text x={width / 2} y={590} textAnchor="middle" {...plain} fill={colours.text.muted}>{fill(labels.truth, { v: d1(trueMean, lang) })}</text>
        </g>
      </g>
    </svg>
  );
};
