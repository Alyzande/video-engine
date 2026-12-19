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
const LINE = "rgba(230,246,245,0.85)";
const INK = "#061A1C";

const COL = { A: AQUA, B: PEACH } as const;
type Model = "A" | "B";

const pct = (v: number, lang: string) => formatNumber(v, "percent0", lang);

/** Predicted (across) against actual (up) hours, with the diagonal of perfect estimates. */
export const JobScatter: React.FC<{
  width: number;
  actual: readonly number[];
  predA: readonly number[];
  predB: readonly number[];
  example: { actual: number; predA: number };
  labels: { card: string; est: string; hours: string; x: string; y: string; a: string; b: string; perfect: string };
  cardT?: number;
  aT?: number;
  bT?: number;
  sticksT?: number;
  lang?: string;
}> = ({ width, actual, predA, predB, example, labels, cardT = 1, aT = 1, bT = 1, sticksT = 0, lang = "en" }) => {
  const px0 = 110, px1 = width - 40, py0 = 190, py1 = 600;
  const max = 16;
  const sx = (v: number) => px0 + (Math.min(v, max) / max) * (px1 - px0);
  const sy = (v: number) => py1 - (Math.min(v, max) / max) * (py1 - py0);
  const ct = clamp01(cardT), at = clamp01(aT), bt = clamp01(bT), st = clamp01(sticksT);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <g opacity={ct}>
        <rect x={40} y={20} width={width - 80} height={100} rx={18} fill="rgba(230,246,245,0.06)" stroke={FRAME} strokeWidth={1.5} />
        <text x={70} y={64} {...mono} fill={colours.text.primary}>{labels.card}</text>
        <text x={70} y={100} {...plain} fill={colours.text.muted}>
          {labels.est} <tspan fill={AQUA} fontWeight={700}>{formatNumber(example.predA, "fixed1", lang)} {labels.hours}</tspan>
        </text>
      </g>
      {[0, 4, 8, 12, 16].map((v) => (
        <g key={v}>
          <line x1={px0} x2={px1} y1={sy(v)} y2={sy(v)} stroke={GRID} strokeWidth={1.5} />
          <text x={px0 - 14} y={sy(v) + 9} textAnchor="end" {...plain} fill={colours.text.muted}>{v}</text>
          <text x={sx(v)} y={py1 + 36} textAnchor="middle" {...plain} fill={colours.text.muted}>{v}</text>
        </g>
      ))}
      <text x={px0} y={py0 - 22} {...mono} fill={colours.text.primary}>{labels.y}</text>
      <text x={px1} y={py1 + 76} textAnchor="end" {...plain} fill={colours.text.muted}>{labels.x}</text>
      <line x1={sx(0)} y1={sy(0)} x2={sx(max)} y2={sy(max)} stroke={LINE} strokeWidth={2} strokeDasharray="8 8" />
      <text x={sx(14.6)} y={sy(15.4)} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.perfect}</text>
      {actual.map((a, i) => (
        <line key={`s${i}`} x1={sx(predA[i])} x2={sx(predA[i])} y1={sy(predA[i])} y2={sy(a)} stroke={a > predA[i] ? CORAL : AQUA} strokeWidth={2} opacity={st * 0.8} />
      ))}
      {actual.map((a, i) => (
        <circle key={`b${i}`} cx={sx(predB[i])} cy={sy(a)} r={5} fill={withAlpha(PEACH, 0.7)} opacity={bt * (1 - st)} />
      ))}
      {actual.map((a, i) => (
        <circle key={`a${i}`} cx={sx(predA[i])} cy={sy(a)} r={5} fill={withAlpha(AQUA, 0.75)} opacity={at} />
      ))}
      <g opacity={Math.max(at, bt) * (1 - st)}>
        <circle cx={px0 + 20} cy={py0 + 20} r={8} fill={AQUA} opacity={at} />
        <text x={px0 + 38} y={py0 + 29} {...plain} fill={AQUA} opacity={at}>{labels.a}</text>
        <circle cx={px0 + 260} cy={py0 + 20} r={8} fill={PEACH} opacity={bt} />
        <text x={px0 + 278} y={py0 + 29} {...plain} fill={PEACH} opacity={bt}>{labels.b}</text>
      </g>
    </svg>
  );
};

/**
 * Model A's errors as sticks from a zero line, one per job. `absT` flips the negative ones up, then the
 * average size (MAE) is marked; before that the plain average (near zero) is marked.
 */
export const ErrorStrip: React.FC<{
  width: number;
  actual: readonly number[];
  pred: readonly number[];
  meanMin: number;
  maeMin: number;
  labels: { title: string; over: string; under: string; mean: string; mae: string; min: string };
  absT?: number;
  meanT?: number;
  lang?: string;
}> = ({ width, actual, pred, meanMin, maeMin, labels, absT = 0, meanT = 0, lang = "en" }) => {
  const x0 = 60, x1 = width - 40, mid = 340, scale = 70; // px per hour
  const n = actual.length;
  const e = actual.map((a, i) => a - pred[i]);
  const bw = (x1 - x0) / n;
  const t = clamp01(absT), mt = clamp01(meanT);
  const base = mid + t * 160;
  const mae = maeMin / 60, mean = meanMin / 60;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={x0} y={50} {...mono} fill={colours.text.primary}>{labels.title}</text>
      <text x={x0} y={100} {...plain} fill={CORAL} opacity={1 - t}>▲ {labels.over}</text>
      <text x={x1} y={100} textAnchor="end" {...plain} fill={AQUA} opacity={1 - t}>{labels.under} ▼</text>
      <line x1={x0} x2={x1} y1={base} y2={base} stroke={LINE} strokeWidth={2} />
      {e.map((v, i) => {
        const h = Math.max(1, Math.abs(v) * scale);
        const y = v >= 0 ? base - h : base - h * t;
        return <rect key={i} x={x0 + i * bw + 1} y={y} width={Math.max(1.5, bw - 2)} height={h} fill={v >= 0 ? CORAL : AQUA} opacity={0.85} />;
      })}
      <g opacity={mt * (1 - t)}>
        <line x1={x0} x2={x1} y1={base - mean * scale} y2={base - mean * scale} stroke={LIME} strokeWidth={4} />
        <text x={x0} y={mid + 260} {...mono} fill={LIME}>{labels.mean} {meanMin} {labels.min}</text>
      </g>
      <g opacity={t}>
        <line x1={x0} x2={x1} y1={base - mae * scale} y2={base - mae * scale} stroke={LIME} strokeWidth={4} />
        <text x={x0} y={base + 56} {...mono} fill={LIME}>{labels.mae} {formatNumber(maeMin, "int", lang)} {labels.min}</text>
      </g>
    </svg>
  );
};

/** Each error as a square (side = size of the miss), largest first, for both models; MAE and RMSE beside. */
export const SquareView: React.FC<{
  width: number;
  actual: readonly number[];
  predA: readonly number[];
  predB: readonly number[];
  stats: { maeA: number; maeB: number; rmseA: number; rmseB: number };
  labels: { a: string; b: string; mae: string; rmse: string; min: string };
  squareT?: number;
  rmseT?: number;
  lang?: string;
}> = ({ width, actual, predA, predB, stats, labels, squareT = 0, rmseT = 0, lang = "en" }) => {
  const st = clamp01(squareT), rt = clamp01(rmseT);
  const unit = 26; // px per hour of error
  const row = (pred: readonly number[], y: number, col: string) => {
    const e = actual.map((a, i) => Math.abs(a - pred[i])).sort((p, q) => q - p);
    let x = 40;
    const out: React.ReactNode[] = [];
    for (let i = 0; i < e.length; i++) {
      const s = Math.max(3, e[i] * unit * (0.25 + 0.75 * st));
      if (x + s > width - 40) break;
      out.push(<rect key={i} x={x} y={y - s} width={s} height={s} fill={withAlpha(col, 0.35 + 0.4 * st)} stroke={col} strokeWidth={1} />);
      x += s + 3;
    }
    return out;
  };
  const block = (m: Model, y: number) => (
    <g>
      <text x={40} y={y - 190} {...mono} fill={COL[m]}>{m === "A" ? labels.a : labels.b}</text>
      {row(m === "A" ? predA : predB, y, COL[m])}
      <text x={40} y={y + 44} {...plain} fill={colours.text.muted}>
        {labels.mae} <tspan fill={colours.text.primary} fontWeight={700}>{formatNumber(m === "A" ? stats.maeA : stats.maeB, "int", lang)} {labels.min}</tspan>
      </text>
      <text x={width - 40} y={y + 44} textAnchor="end" {...plain} fill={colours.text.muted} opacity={rt}>
        {labels.rmse} <tspan fill={m === "B" ? CORAL : colours.text.primary} fontWeight={700}>{formatNumber(m === "A" ? stats.rmseA : stats.rmseB, "int", lang)} {labels.min}</tspan>
      </text>
    </g>
  );
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {block("A", 270)}
      {block("B", 600)}
    </svg>
  );
};

/** Percentage error against job length: small jobs get big percentages. */
export const MapeView: React.FC<{
  width: number;
  actual: readonly number[];
  pred: readonly number[];
  smallJob: { i: number; actual: number; err: number; pct: number };
  mape: number;
  labels: { title: string; x: string; mape: string; small: string; hours: string; min: string };
  reveal?: number;
  lang?: string;
}> = ({ width, actual, pred, smallJob, mape, labels, reveal = 1, lang = "en" }) => {
  const px0 = 110, px1 = width - 40, py0 = 110, py1 = 520;
  const sx = (v: number) => px0 + (Math.min(v, 16) / 16) * (px1 - px0);
  const sy = (v: number) => py1 - (Math.min(v, 0.5) / 0.5) * (py1 - py0);
  const rv = clamp01(reveal);
  const sj = smallJob;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={px0} y={50} {...mono} fill={colours.text.primary}>{labels.title}</text>
      {[0, 0.1, 0.2, 0.3, 0.4, 0.5].map((v) => (
        <g key={v}>
          <line x1={px0} x2={px1} y1={sy(v)} y2={sy(v)} stroke={GRID} strokeWidth={1.5} />
          <text x={px0 - 14} y={sy(v) + 9} textAnchor="end" {...plain} fill={colours.text.muted}>{pct(v, lang)}</text>
        </g>
      ))}
      {[0, 4, 8, 12, 16].map((v) => (
        <text key={v} x={sx(v)} y={py1 + 36} textAnchor="middle" {...plain} fill={colours.text.muted}>{v}</text>
      ))}
      <text x={px1} y={py1 + 76} textAnchor="end" {...plain} fill={colours.text.muted}>{labels.x}</text>
      {actual.map((a, i) => {
        const p = Math.abs(a - pred[i]) / a;
        return <circle key={i} cx={sx(a)} cy={sy(p)} r={i === sj.i ? 10 : 5} fill={i === sj.i ? CORAL : withAlpha(AQUA, 0.7)} opacity={rv} />;
      })}
      <line x1={px0} x2={px1} y1={sy(mape)} y2={sy(mape)} stroke={LIME} strokeWidth={3} strokeDasharray="10 6" opacity={rv} />
      <text x={px1} y={sy(mape) - 14} textAnchor="end" {...mono} fill={LIME} opacity={rv}>{labels.mape} {pct(mape, lang)}</text>
      <g opacity={rv}>
        <line x1={sx(sj.actual)} y1={sy(sj.pct) - 12} x2={sx(sj.actual) + 30} y2={sy(0.47) + 10} stroke={CORAL} strokeWidth={2} />
        <text x={sx(sj.actual) + 36} y={sy(0.47) + 8} {...plain} fill={CORAL}>
          {labels.small.replace("{h}", formatNumber(sj.actual, "fixed1", lang)).replace("{m}", String(Math.round(Math.abs(sj.err) * 60))).replace("{p}", pct(sj.pct, lang))}
        </text>
      </g>
    </svg>
  );
};

/** R²: errors when always guessing the average, beside the model's errors; a bar fills to R². */
export const R2View: React.FC<{
  width: number;
  actual: readonly number[];
  pred: readonly number[];
  r2: number;
  labels: { base: string; model: string; r2: string; zero: string; one: string };
  modelT?: number;
  barT?: number;
  lang?: string;
}> = ({ width, actual, pred, r2, labels, modelT = 0, barT = 0, lang = "en" }) => {
  const n = actual.length;
  const mean = actual.reduce((a, b) => a + b, 0) / n;
  const x0 = 60, x1 = width - 40, bw = (x1 - x0) / n, scale = 22;
  const strip = (vals: number[], mid: number, col: string, t: number) => (
    <g opacity={t}>
      <line x1={x0} x2={x1} y1={mid} y2={mid} stroke={LINE} strokeWidth={1.5} />
      {vals.map((v, i) => (
        <rect key={i} x={x0 + i * bw + 1} y={v >= 0 ? mid - v * scale : mid} width={Math.max(1.5, bw - 2)} height={Math.max(1, Math.abs(v) * scale)} fill={col} opacity={0.85} />
      ))}
    </g>
  );
  const mt = clamp01(modelT), bt = clamp01(barT);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={x0} y={44} {...mono} fill={DUSK}>{labels.base}</text>
      {strip(actual.map((a) => a - mean), 210, DUSK, 1)}
      <text x={x0} y={386} {...mono} fill={AQUA} opacity={mt}>{labels.model}</text>
      {strip(actual.map((a, i) => a - pred[i]), 480, AQUA, mt)}
      <g opacity={bt}>
        <text x={x0} y={600} {...mono} fill={colours.text.primary}>{labels.r2}</text>
        <rect x={x0 + 150} y={576} width={x1 - x0 - 300} height={30} rx={8} fill="rgba(230,246,245,0.1)" />
        <rect x={x0 + 150} y={576} width={(x1 - x0 - 300) * Math.max(0, r2) * bt} height={30} rx={8} fill={LIME} />
        <text x={x1 - 130} y={600} {...mono} fill={LIME}>{formatNumber(r2, "fixed2", lang)}</text>
        <text x={x0 + 150} y={646} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.zero}</text>
        <text x={x1 - 150} y={646} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.one}</text>
      </g>
    </svg>
  );
};

/** All four measures for both models, the better one marked; `pickT` highlights the RMSE row. */
export const Scoreboard: React.FC<{
  width: number;
  a: { mae: number; rmse: number; mape: number; r2: number };
  b: { mae: number; rmse: number; mape: number; r2: number };
  labels: { measure: string; a: string; b: string; mae: string; rmse: string; mape: string; r2: string; min: string; pick: string };
  reveal?: number;
  pickT?: number;
  lang?: string;
}> = ({ width, a, b, labels, reveal = 1, pickT = 0, lang = "en" }) => {
  const rows: { k: string; va: string; vb: string; aWins: boolean }[] = [
    { k: labels.mae, va: `${Math.round(a.mae * 60)} ${labels.min}`, vb: `${Math.round(b.mae * 60)} ${labels.min}`, aWins: a.mae < b.mae },
    { k: labels.rmse, va: `${Math.round(a.rmse * 60)} ${labels.min}`, vb: `${Math.round(b.rmse * 60)} ${labels.min}`, aWins: a.rmse < b.rmse },
    { k: labels.mape, va: pct(a.mape, lang), vb: pct(b.mape, lang), aWins: a.mape < b.mape },
    { k: labels.r2, va: formatNumber(a.r2, "fixed2", lang), vb: formatNumber(b.r2, "fixed2", lang), aWins: a.r2 > b.r2 },
  ];
  const cA = 520, cB = 760, top = 120, rh = 100;
  const rv = clamp01(reveal), pt = clamp01(pickT);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={60} y={top - 40} {...mono} fill={colours.text.muted}>{labels.measure}</text>
      <text x={cA} y={top - 40} textAnchor="middle" {...mono} fill={AQUA}>{labels.a}</text>
      <text x={cB} y={top - 40} textAnchor="middle" {...mono} fill={PEACH}>{labels.b}</text>
      {rows.map((r, i) => {
        const y = top + i * rh;
        const o = clamp01(rv * rows.length - i);
        const hl = i === 1 ? pt : 0;
        return (
          <g key={r.k} opacity={o * (1 - 0.6 * pt * (i === 1 ? 0 : 1))}>
            <rect x={40} y={y} width={width - 80} height={rh - 16} rx={14} fill={hl ? withAlpha(LIME, 0.15 * hl) : "rgba(230,246,245,0.04)"} stroke={hl ? LIME : "none"} strokeWidth={2} />
            <text x={70} y={y + 54} {...mono} fill={colours.text.primary}>{r.k}</text>
            <rect x={(r.aWins ? cA : cB) - 100} y={y + 14} width={200} height={56} rx={10} fill={withAlpha(r.aWins ? AQUA : PEACH, 0.22)} />
            <text x={cA} y={y + 54} textAnchor="middle" {...mono} fill={r.aWins ? AQUA : colours.text.muted}>{r.va}</text>
            <text x={cB} y={y + 54} textAnchor="middle" {...mono} fill={!r.aWins ? PEACH : colours.text.muted}>{r.vb}</text>
          </g>
        );
      })}
      <text x={width / 2} y={top + 4 * rh + 50} textAnchor="middle" {...mono} fill={LIME} opacity={pt}>{labels.pick}</text>
    </svg>
  );
};

/** Model A's errors against job length: past 9 hours they sit mostly above zero (underestimates). */
export const ResidualView: React.FC<{
  width: number;
  actual: readonly number[];
  pred: readonly number[];
  biasFrom: number;
  bigUnder: { n: number; under: number; meanErrMin: number };
  maeBase: number;
  maeA: number;
  labels: { title: string; x: string; over: string; big: string; base: string; model: string; min: string };
  bigT?: number;
  baseT?: number;
  lang?: string;
}> = ({ width, actual, pred, biasFrom, bigUnder, maeBase, maeA, labels, bigT = 0, baseT = 0, lang = "en" }) => {
  const px0 = 110, px1 = width - 40, py0 = 100, py1 = 440, mid = (py0 + py1) / 2;
  const sx = (v: number) => px0 + (Math.min(v, 16) / 16) * (px1 - px0);
  const sy = (v: number) => mid - (Math.max(-3, Math.min(3, v)) / 3) * ((py1 - py0) / 2);
  const gt = clamp01(bigT), bt = clamp01(baseT);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={px0} y={50} {...mono} fill={colours.text.primary}>{labels.title}</text>
      {[-3, -2, -1, 0, 1, 2, 3].map((v) => (
        <g key={v}>
          <line x1={px0} x2={px1} y1={sy(v)} y2={sy(v)} stroke={v === 0 ? LINE : GRID} strokeWidth={v === 0 ? 2 : 1.5} />
          <text x={px0 - 14} y={sy(v) + 9} textAnchor="end" {...plain} fill={colours.text.muted}>{v > 0 ? `+${v}` : v}</text>
        </g>
      ))}
      {[0, 4, 8, 12, 16].map((v) => (
        <text key={v} x={sx(v)} y={py1 + 36} textAnchor="middle" {...plain} fill={colours.text.muted}>{v}</text>
      ))}
      <text x={px1} y={py1 + 72} textAnchor="end" {...plain} fill={colours.text.muted}>{labels.x}</text>
      <text x={px0 + 10} y={py0 + 26} {...plain} fontSize={fs - 4} fill={CORAL}>{labels.over}</text>
      <rect x={sx(biasFrom)} y={py0} width={px1 - sx(biasFrom)} height={py1 - py0} fill={withAlpha(CORAL, 0.1)} opacity={gt} />
      {actual.map((a, i) => {
        const e = a - pred[i];
        const big = a > biasFrom;
        return <circle key={i} cx={sx(a)} cy={sy(e)} r={big ? 7 : 5} fill={big ? withAlpha(CORAL, 0.6 + 0.4 * gt) : withAlpha(AQUA, 0.7)} />;
      })}
      <text x={px1} y={py0 - 14} textAnchor="end" {...mono} fill={CORAL} opacity={gt}>
        {labels.big.replace("{k}", String(bigUnder.under)).replace("{n}", String(bigUnder.n))}
      </text>
      <g opacity={bt}>
        <rect x={40} y={540} width={width - 80} height={120} rx={16} fill="rgba(230,246,245,0.05)" stroke={FRAME} strokeWidth={1.5} />
        <text x={70} y={588} {...plain} fill={colours.text.muted}>{labels.base}</text>
        <text x={width - 70} y={588} textAnchor="end" {...mono} fill={DUSK}>{formatNumber(maeBase, "int", lang)} {labels.min}</text>
        <text x={70} y={632} {...plain} fill={colours.text.muted}>{labels.model}</text>
        <text x={width - 70} y={632} textAnchor="end" {...mono} fill={AQUA}>{formatNumber(maeA, "int", lang)} {labels.min}</text>
      </g>
    </svg>
  );
};
