import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01 } from "./scale";

const ON = series[0].colour; // on time: aqua
const LATE = series[1].colour; // delayed: coral
const fs = type.minimum;

/** A departures board: one row per flight, with its status revealed by `statusT`. */
export const FlightBoard: React.FC<{
  width: number;
  height: number;
  rows: readonly { hour: number; wind: number; busy: number; delayed: number }[];
  headers: { time: string; wind: string; busy: string; status: string };
  status: readonly string[]; // [on time, delayed]
  windUnit?: string;
  reveal?: number;
  statusT?: number;
  lang?: string;
}> = ({ width, height, rows, headers, status, windUnit = "km/h", reveal = 1, statusT = 0, lang = "en" }) => {
  const top = 96, rowH = Math.min(74, (height - top - 30) / (rows.length + 1));
  const cols = [70, 250, 440, 700].map((x) => (x / 936) * width);
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      <g fontFamily={fonts.mono} fontSize={fs} fontWeight={700} fill={series[3].colour} opacity={clamp01(reveal * 4)} letterSpacing="0.08em">
        {[headers.time, headers.wind, headers.busy, headers.status].map((h, i) => <text key={i} x={cols[i]} y={top + 30}>{h}</text>)}
        <line x1={40} x2={width - 40} y1={top + 48} y2={top + 48} stroke={withAlpha(series[3].colour, 0.5)} strokeWidth={2} />
      </g>
      {rows.map((r, i) => {
        const t = clamp01(reveal * (rows.length + 2) - i - 1);
        const st = clamp01(statusT * (rows.length + 1) - i);
        const y = top + 48 + (i + 1) * rowH;
        const c = r.delayed ? LATE : ON;
        return (
          <g key={i} opacity={t} fontFamily={fonts.mono} fontSize={fs + 4} fill={colours.text.primary}>
            <rect x={40} y={y - rowH + 10} width={width - 80} height={rowH - 12} rx={8} fill={withAlpha(colours.text.primary, i % 2 ? 0.02 : 0.05)} />
            <text x={cols[0]} y={y - rowH / 2 + 14}>{`${String(r.hour).padStart(2, "0")}:00`}</text>
            <text x={cols[1]} y={y - rowH / 2 + 14}>{`${formatNumber(r.wind, "int", lang)} ${windUnit}`}</text>
            <text x={cols[2]} y={y - rowH / 2 + 14}>{formatNumber(r.busy, "int", lang)}</text>
            <text x={cols[3]} y={y - rowH / 2 + 14} fill={c} fontWeight={700} opacity={st}>{status[r.delayed]}</text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Bootstrapping, illustrated: a row of numbered rows, then bags of the same size drawn with
 * replacement (repeats highlighted) and the rows each bag left out. `bagT` fills the bags one after
 * another; `oobT` shows what was left out; `testT` lights the left-out rows as a free test set.
 */
export const BootstrapBags: React.FC<{
  width: number;
  height: number;
  nRows: number;
  bags: readonly (readonly number[])[];
  outOfBag: readonly (readonly number[])[];
  labels: { all: string; bag: string; out: string; test?: string };
  reveal?: number;
  bagT?: number;
  oobT?: number;
  testT?: number;
}> = ({ width, height, nRows, bags, outOfBag, labels, reveal = 1, bagT = 0, oobT = 0, testT = 0 }) => {
  const chip = 58, gap = 12, x0 = (width - (nRows * (chip + gap) - gap)) / 2;
  const cx = (i: number) => x0 + i * (chip + gap);
  const Chip = ({ i, x, y, c, fill, o = 1, s = 1 }: { i: number; x: number; y: number; c: string; fill: number; o?: number; s?: number }) => (
    <g opacity={o} transform={`translate(${x + chip / 2}, ${y + chip / 2}) scale(${s})`}>
      <rect x={-chip / 2} y={-chip / 2} width={chip} height={chip} rx={10} fill={withAlpha(c, fill)} stroke={c} strokeWidth={2.5} />
      <text y={10} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={colours.text.primary}>{i + 1}</text>
    </g>
  );
  const top = 110, bagH = 168;
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      <g opacity={clamp01(reveal * 3)}>
        <text x={x0} y={top - 16} fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={colours.text.warm}>{labels.all}</text>
        {Array.from({ length: nRows }, (_, i) => <Chip key={i} i={i} x={cx(i)} y={top} c={colours.text.muted} fill={0.08} />)}
      </g>
      {bags.map((bag, b) => {
        const y = top + 120 + b * bagH;
        const t = clamp01(bagT - b);
        if (t <= 0) return null;
        const counts = new Map<number, number>();
        bag.forEach((r) => counts.set(r, (counts.get(r) ?? 0) + 1));
        return (
          <g key={b}>
            <text x={x0} y={y - 14} fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={series[3].colour} opacity={clamp01(t * 4)}>{`${labels.bag} ${b + 1}`}</text>
            {bag.map((r, j) => {
              const ct = clamp01(t * (bag.length + 2) - j);
              const rep = (counts.get(r) ?? 0) > 1;
              return <Chip key={j} i={r} x={cx(j)} y={y} c={rep ? series[3].colour : colours.text.primary} fill={rep ? 0.22 : 0.08} o={ct} s={0.6 + 0.4 * ct} />;
            })}
            {oobT > 0 && (
              <g opacity={clamp01(oobT * 3 - b)}>
                <text x={x0} y={y + chip + 42} fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{labels.out}</text>
                {outOfBag[b].map((r, j) => {
                  const lit = clamp01(testT * 3 - b);
                  const c = lit > 0 ? colours.accent.signal : colours.text.faint;
                  return (
                    <g key={j} transform={`translate(${x0 + 190 + j * 54}, ${y + chip + 12}) scale(0.72)`}>
                      <rect width={chip} height={chip} rx={10} fill={withAlpha(c, 0.1 + 0.15 * lit)} stroke={c} strokeWidth={3} strokeDasharray={lit > 0 ? "" : "6 5"} />
                      <text x={chip / 2} y={chip / 2 + 10} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={lit > 0 ? c : colours.text.muted}>{r + 1}</text>
                    </g>
                  );
                })}
                {labels.test && testT > 0 && (
                  <text x={x0 + 190 + outOfBag[b].length * 54 + 16} y={y + chip + 42} fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={colours.accent.signal} opacity={clamp01(testT * 3 - b)}>{labels.test}</text>
                )}
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
};

/** At each split only a random few features may be used: rows of feature chips, `pickT` lights them split by split. */
export const FeaturePicks: React.FC<{
  width: number;
  height: number;
  features: readonly string[];
  picks: readonly (readonly number[])[];
  splitLabel: string;
  reveal?: number;
  pickT?: number;
}> = ({ width, height, features, picks, splitLabel, reveal = 1, pickT = 0 }) => {
  const top = 120, rowH = Math.min(120, (height - top - 20) / picks.length);
  const chipW = 200, gap = 26, x0 = width - 40 - features.length * (chipW + gap) + gap;
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      {picks.map((p, i) => {
        const y = top + i * rowH;
        const t = clamp01(pickT - i);
        return (
          <g key={i} opacity={clamp01(reveal * 3) * (0.35 + 0.65 * clamp01(t * 3))}>
            <text x={48} y={y + 44} fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={colours.text.warm}>{`${splitLabel} ${i + 1}`}</text>
            {features.map((f, k) => {
              const on = p.includes(k) && t > 0;
              const c = on ? colours.accent.signal : colours.text.faint;
              return (
                <g key={k} transform={`translate(${x0 + k * (chipW + gap)}, ${y})`}>
                  <rect width={chipW} height={64} rx={32} fill={withAlpha(c, on ? 0.16 : 0.03)} stroke={c} strokeWidth={on ? 3 : 2} strokeDasharray={on ? "" : "8 7"} />
                  <text x={chipW / 2} y={42} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={on ? c : colours.text.muted}>{f}</text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Every tree's vote for one new flight: a grid of small trees, lit in turn by `voteT` (delayed =
 * coral with a filled canopy, on time = aqua outline), with a running tally.
 */
export const ForestVote: React.FC<{
  width: number;
  height: number;
  votes: readonly number[];
  labels: { delayed: string; onTime: string; flight: string };
  reveal?: number;
  voteT?: number;
  lang?: string;
}> = ({ width, height, votes, labels, reveal = 1, voteT = 0, lang = "en" }) => {
  const n = votes.length, cols = 10, rows = Math.ceil(n / cols);
  const top = 150, bottom = 110;
  const cell = Math.min((width - 120) / cols, (height - top - bottom) / rows);
  const x0 = (width - cols * cell) / 2;
  const shown = Math.floor(clamp01(voteT) * n + 1e-9);
  let d = 0, o = 0;
  for (let i = 0; i < shown; i++) votes[i] ? d++ : o++;
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={top - 40} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={colours.text.warm} opacity={clamp01(reveal * 3)}>{labels.flight}</text>
      {votes.map((v, i) => {
        const r = Math.floor(i / cols), c = i % cols;
        const x = x0 + c * cell + cell / 2, y = top + r * cell + cell / 2;
        const lit = i < shown;
        const col = lit ? (v ? LATE : ON) : colours.text.faint;
        const s = cell * 0.34;
        return (
          <g key={i} transform={`translate(${x}, ${y})`} opacity={clamp01(reveal * 2 - (i / n))}>
            <path d={`M 0 ${-s} L ${s * 0.85} ${s * 0.45} L ${-s * 0.85} ${s * 0.45} Z`} fill={lit && v ? col : withAlpha(col, lit ? 0.15 : 0.05)} stroke={col} strokeWidth={2.5} strokeLinejoin="round" />
            <line x1={0} x2={0} y1={s * 0.45} y2={s * 0.95} stroke={col} strokeWidth={3} />
          </g>
        );
      })}
      <g fontFamily={fonts.mono} fontWeight={700} fontSize={fs + 6} opacity={clamp01(voteT * 20)}>
        <text x={width / 2 - 30} y={height - 44} textAnchor="end" fill={LATE}>{`${labels.delayed} ${formatNumber(d, "int", lang)}`}</text>
        <text x={width / 2 + 30} y={height - 44} fill={ON}>{`${labels.onTime} ${formatNumber(o, "int", lang)}`}</text>
      </g>
    </svg>
  );
};
