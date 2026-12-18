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
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Interpolate along a list of arrays: t in [0, 1] runs from the first entry to entry `end`. */
const along = (rows: readonly (readonly number[])[], t: number, end: number) => {
  const x = clamp01(t) * end;
  const i = Math.min(Math.floor(x), end - 1 < 0 ? 0 : end - 1);
  const f = end === 0 ? 0 : x - i;
  const a = rows[i], b = rows[Math.min(i + 1, rows.length - 1)];
  return a.map((v, k) => lerp(v, b[k], f));
};
const alongScalar = (v: readonly number[], t: number, end: number) => along(v.map((x) => [x]), t, end)[0];

/**
 * Monthly deposits as a line (£ million), with the months split into training and test.
 * `reveal` draws the line, `chipsT` shows the indicator chips, `splitT` the train/test split,
 * `predT` overlays a model's predictions (`model`), with its errors on each side.
 */
export const DepositChart: React.FC<{
  width: number;
  deposits: readonly number[];
  nTrain: number;
  nFeatures: number;
  nTrue: number;
  pred: Record<string, readonly number[]>;
  model?: string;
  errs?: { train: number; test: number };
  labels: { y: string; months: string; train: string; test: string; indicators: string; model: string; err: string; trainErr: string; testErr: string };
  reveal?: number;
  chipsT?: number;
  splitT?: number;
  predT?: number;
  lang?: string;
}> = ({ width, deposits, nTrain, nFeatures, nTrue, pred, model = "ols", errs, labels, reveal = 1, chipsT = 0, splitT = 0, predT = 0, lang = "en" }) => {
  const px0 = 110, px1 = width - 40, py0 = 70, py1 = 380;
  const y0 = 100, y1 = 160;
  const n = deposits.length;
  const sx = (i: number) => px0 + (i / (n - 1)) * (px1 - px0);
  const sy = (v: number) => py1 - ((Math.min(Math.max(v, y0), y1) - y0) / (y1 - y0)) * (py1 - py0);
  const rv = clamp01(reveal), ct = clamp01(chipsT), st = clamp01(splitT), pt = clamp01(predT);
  const shown = Math.max(2, Math.round(rv * n));
  const path = (v: readonly number[], k: number) => v.slice(0, k).map((d, i) => `${i ? "L" : "M"}${sx(i).toFixed(1)},${sy(d).toFixed(1)}`).join("");
  const p = pred[model] ?? [];
  const ticks = [100, 120, 140, 160];
  const xs = sx(nTrain - 0.5);
  const cols = 20, chip = 36, cg = 6;
  const cx0 = (width - (cols * chip + (cols - 1) * cg)) / 2, cy0 = 500;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={px0} y={py0 - 24} {...mono} fill={colours.text.primary}>{labels.y}</text>
      <rect x={px0} y={py0} width={px1 - px0} height={py1 - py0} fill="none" stroke={FRAME} strokeWidth={2} />
      {ticks.map((v) => (
        <g key={v}>
          {v > y0 && v < y1 && <line x1={px0} x2={px1} y1={sy(v)} y2={sy(v)} stroke={GRID} strokeWidth={1.5} />}
          <text x={px0 - 14} y={sy(v) + 9} textAnchor="end" {...plain} fill={colours.text.muted}>£{v}m</text>
        </g>
      ))}
      <g opacity={st}>
        <rect x={xs} y={py0} width={px1 - xs} height={py1 - py0} fill={withAlpha(PEACH, 0.08)} />
        <line x1={xs} x2={xs} y1={py0} y2={py1} stroke={PEACH} strokeWidth={2.5} strokeDasharray="8 8" />
        <text x={(px0 + xs) / 2} y={py1 + 40} textAnchor="middle" {...mono} fill={AQUA}>{labels.train}</text>
        <text x={(xs + px1) / 2} y={py1 + 40} textAnchor="middle" {...mono} fill={PEACH}>{labels.test}</text>
      </g>
      <text x={(px0 + px1) / 2} y={py1 + 40} textAnchor="middle" {...plain} fill={colours.text.muted} opacity={1 - st}>{labels.months}</text>
      <path d={path(deposits, shown)} fill="none" stroke={colours.text.primary} strokeWidth={3.5} strokeLinejoin="round" />
      {pt > 0 && p.length > 0 && (
        <path d={path(p, Math.max(2, Math.round(pt * n)))} fill="none" stroke={CORAL} strokeWidth={4} strokeLinejoin="round" />
      )}
      {/* indicator chips */}
      <g opacity={ct * (1 - pt)}>
        <text x={width / 2} y={cy0 - 28} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.indicators}</text>
        {Array.from({ length: nFeatures }, (_, i) => (
          <rect key={i} x={cx0 + (i % cols) * (chip + cg)} y={cy0 + Math.floor(i / cols) * (chip + cg)} width={chip} height={chip} rx={6}
            fill={withAlpha(i < nTrue ? AQUA : DUSK, 0.55)} opacity={clamp01(ct * nFeatures - i * 0.6)} />
        ))}
      </g>
      {/* errors */}
      {errs && (
        <g opacity={pt}>
          <line x1={px0} x2={px0 + 40} y1={py1 + 92} y2={py1 + 92} stroke={CORAL} strokeWidth={5} />
          <text x={px0 + 54} y={py1 + 100} {...mono} fill={CORAL}>{labels.model}</text>
          <text x={px0} y={py1 + 150} {...plain} fill={colours.text.muted}>{labels.err}</text>
          <text x={px0} y={py1 + 200} {...mono} fontSize={fs + 8} fill={AQUA}>{labels.trainErr} £{formatNumber(errs.train, "fixed1", lang)}m</text>
          <text x={px0 + 420} y={py1 + 200} {...mono} fontSize={fs + 8} fill={PEACH}>{labels.testErr} £{formatNumber(errs.test, "fixed1", lang)}m</text>
        </g>
      )}
    </svg>
  );
};

/**
 * One bar per column's weight. The columns that really matter come first, in aqua, and are labelled.
 * With `path`, the weights move along a path of strengths: `pathT` from the weakest to `path.best`;
 * HUDs show the strength, the error on new months and (for lasso) how many columns are kept.
 */
export const WeightBars: React.FC<{
  width: number;
  weights?: readonly number[];
  path?: { logAlpha: readonly number[]; w: readonly (readonly number[])[]; test: readonly number[]; best: number; nonzero?: readonly number[] };
  nTrue: number;
  scaleMax?: number;
  labels: { title: string; own: string; rival: string; wage: string; house: string; others: string; strength: string; err: string; kept: string; of: string };
  reveal?: number;
  pathT?: number;
  hudT?: number;
  lang?: string;
}> = ({ width, weights, path, nTrue, scaleMax = 10, labels, reveal = 1, pathT = 0, hudT = 0, lang = "en" }) => {
  const w = path ? along(path.w, pathT, path.best) : weights ?? [];
  const n = w.length;
  const x0 = 60, x1 = width - 30, mid = 320, half = 180;
  const bw = (x1 - x0) / n;
  const rv = clamp01(reveal), ht = clamp01(hudT);
  const names = [labels.own, labels.rival, labels.wage, labels.house];
  const sy = (v: number) => (Math.max(-scaleMax, Math.min(scaleMax, v)) / scaleMax) * half;
  const kept = w.filter((v) => Math.abs(v) > 1e-3).length;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={x0} y={60} {...mono} fill={colours.text.primary}>{labels.title}</text>
      <line x1={x0} x2={x1} y1={mid} y2={mid} stroke={FRAME} strokeWidth={2} />
      {w.map((v, i) => {
        const h = sy(v) * rv;
        const col = i < nTrue ? AQUA : DUSK;
        return <rect key={i} x={x0 + i * bw + 2} y={h > 0 ? mid - h : mid} width={bw - 4} height={Math.max(Math.abs(h), 1.5)} rx={3} fill={col} opacity={i < nTrue ? 1 : 0.8} />;
      })}
      <g opacity={rv}>
        {names.slice(0, nTrue).map((nm, i) => (
          <text key={i} x={x0 + 4} y={mid + half + 50 + i * 30} {...plain} fill={AQUA}>{i + 1}. {nm}</text>
        ))}
        <rect x={x0 + 4 + 520} y={mid + half + 30} width={26} height={26} rx={4} fill={DUSK} opacity={0.8} />
        <text x={x0 + 4 + 560} y={mid + half + 50} {...plain} fill={colours.text.muted}>{labels.others}</text>
      </g>
      {path && (
        <g opacity={ht}>
          <text x={x1} y={60} textAnchor="end" {...plain} fill={colours.text.muted}>{labels.strength}</text>
          <rect x={x1 - 220} y={76} width={220} height={14} rx={7} fill={withAlpha(DUSK, 0.3)} />
          <rect x={x1 - 220} y={76} width={220 * (clamp01(pathT) * path.best) / (path.logAlpha.length - 1)} height={14} rx={7} fill={LIME} />
          <text x={x1} y={128} textAnchor="end" {...plain} fill={colours.text.muted}>{labels.err}</text>
          <text x={x1} y={166} textAnchor="end" {...mono} fontSize={fs + 8} fill={PEACH}>£{formatNumber(alongScalar(path.test, pathT, path.best), "fixed1", lang)}m</text>
          {path.nonzero && (
            <text x={x0} y={104} {...mono} fontSize={fs + 4} fill={LIME}>{labels.kept} {kept} {labels.of} {n}</text>
          )}
        </g>
      )}
    </svg>
  );
};

/**
 * The cost a regularised model minimises, for two sets of weights: fit error plus strength × size of the weights.
 * `reveal` shows the plain model's bars, `ridgeT` the regularised model's.
 */
export const PenaltyView: React.FC<{
  width: number;
  penalty: { ols: { fit: number; penalty: number }; ridge: { fit: number; penalty: number } };
  labels: { formula: string; fit: string; pen: string; plain: string; reg: string; total: string };
  reveal?: number;
  ridgeT?: number;
  lang?: string;
}> = ({ width, penalty, labels, reveal = 1, ridgeT = 0, lang = "en" }) => {
  const x0 = 60, x1 = width - 60;
  const max = penalty.ols.fit + penalty.ols.penalty;
  const sx = (v: number) => (v / max) * (x1 - x0 - 140);
  const rv = clamp01(reveal), rt = clamp01(ridgeT);
  const row = (y: number, label: string, p: { fit: number; penalty: number }, t: number) => (
    <g opacity={clamp01(t * 3)}>
      <text x={x0} y={y - 16} {...mono} fill={colours.text.primary}>{label}</text>
      <rect x={x0} y={y} width={Math.max(sx(p.fit) * t, 4)} height={60} fill={AQUA} />
      <rect x={x0 + sx(p.fit) * t} y={y} width={sx(p.penalty) * t} height={60} fill={CORAL} />
      <text x={x0 + sx(p.fit + p.penalty) * t + 14} y={y + 42} {...mono} fontSize={fs + 4} fill={colours.text.warm} opacity={t}>
        {formatNumber(Math.round(p.fit + p.penalty), "int", lang)}
      </text>
    </g>
  );
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <g opacity={rv}>
        <text x={width / 2} y={80} textAnchor="middle" fontFamily={fonts.sans} fontWeight={800} fontSize={fs + 8} fill={colours.text.warm}>{labels.formula}</text>
        <rect x={x0} y={120} width={26} height={26} fill={AQUA} />
        <text x={x0 + 38} y={141} {...plain} fill={AQUA}>{labels.fit}</text>
        <rect x={x0 + 380} y={120} width={26} height={26} fill={CORAL} />
        <text x={x0 + 418} y={141} {...plain} fill={CORAL}>{labels.pen}</text>
      </g>
      {row(260, labels.plain, penalty.ols, rv)}
      {row(430, labels.reg, penalty.ridge, rt)}
      <text x={x0} y={590} {...plain} fill={colours.text.muted} opacity={rv}>{labels.total}</text>
    </svg>
  );
};

/**
 * Cross-validated error against the strength of the penalty (log scale). `sweepT` moves a marker along the curve;
 * `zonesT` labels the two ends; `bestT` marks the lowest point.
 */
export const StrengthCurve: React.FC<{
  width: number;
  path: { logAlpha: readonly number[]; cv: readonly number[]; best: number };
  labels: { x: string; y: string; weak: string; weak2: string; strong: string; strong2: string; best: string };
  reveal?: number;
  sweepT?: number;
  zonesT?: number;
  bestT?: number;
  lang?: string;
}> = ({ width, path, labels, reveal = 1, sweepT = 0, zonesT = 0, bestT = 0, lang = "en" }) => {
  const px0 = 110, px1 = width - 40, py0 = 180, py1 = 560;
  const n = path.cv.length;
  const yMax = Math.ceil(Math.max(...path.cv) / 2) * 2;
  const sx = (i: number) => px0 + (i / (n - 1)) * (px1 - px0);
  const sy = (v: number) => py1 - (v / yMax) * (py1 - py0);
  const rv = clamp01(reveal);
  const k = Math.max(2, Math.round(rv * n));
  const d = path.cv.slice(0, k).map((v, i) => `${i ? "L" : "M"}${sx(i).toFixed(1)},${sy(v).toFixed(1)}`).join("");
  const si = clamp01(sweepT) * (n - 1);
  const sv = alongScalar(path.cv, sweepT, n - 1);
  const zt = clamp01(zonesT), bt = clamp01(bestT);
  const ticks = Array.from({ length: yMax / 2 + 1 }, (_, i) => i * 2);
  const b = path.best;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={px0} y={py0 - 26} {...mono} fill={colours.text.primary}>{labels.y}</text>
      <rect x={px0} y={py0} width={px1 - px0} height={py1 - py0} fill="none" stroke={FRAME} strokeWidth={2} />
      {ticks.map((v) => (
        <g key={v}>
          {v > 0 && v < yMax && <line x1={px0} x2={px1} y1={sy(v)} y2={sy(v)} stroke={GRID} strokeWidth={1.5} />}
          <text x={px0 - 14} y={sy(v) + 9} textAnchor="end" {...plain} fill={colours.text.muted}>£{v}m</text>
        </g>
      ))}
      <text x={(px0 + px1) / 2} y={py1 + 44} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.x}</text>
      <path d={d} fill="none" stroke={LIME} strokeWidth={5} strokeLinejoin="round" />
      {sweepT > 0 && <circle cx={sx(si)} cy={sy(sv)} r={13} fill={colours.text.warm} />}
      <g opacity={zt}>
        <text x={px0 + 20} y={py1 - 54} {...mono} fill={CORAL}>{labels.weak}</text>
        <text x={px0 + 20} y={py1 - 22} {...plain} fill={colours.text.muted}>{labels.weak2}</text>
        <text x={px1 - 20} y={py1 - 54} textAnchor="end" {...mono} fill={PEACH}>{labels.strong}</text>
        <text x={px1 - 20} y={py1 - 22} textAnchor="end" {...plain} fill={colours.text.muted}>{labels.strong2}</text>
      </g>
      <g opacity={bt}>
        <line x1={sx(b)} x2={sx(b)} y1={sy(path.cv[b]) + 20} y2={py1} stroke={AQUA} strokeWidth={2.5} strokeDasharray="6 8" />
        <circle cx={sx(b)} cy={sy(path.cv[b])} r={15} fill="none" stroke={AQUA} strokeWidth={4} />
        <text x={sx(b)} y={sy(path.cv[b]) - 32} textAnchor="middle" {...mono} fill={AQUA}>{labels.best} £{formatNumber(path.cv[b], "fixed1", lang)}m</text>
      </g>
    </svg>
  );
};

/**
 * The same-sized effect, measured in different units, needs very different weights, so it pays very different penalties.
 * `reveal` shows the raw columns; `scaledT` shows them after scaling.
 */
export const PenaltyScale: React.FC<{
  width: number;
  scaling: { effectOwn: number; effectHouse: number; wOwn: number; wHouse: number; penOwn: number };
  labels: { own: string; house: string; unitOwn: string; unitHouse: string; weight: string; penalty: string; raw: string; scaled: string; tiny: string; perSd: string };
  reveal?: number;
  scaledT?: number;
  lang?: string;
}> = ({ width, scaling, labels, reveal = 1, scaledT = 0, lang = "en" }) => {
  const x0 = 60, x1 = width - 60;
  const rv = clamp01(reveal), st = clamp01(scaledT);
  const maxPen = scaling.penOwn;
  const barW = x1 - x0 - 150;
  const penRaw = [scaling.penOwn, scaling.wHouse ** 2];
  const penScaled = [scaling.effectOwn ** 2, scaling.effectHouse ** 2];
  const rows = [
    { name: labels.own, unit: labels.unitOwn, w: formatNumber(scaling.wOwn, "fixed1", lang), ws: formatNumber(scaling.effectOwn, "fixed1", lang) },
    { name: labels.house, unit: labels.unitHouse, w: scaling.wHouse.toFixed(4), ws: formatNumber(scaling.effectHouse, "fixed1", lang) },
  ];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={x0} y={60} {...mono} fill={st > 0.5 ? AQUA : PEACH}>{st > 0.5 ? labels.scaled : labels.raw}</text>
      {rows.map((r, i) => {
        const y = 140 + i * 250;
        const pen = lerp(penRaw[i], penScaled[i], st);
        const w = (pen / maxPen) * barW;
        return (
          <g key={i} opacity={rv}>
            <text x={x0} y={y} fontFamily={fonts.sans} fontWeight={800} fontSize={fs + 8} fill={colours.text.warm}>{r.name}</text>
            <text x={x0} y={y + 44} {...plain} fill={colours.text.muted} opacity={1 - st}>{labels.weight} {r.w} {r.unit}</text>
            <text x={x0} y={y + 44} {...plain} fill={colours.text.muted} opacity={st}>{labels.weight} {r.ws} {labels.perSd}</text>
            <text x={x0} y={y + 96} {...mono} fill={CORAL}>{labels.penalty}</text>
            <rect x={x0} y={y + 116} width={barW} height={40} rx={8} fill={withAlpha(DUSK, 0.2)} />
            <rect x={x0} y={y + 116} width={Math.max(w, 3)} height={40} rx={8} fill={CORAL} />
            <text x={x0 + Math.max(w, 3) + 14} y={y + 146} {...mono} fontSize={fs + 4} fill={CORAL}>
              {pen < 0.05 ? labels.tiny : formatNumber(pen, "fixed1", lang)}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
