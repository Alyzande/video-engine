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

const path = (vals: readonly number[], sx: (i: number) => number, sy: (v: number) => number, k = vals.length) =>
  vals.slice(0, Math.max(0, k)).map((v, i) => `${i ? "L" : "M"}${sx(i).toFixed(1)},${sy(v).toFixed(1)}`).join("");

const YAxis: React.FC<{ x0: number; x1: number; sy: (v: number) => number; ticks: number[]; lang: string; fmt?: (v: number) => string }> = ({ x0, x1, sy, ticks, lang, fmt }) => (
  <g>
    {ticks.map((v) => (
      <g key={v}>
        <line x1={x0} x2={x1} y1={sy(v)} y2={sy(v)} stroke={GRID} strokeWidth={1.5} />
        <text x={x0 - 12} y={sy(v) + 9} textAnchor="end" {...plain} fill={colours.text.muted}>{fmt ? fmt(v) : formatNumber(v, "int", lang)}</text>
      </g>
    ))}
  </g>
);

/**
 * Three years of daily hires. `reveal` draws the line. `randomT` marks a random choice of test days;
 * `timeT` marks the last months as the test period instead.
 */
export const HireSeries: React.FC<{
  width: number;
  hires: readonly number[];
  dates: readonly string[];
  randomTest?: readonly number[];
  testStart: number;
  labels: { y: string; random: string; randomNote: string; train: string; test: string };
  reveal?: number;
  randomT?: number;
  timeT?: number;
  lang?: string;
}> = ({ width, hires, dates, randomTest = [], testStart, labels, reveal = 1, randomT = 0, timeT = 0, lang = "en" }) => {
  const px0 = 110, px1 = width - 30, py0 = 90, py1 = 440;
  const n = hires.length;
  const sx = (i: number) => px0 + (i / (n - 1)) * (px1 - px0);
  const yMax = 10000;
  const sy = (v: number) => py1 - (Math.min(v, yMax) / yMax) * (py1 - py0);
  const rv = clamp01(reveal), rt = clamp01(randomT), tt = clamp01(timeT);
  const years = dates.map((d, i) => (d.endsWith("-01-01") ? i : -1)).filter((i) => i >= 0);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={px0} y={py0 - 30} {...mono} fill={colours.text.primary}>{labels.y}</text>
      <YAxis x0={px0} x1={px1} sy={sy} ticks={[0, 2500, 5000, 7500, 10000]} lang={lang} />
      {years.map((i) => (
        <g key={i}>
          <line x1={sx(i)} x2={sx(i)} y1={py0} y2={py1} stroke={GRID} strokeWidth={1.5} />
          <text x={sx(i) + 8} y={py1 + 34} {...plain} fill={colours.text.muted}>{dates[i].slice(0, 4)}</text>
        </g>
      ))}
      <path d={path(hires, sx, sy, Math.round(rv * n))} fill="none" stroke={LINE} strokeWidth={1.6} strokeLinejoin="round" />
      {/* random test days */}
      <g opacity={rt * (1 - tt)}>
        {randomTest.map((i) => (
          <line key={i} x1={sx(i)} x2={sx(i)} y1={py1 + 60} y2={py1 + 100} stroke={CORAL} strokeWidth={3} />
        ))}
        <text x={px0} y={py1 + 140} {...mono} fill={CORAL}>{labels.random}</text>
        <text x={px0} y={py1 + 176} {...plain} fill={colours.text.muted}>{labels.randomNote}</text>
      </g>
      {/* time split */}
      <g opacity={tt}>
        <rect x={sx(testStart)} y={py0} width={px1 - sx(testStart)} height={py1 - py0} fill={withAlpha(PEACH, 0.16)} />
        <rect x={px0} y={py1 + 60} width={sx(testStart) - px0 - 4} height={40} rx={6} fill={withAlpha(AQUA, 0.5)} />
        <rect x={sx(testStart)} y={py1 + 60} width={px1 - sx(testStart)} height={40} rx={6} fill={PEACH} />
        <text x={px0 + 16} y={py1 + 89} {...mono} fill="#061A1C">{labels.train}</text>
        <text x={px1} y={py1 + 140} textAnchor="end" {...mono} fill={PEACH}>{labels.test}</text>
      </g>
    </svg>
  );
};

/** The series pulled apart: trend, yearly wave, weekly rhythm and noise. `reveal` runs 0..4, one layer each. */
export const Decompose: React.FC<{
  width: number;
  decomp: { trend: readonly number[]; yearly: readonly number[]; weekly: readonly number[]; noise: readonly number[] };
  labels: { trend: string; yearly: string; weekly: string; noise: string; days: readonly string[]; months: string };
  reveal?: number;
}> = ({ width, decomp, labels, reveal = 4 }) => {
  const x0 = 60, x1 = width - 40, h = 110, gap = 52, top = 40;
  const t = (k: number) => clamp01(reveal - k);
  const panel = (k: number, title: string, col: string, body: React.ReactNode) => {
    const y = top + k * (h + gap);
    return (
      <g key={k} opacity={t(k)} transform={`translate(0, ${(1 - t(k)) * 12})`}>
        <text x={x0} y={y + 4} {...mono} fill={col}>{title}</text>
        <g transform={`translate(0, ${y + 16})`}>{body}</g>
      </g>
    );
  };
  const line = (vals: readonly number[], lo: number, hi: number, col: string, w = 3) => {
    const sx = (i: number) => x0 + (i / (vals.length - 1)) * (x1 - x0);
    const sy = (v: number) => h - 10 - ((v - lo) / (hi - lo)) * (h - 20);
    return <path d={path(vals, sx, sy)} fill="none" stroke={col} strokeWidth={w} strokeLinejoin="round" />;
  };
  const tr = decomp.trend;
  const bw = (x1 - x0 - 300) / 7;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {panel(0, labels.trend, AQUA, line(tr, Math.min(...tr) * 0.95, Math.max(...tr) * 1.05, AQUA, 4))}
      {panel(1, labels.yearly, PEACH, (
        <g>
          {line(decomp.yearly, 0.4, 1.7, PEACH, 4)}
          <text x={x1} y={h + 14} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.months}</text>
        </g>
      ))}
      {panel(2, labels.weekly, LIME, (
        <g>
          {decomp.weekly.map((v, i) => {
            const bh = (v / 1.2) * (h - 30);
            return (
              <g key={i}>
                <rect x={x0 + i * (bw + 8)} y={h - 20 - bh} width={bw} height={bh} rx={4} fill={withAlpha(LIME, i >= 5 ? 0.45 : 0.9)} />
                <text x={x0 + i * (bw + 8) + bw / 2} y={h + 8} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.days[i]}</text>
              </g>
            );
          })}
        </g>
      ))}
      {panel(3, labels.noise, DUSK, line(decomp.noise, 0.6, 1.4, DUSK, 1.2))}
    </svg>
  );
};

/**
 * The test months, zoomed in: actual hires, then each forecast with its average error.
 * `naiveT`, `seasonalT`, `modelT` reveal the three forecasts; `dimT` fades the baselines.
 */
export const ForecastZoom: React.FC<{
  width: number;
  test: { actual: readonly number[]; naive: readonly number[]; seasonal: readonly number[]; model: readonly number[] };
  errs: { naive: number; seasonal: number; model: number };
  labels: { y: string; actual: string; naive: string; seasonal: string; model: string; err: string };
  naiveT?: number;
  seasonalT?: number;
  modelT?: number;
  dimT?: number;
  lang?: string;
}> = ({ width, test, errs, labels, naiveT = 0, seasonalT = 0, modelT = 0, dimT = 0, lang = "en" }) => {
  const px0 = 110, px1 = width - 30, py0 = 70, py1 = 380;
  const n = test.actual.length;
  const sx = (i: number) => px0 + (i / (n - 1)) * (px1 - px0);
  const yMax = 8000;
  const sy = (v: number) => py1 - (Math.min(v, yMax) / yMax) * (py1 - py0);
  const nt = clamp01(naiveT), st = clamp01(seasonalT), mt = clamp01(modelT), dt = clamp01(dimT);
  const row = (y: number, col: string, label: string, err: number, o: number, dash?: string) => (
    <g opacity={o}>
      <line x1={px0} x2={px0 + 44} y1={y - 8} y2={y - 8} stroke={col} strokeWidth={5} strokeDasharray={dash} />
      <text x={px0 + 60} y={y} {...plain} fill={col}>{label}</text>
      <text x={px1} y={y} textAnchor="end" {...mono} fontSize={fs + 4} fill={col}>{labels.err} {formatNumber(err, "int", lang)}</text>
    </g>
  );
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={px0} y={py0 - 26} {...mono} fill={colours.text.primary}>{labels.y}</text>
      <YAxis x0={px0} x1={px1} sy={sy} ticks={[0, 2000, 4000, 6000, 8000]} lang={lang} />
      <path d={path(test.actual, sx, sy)} fill="none" stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
      <path d={path(test.naive, sx, sy, Math.round(nt * n))} fill="none" stroke={DUSK} strokeWidth={3} strokeDasharray="6 6" opacity={1 - 0.75 * dt} />
      <path d={path(test.seasonal, sx, sy, Math.round(st * n))} fill="none" stroke={PEACH} strokeWidth={3} opacity={1 - 0.75 * dt} />
      <path d={path(test.model, sx, sy, Math.round(mt * n))} fill="none" stroke={AQUA} strokeWidth={4} />
      <g>
        <g>
          <line x1={px0} x2={px0 + 44} y1={py1 + 52} y2={py1 + 52} stroke={LINE} strokeWidth={4} />
          <text x={px0 + 60} y={py1 + 60} {...plain} fill={colours.text.primary}>{labels.actual}</text>
        </g>
        {row(py1 + 120, DUSK, labels.naive, errs.naive, clamp01(nt * 3) * (1 - 0.5 * dt), "6 6")}
        {row(py1 + 170, PEACH, labels.seasonal, errs.seasonal, clamp01(st * 3) * (1 - 0.5 * dt))}
        {row(py1 + 220, AQUA, labels.model, errs.model, clamp01(mt * 3))}
      </g>
    </svg>
  );
};

/** A date turned into features: a small table of three days. `reveal` shows the columns one by one. */
export const FeatureTable: React.FC<{
  width: number;
  rows: readonly { date: string; dow: number; month: number; hol: number; temp: number; rain: number; lag7: number; hires: number }[];
  labels: { date: string; dow: string; month: string; hol: string; temp: string; rain: string; lag7: string; hires: string; days: readonly string[]; months: readonly string[]; yes: string; no: string };
  reveal?: number;
  lang?: string;
}> = ({ width, rows, labels, reveal = 1, lang = "en" }) => {
  const cols: { key: string; label: string; val: (r: (typeof rows)[number]) => string; col: string }[] = [
    { key: "date", label: labels.date, val: (r) => r.date.slice(5), col: colours.text.primary },
    { key: "dow", label: labels.dow, val: (r) => labels.days[r.dow], col: AQUA },
    { key: "month", label: labels.month, val: (r) => labels.months[r.month - 1], col: AQUA },
    { key: "hol", label: labels.hol, val: (r) => (r.hol ? labels.yes : labels.no), col: AQUA },
    { key: "temp", label: labels.temp, val: (r) => `${formatNumber(r.temp, "fixed1", lang)}°`, col: PEACH },
    { key: "rain", label: labels.rain, val: (r) => (r.rain ? labels.yes : labels.no), col: PEACH },
    { key: "lag7", label: labels.lag7, val: (r) => formatNumber(r.lag7, "int", lang), col: LIME },
  ];
  const x0 = 40, cw = (width - 80) / cols.length;
  const n = cols.length;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {cols.map((c, k) => {
        const o = clamp01(reveal * n - k);
        return (
          <g key={c.key} opacity={o}>
            {c.label.split("\n").map((l, j) => (
              <text key={j} x={x0 + k * cw + cw / 2} y={60 + j * 30} textAnchor="middle" {...mono} fontSize={fs - 4} fill={c.col}>{l}</text>
            ))}
            {rows.map((r, i) => (
              <text key={i} x={x0 + k * cw + cw / 2} y={160 + i * 60} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.warm}>{c.val(r)}</text>
            ))}
          </g>
        );
      })}
      <line x1={x0} x2={width - x0} y1={110} y2={110} stroke={FRAME} strokeWidth={2} />
    </svg>
  );
};

/** Walk-forward validation through 2025: each row trains up to a cut-off and tests the next month. `reveal` adds rows. */
export const WalkForward: React.FC<{
  width: number;
  folds: readonly { month: number; start: number; end: number; mae: number }[];
  nDays: number;
  labels: { train: string; test: string; err: string; months: readonly string[] };
  reveal?: number;
  lang?: string;
}> = ({ width, folds, nDays, labels, reveal = 1, lang = "en" }) => {
  const x0 = 110, x1 = width - 170, rowH = 44, y0 = 90;
  const sx = (i: number) => x0 + (i / nDays) * (x1 - x0);
  const n = folds.length;
  const maxE = Math.max(...folds.map((f) => f.mae));
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <g>
        <rect x={x0} y={30} width={26} height={22} rx={4} fill={withAlpha(AQUA, 0.5)} />
        <text x={x0 + 38} y={49} {...plain} fill={AQUA}>{labels.train}</text>
        <rect x={x0 + 240} y={30} width={26} height={22} rx={4} fill={PEACH} />
        <text x={x0 + 278} y={49} {...plain} fill={PEACH}>{labels.test}</text>
        <text x={width - 30} y={49} textAnchor="end" {...plain} fill={colours.text.muted}>{labels.err}</text>
      </g>
      {folds.map((f, i) => {
        const o = clamp01(reveal * n - i);
        const y = y0 + i * rowH;
        return (
          <g key={i} opacity={o}>
            <text x={x0 - 14} y={y + 24} textAnchor="end" {...plain} fontSize={fs - 2} fill={colours.text.muted}>{labels.months[f.month - 1]}</text>
            <rect x={x0} y={y + 6} width={sx(f.start) - x0 - 2} height={24} rx={4} fill={withAlpha(AQUA, 0.45)} />
            <rect x={sx(f.start)} y={y + 6} width={Math.max(sx(f.end) - sx(f.start), 4)} height={24} rx={4} fill={PEACH} />
            <rect x={width - 160} y={y + 8} width={(f.mae / maxE) * 70} height={20} rx={4} fill={withAlpha(CORAL, 0.7)} />
            <text x={width - 30} y={y + 26} textAnchor="end" {...mono} fontSize={fs - 2} fill={colours.text.warm}>{formatNumber(f.mae, "int", lang)}</text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Looking further ahead: recent hires, then a forecast whose 80% range widens with the horizon (`fanT`).
 * Then a week of snow nobody predicted (`snowT`): expected vs actual.
 */
export const FanChart: React.FC<{
  width: number;
  hires: readonly number[];
  testStart: number;
  model: readonly number[];
  fan: readonly { h: number; lo: number; hi: number }[];
  snow: { start: number; end: number; from: number; actual: readonly number[]; pred: readonly number[] };
  labels: { y: string; past: string; forecast: string; range: string; snowTitle: string; expected: string; actual: string; snow: string; ahead: string };
  fanT?: number;
  snowT?: number;
  lang?: string;
}> = ({ width, hires, testStart, model, fan, snow, labels, fanT = 0, snowT = 0, lang = "en" }) => {
  const px0 = 110, px1 = width - 30, py0 = 80, py1 = 420;
  const past = 28, H = fan.length;
  const yMax = 8000;
  const sy = (v: number) => py1 - (Math.min(Math.max(v, 0), yMax) / yMax) * (py1 - py0);
  const ft = clamp01(fanT), st = clamp01(snowT);
  // fan view
  const total = past + H;
  const sxF = (i: number) => px0 + (i / (total - 1)) * (px1 - px0);
  const hist = hires.slice(testStart - past, testStart);
  const k = Math.round(ft * H);
  const centre = model.slice(0, H);
  const up = fan.slice(0, k).map((f, i) => `${sxF(past + i).toFixed(1)},${sy(centre[i] * (1 + f.hi)).toFixed(1)}`);
  const lo = fan.slice(0, k).map((f, i) => `${sxF(past + i).toFixed(1)},${sy(centre[i] * (1 + f.lo)).toFixed(1)}`).reverse();
  // snow view
  const m = snow.actual.length;
  const sxS = (i: number) => px0 + (i / (m - 1)) * (px1 - px0);
  const s0 = snow.start - snow.from, s1 = snow.end - snow.from;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={px0} y={py0 - 30} {...mono} fill={colours.text.primary}>{labels.y}</text>
      <YAxis x0={px0} x1={px1} sy={sy} ticks={[0, 2000, 4000, 6000, 8000]} lang={lang} />
      <g opacity={1 - st}>
        <path d={path(hist, (i) => sxF(i), sy)} fill="none" stroke={LINE} strokeWidth={3} />
        {k > 1 && <polygon points={[...up, ...lo].join(" ")} fill={withAlpha(AQUA, 0.25)} />}
        <path d={path(centre, (i) => sxF(past + i), sy, k)} fill="none" stroke={AQUA} strokeWidth={4} />
        <line x1={sxF(past - 0.5)} x2={sxF(past - 0.5)} y1={py0} y2={py1} stroke={PEACH} strokeWidth={2} strokeDasharray="6 6" />
        <text x={sxF(past / 2)} y={py1 + 40} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.past}</text>
        <text x={sxF(past + H / 2)} y={py1 + 40} textAnchor="middle" {...plain} fill={AQUA}>{labels.ahead}</text>
        <g opacity={clamp01(ft * 2 - 0.5)}>
          <rect x={px0} y={py1 + 80} width={40} height={24} fill={withAlpha(AQUA, 0.3)} />
          <text x={px0 + 54} y={py1 + 100} {...plain} fill={AQUA}>{labels.range}</text>
        </g>
      </g>
      <g opacity={st}>
        <rect x={sxS(s0 - 0.5)} y={py0} width={sxS(s1 - 0.5) - sxS(s0 - 0.5)} height={py1 - py0} fill={withAlpha(DUSK, 0.18)} />
        <text x={(sxS(s0) + sxS(s1 - 1)) / 2} y={py0 + 34} textAnchor="middle" {...mono} fill={DUSK}>{labels.snow}</text>
        <path d={path(snow.pred, sxS, sy)} fill="none" stroke={AQUA} strokeWidth={4} strokeDasharray="8 6" />
        <path d={path(snow.actual, sxS, sy)} fill="none" stroke={CORAL} strokeWidth={4} />
        <text x={px0} y={py1 + 50} {...mono} fill={colours.text.primary}>{labels.snowTitle}</text>
        <line x1={px0} x2={px0 + 44} y1={py1 + 92} y2={py1 + 92} stroke={AQUA} strokeWidth={4} strokeDasharray="8 6" />
        <text x={px0 + 60} y={py1 + 100} {...plain} fill={AQUA}>{labels.expected}</text>
        <line x1={px0 + 360} x2={px0 + 404} y1={py1 + 92} y2={py1 + 92} stroke={CORAL} strokeWidth={4} />
        <text x={px0 + 420} y={py1 + 100} {...plain} fill={CORAL}>{labels.actual}</text>
      </g>
    </svg>
  );
};
