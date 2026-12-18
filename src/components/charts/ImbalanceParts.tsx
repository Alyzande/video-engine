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

/**
 * A stretch of track sections as a grid: `faultT` marks the faulty ones, `lazyT` lays a "fine" verdict over every
 * section (the lazy model), so the faults it misses stand out.
 */
export const SectionGrid: React.FC<{
  width: number;
  stretch: readonly number[];
  cols?: number;
  labels: { caption: string; fault: string; lazy: string };
  reveal?: number;
  faultT?: number;
  lazyT?: number;
}> = ({ width, stretch, cols = 40, labels, reveal = 1, faultT = 0, lazyT = 0 }) => {
  const rows = Math.ceil(stretch.length / cols);
  const cell = Math.floor((width - 80) / cols);
  const x0 = (width - cell * cols) / 2, y0 = 100;
  const shown = Math.round(clamp01(reveal) * stretch.length);
  const ft = clamp01(faultT), lt = clamp01(lazyT);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {stretch.slice(0, shown).map((f, k) => {
        const x = x0 + (k % cols) * cell, y = y0 + Math.floor(k / cols) * cell;
        return (
          <g key={k}>
            <rect x={x + 1.5} y={y + 1.5} width={cell - 3} height={cell - 3} rx={3} fill={withAlpha(DUSK, 0.35)} />
            {f === 1 && ft > 0 && <rect x={x + 1.5} y={y + 1.5} width={cell - 3} height={cell - 3} rx={3} fill={CORAL} opacity={ft} />}
            {lt > 0 && <rect x={x + 1.5} y={y + 1.5} width={cell - 3} height={cell - 3} rx={3} fill={withAlpha(AQUA, 0.45 * lt)} />}
            {f === 1 && lt > 0 && <rect x={x - 1} y={y - 1} width={cell + 2} height={cell + 2} rx={4} fill="none" stroke={CORAL} strokeWidth={3} opacity={lt} />}
          </g>
        );
      })}
      <text x={x0} y={y0 + rows * cell + 46} {...plain} fill={colours.text.muted} opacity={clamp01(reveal * 2)}>{labels.caption}</text>
      <g opacity={ft * (1 - lt)}>
        <rect x={x0 + cols * cell - 230} y={y0 + rows * cell + 28} width={22} height={22} rx={3} fill={CORAL} />
        <text x={x0 + cols * cell} y={y0 + rows * cell + 46} textAnchor="end" {...mono} fill={CORAL}>{labels.fault}</text>
      </g>
      <text x={x0 + cols * cell} y={y0 + rows * cell + 46} textAnchor="end" {...mono} fill={AQUA} opacity={lt}>{labels.lazy}</text>
    </svg>
  );
};

type M = { recall: number; precision: number; accuracy: number };

/**
 * Recall, precision and accuracy for two models side by side. `reveal` shows the first model; `afterT` grows the second.
 */
export const MetricBars: React.FC<{
  width: number;
  before: M;
  after: M;
  labels: { before: string; after: string; recall: string; precision: string; accuracy: string };
  reveal?: number;
  afterT?: number;
  lang?: string;
}> = ({ width, before, after, labels, reveal = 1, afterT = 0, lang = "en" }) => {
  const x0 = 60, x1 = width - 160, bh = 36;
  const sx = (v: number) => x0 + v * (x1 - x0);
  const rows: { key: keyof M; label: string; fmt: string }[] = [
    { key: "recall", label: labels.recall, fmt: "percent0" },
    { key: "precision", label: labels.precision, fmt: "percent0" },
    { key: "accuracy", label: labels.accuracy, fmt: "percent1" },
  ];
  const rt = clamp01(reveal), at = clamp01(afterT);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <rect x={x0} y={84} width={30} height={20} rx={4} fill={DUSK} opacity={rt} />
      <text x={x0 + 42} y={102} {...mono} fill={DUSK} opacity={rt}>{labels.before}</text>
      <rect x={x0 + 360} y={84} width={30} height={20} rx={4} fill={AQUA} opacity={at} />
      <text x={x0 + 402} y={102} {...mono} fill={AQUA} opacity={at}>{labels.after}</text>
      {rows.map((r, i) => {
        const y = 170 + i * 175;
        const b = before[r.key], a = after[r.key];
        return (
          <g key={r.key}>
            <text x={x0} y={y} {...mono} fill={colours.text.primary}>{r.label}</text>
            <rect x={x0} y={y + 18} width={(sx(b) - x0) * rt} height={bh} rx={6} fill={DUSK} />
            <text x={x0 + (sx(b) - x0) * rt + 12} y={y + 18 + bh / 2 + 9} {...mono} fill={DUSK} opacity={rt}>{formatNumber(b, r.fmt, lang)}</text>
            <rect x={x0} y={y + 64} width={(sx(a) - x0) * at} height={bh} rx={6} fill={AQUA} />
            <text x={x0 + (sx(a) - x0) * at + 12} y={y + 64 + bh / 2 + 9} {...mono} fill={AQUA} opacity={at}>{formatNumber(a, r.fmt, lang)}</text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Faults per part in an ordinary 5-part split and a stratified one (`stratT`); `scoreT` adds the reweighted model's
 * average score against the real share of faults.
 */
export const SplitCompare: React.FC<{
  width: number;
  plain: readonly number[];
  stratified: readonly number[];
  meanScore: number;
  rate: number;
  labels: { plain: string; stratified: string; part: string; none: string; score: string; real: string };
  reveal?: number;
  stratT?: number;
  scoreT?: number;
  lang?: string;
}> = ({ width, plain: pl, stratified, meanScore, rate, labels, reveal = 1, stratT = 0, scoreT = 0, lang = "en" }) => {
  const n = pl.length, gap = 18, bw = (width - 120 - gap * (n - 1)) / n, bh = 110;
  const row = (counts: readonly number[], y: number, title: string, o: number, colour: string) => (
    <g opacity={o}>
      <text x={60} y={y - 18} {...mono} fill={colour}>{title}</text>
      {counts.map((c, i) => {
        const x = 60 + i * (bw + gap);
        const empty = c === 0;
        return (
          <g key={i}>
            <rect x={x} y={y} width={bw} height={bh} rx={10} fill={withAlpha(empty ? CORAL : DUSK, 0.1)} stroke={empty ? CORAL : withAlpha(DUSK, 0.6)} strokeWidth={empty ? 3 : 2} />
            <text x={x + bw / 2} y={y + 30} textAnchor="middle" {...plain} fill={colours.text.muted}>{`${labels.part} ${i + 1}`}</text>
            {Array.from({ length: c }, (_, k) => (
              <circle key={k} cx={x + bw / 2 + (k - (c - 1) / 2) * 30} cy={y + 72} r={11} fill={CORAL} />
            ))}
            {empty && <text x={x + bw / 2} y={y + 80} textAnchor="middle" {...mono} fill={CORAL}>{labels.none}</text>}
          </g>
        );
      })}
    </g>
  );
  const st = clamp01(scoreT);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {row(pl, 110, labels.plain, clamp01(reveal), CORAL)}
      {row(stratified, 310, labels.stratified, clamp01(stratT), AQUA)}
      <g opacity={st}>
        <text x={60} y={520} {...plain} fill={colours.text.muted}>{labels.score}</text>
        <text x={width - 60} y={520} textAnchor="end" {...mono} fontSize={fs + 8} fill={PEACH}>{formatNumber(meanScore, "percent0", lang)}</text>
        <text x={60} y={580} {...plain} fill={colours.text.muted}>{labels.real}</text>
        <text x={width - 60} y={580} textAnchor="end" {...mono} fontSize={fs + 8} fill={LIME}>{formatNumber(rate, "percent1", lang)}</text>
      </g>
    </svg>
  );
};
