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
const INK = "#061A1C";

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
const signed = (v: number, fmt: string, lang: string) => (v > 0 ? "+" : v < 0 ? "−" : "") + formatNumber(Math.abs(v), fmt, lang);
// deterministic pseudo-random in [0, 1)
const hash = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};
const TILE_COLS = [AQUA, PEACH, DUSK, LIME, CORAL];

/** S1: the app's "Recommended for you" row, and two models' offline scores. */
export const AppHome: React.FC<{
  width: number;
  offlineOld: number;
  offlineNew: number;
  lang: string;
  labels: { app: string; rec: string; shows: string[]; old: string; neu: string; score: string; q: string };
  appT?: number;
  modelsT?: number;
  qT?: number;
}> = ({ width, offlineOld, offlineNew, lang, labels, appT = 1, modelsT = 0, qT = 0 }) => {
  const tw = 190, gap = 22, x0 = (width - (4 * tw + 3 * gap)) / 2;
  const bar = (v: number) => (v / 0.3) * 300;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <g opacity={clamp01(appT)}>
        <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.app}</text>
        <text x={x0} y={100} {...mono} fill={colours.text.muted}>{labels.rec}</text>
        {labels.shows.slice(0, 4).map((s, i) => {
          const x = x0 + i * (tw + gap);
          const o = clamp01(appT * 5 - i);
          return (
            <g key={i} opacity={o}>
              <rect x={x} y={120} width={tw} height={tw} rx={18} fill={withAlpha(TILE_COLS[i], 0.85)} />
              <circle cx={x + tw / 2} cy={120 + tw / 2} r={46} fill={INK} opacity={0.85} />
              <path d={`M ${x + tw / 2 - 14} ${120 + tw / 2 - 22} l 38 22 l -38 22 z`} fill={withAlpha(TILE_COLS[i], 1)} />
              <text x={x + tw / 2} y={120 + tw + 36} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.primary}>{s}</text>
            </g>
          );
        })}
      </g>
      {[
        { label: labels.old, v: offlineOld, col: AQUA },
        { label: labels.neu, v: offlineNew, col: PEACH },
      ].map((m, i) => {
        const y = 400 + i * 86;
        const o = clamp01(modelsT * 2 - i);
        return (
          <g key={i} opacity={o}>
            <text x={80} y={y} {...mono} fill={m.col}>{m.label}</text>
            <rect x={380} y={y - 28} width={bar(m.v) * clamp01(modelsT * 2 - i)} height={36} rx={6} fill={m.col} />
            <text x={380 + bar(m.v) + 16} y={y} {...mono} fill={colours.text.primary}>{formatNumber(m.v, "fixed2", lang)}</text>
          </g>
        );
      })}
      <text x={380} y={566} {...plain} fontSize={fs - 4} fill={colours.text.muted} opacity={clamp01(modelsT)}>{labels.score}</text>
      <g opacity={clamp01(qT)}>
        <rect x={130} y={598} width={width - 260} height={58} rx={29} fill={withAlpha(CORAL, 0.16)} stroke={CORAL} strokeWidth={2} />
        <text x={width / 2} y={636} textAnchor="middle" {...mono} fill={CORAL}>{labels.q}</text>
      </g>
    </svg>
  );
};

/** S2: last month's history only has plays for shows the old model recommended; the new model's picks have no data. */
export const HistoryView: React.FC<{
  width: number;
  labels: { title: string; shown: string; never: string; picks: string; note: string };
  gridT?: number;
  newT?: number;
  noteT?: number;
}> = ({ width, labels, gridT = 1, newT = 0, noteT = 0 }) => {
  const cols = 8, rows = 4, cell = 92, x0 = (width - cols * cell) / 2, y0 = 100;
  const shown = new Set([0, 2, 3, 9, 10, 12, 17, 19, 20, 26, 27, 29]);
  const picks = new Set([5, 14, 22, 31]);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {Array.from({ length: cols * rows }, (_, i) => {
        const x = x0 + (i % cols) * cell, y = y0 + Math.floor(i / cols) * cell;
        const o = clamp01(gridT * cols * rows * 1.2 - i);
        const isShown = shown.has(i);
        const plays = isShown ? Math.round(3 + hash(i) * 6) : 0;
        const pk = picks.has(i) ? clamp01(newT) : 0;
        return (
          <g key={i} opacity={o}>
            <rect x={x + 6} y={y + 6} width={cell - 12} height={cell - 12} rx={12} fill={isShown ? withAlpha(AQUA, 0.8) : "rgba(230,246,245,0.07)"} stroke={GRID} />
            {isShown && Array.from({ length: plays }, (_, k) => (
              <rect key={k} x={x + 18 + (k % 5) * 12} y={y + cell - 26 - Math.floor(k / 5) * 14} width={8} height={10} rx={2} fill={INK} />
            ))}
            {pk > 0 && (
              <g opacity={pk}>
                <rect x={x + 3} y={y + 3} width={cell - 6} height={cell - 6} rx={14} fill="none" stroke={PEACH} strokeWidth={5} />
                <text x={x + cell / 2} y={y + cell / 2 + 16} textAnchor="middle" fontFamily={fonts.sans} fontWeight={800} fontSize={46} fill={PEACH}>?</text>
              </g>
            )}
          </g>
        );
      })}
      <g opacity={clamp01(gridT)}>
        <rect x={x0} y={y0 + rows * cell + 30} width={24} height={24} rx={5} fill={withAlpha(AQUA, 0.8)} />
        <text x={x0 + 36} y={y0 + rows * cell + 50} {...plain} fill={colours.text.primary}>{labels.shown}</text>
        <rect x={x0} y={y0 + rows * cell + 72} width={24} height={24} rx={5} fill="rgba(230,246,245,0.12)" />
        <text x={x0 + 36} y={y0 + rows * cell + 92} {...plain} fill={colours.text.primary}>{labels.never}</text>
      </g>
      <g opacity={clamp01(newT)}>
        <rect x={x0} y={y0 + rows * cell + 114} width={24} height={24} rx={5} fill="none" stroke={PEACH} strokeWidth={4} />
        <text x={x0 + 36} y={y0 + rows * cell + 134} {...plain} fill={PEACH}>{labels.picks}</text>
      </g>
      <text x={width / 2} y={650} textAnchor="middle" {...mono} fill={CORAL} opacity={clamp01(noteT)}>{labels.note}</text>
    </svg>
  );
};

/** S3: listeners split at random, by listener, into control and treatment. */
export const SplitView: React.FC<{
  width: number;
  labels: { title: string; control: string; treat: string; controlSub: string; treatSub: string; byListener: string; visits: string };
  splitT?: number;
  noteT?: number;
}> = ({ width, labels, splitT = 0, noteT = 0 }) => {
  const n = 120;
  // exactly half to each group, in a random-looking order
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => hash(a + 7) - hash(b + 7));
  const groups = Array.from({ length: n }, () => 0);
  order.slice(n / 2).forEach((i) => (groups[i] = 1));
  const idx = [0, 0];
  const t = clamp01(splitT);
  const e = t * t * (3 - 2 * t);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {groups.map((g, i) => {
        const sx = 128 + (i % 15) * 48, sy = 140 + Math.floor(i / 15) * 36;
        const k = idx[g]++;
        const tx = (g === 0 ? 50 : width / 2 + 20) + (k % 10) * 39 + 20, ty = 150 + Math.floor(k / 10) * 44;
        const x = sx + (tx - sx) * e, y = sy + (ty - sy) * e;
        const col = t > 0.05 ? (g === 0 ? AQUA : PEACH) : "rgba(230,246,245,0.6)";
        return (
          <g key={i}>
            <circle cx={x} cy={y - 8} r={8} fill={col} />
            <path d={`M ${x - 13} ${y + 14} q 13 -20 26 0 z`} fill={col} />
          </g>
        );
      })}
      <g opacity={clamp01(splitT * 2 - 1)}>
        <text x={60 + 192} y={112} textAnchor="middle" {...mono} fill={AQUA}>{labels.control}</text>
        <text x={width / 2 + 30 + 192} y={112} textAnchor="middle" {...mono} fill={PEACH}>{labels.treat}</text>
        <text x={60 + 192} y={440} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.controlSub}</text>
        <text x={width / 2 + 30 + 192} y={440} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.treatSub}</text>
      </g>
      <g opacity={clamp01(noteT)}>
        <rect x={60} y={530} width={width - 120} height={120} rx={16} fill="rgba(230,246,245,0.06)" stroke={FRAME} />
        <text x={90} y={574} {...mono} fill={colours.text.primary}>{labels.byListener}</text>
        <circle cx={110} cy={612} r={10} fill={PEACH} />
        <path d="M 94 638 q 16 -24 32 0 z" fill={PEACH} />
        {[0, 1, 2].map((k) => (
          <g key={k}>
            <path d={`M ${150 + k * 120} 620 l 40 0 m -10 -10 l 10 10 l -10 10`} fill="none" stroke={FRAME} strokeWidth={3} />
            <rect x={200 + k * 120} y={600} width={56} height={40} rx={8} fill={withAlpha(PEACH, 0.8)} />
          </g>
        ))}
        <text x={width - 90} y={628} textAnchor="end" {...plain} fill={colours.text.muted}>{labels.visits}</text>
      </g>
    </svg>
  );
};

/** S4: the plan, written down before the test starts. */
export const PlanCard: React.FC<{
  width: number;
  weeks: number;
  lang: string;
  labels: { title: string; rows: { k: string; v: string }[]; stamp: string };
  reveal?: number;
  stampT?: number;
}> = ({ width, weeks, lang, labels, reveal = 0, stampT = 0 }) => {
  const cols = [AQUA, PEACH, LIME];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <rect x={70} y={30} width={width - 140} height={560} rx={20} fill="rgba(230,246,245,0.06)" stroke={FRAME} strokeWidth={2} />
      <text x={width / 2} y={90} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <line x1={110} x2={width - 110} y1={116} y2={116} stroke={GRID} strokeWidth={2} />
      {labels.rows.map((r, i) => {
        const o = clamp01(reveal - i);
        const y = 180 + i * 140;
        return (
          <g key={i} opacity={o}>
            <rect x={110} y={y - 30} width={8} height={100} rx={4} fill={cols[i % 3]} />
            <text x={140} y={y} {...mono} fill={cols[i % 3]}>{r.k}</text>
            {fill(r.v, { weeks: formatNumber(weeks, "int", lang) }).split("\n").map((l, j) => (
              <text key={j} x={140} y={y + 44 + j * 36} {...plain} fill={colours.text.primary}>{l}</text>
            ))}
          </g>
        );
      })}
      <g opacity={clamp01(stampT)} transform={`rotate(-4 ${width / 2} 630)`}>
        <rect x={width / 2 - 300} y={600} width={600} height={60} rx={10} fill="none" stroke={CORAL} strokeWidth={4} />
        <text x={width / 2} y={640} textAnchor="middle" {...mono} fill={CORAL}>{labels.stamp}</text>
      </g>
    </svg>
  );
};

type Day = { day: number; today: number; todayLo: number; todayHi: number };

/** S5: each day's difference wobbles; stopping at a lucky day finds wins that aren't there. */
export const PeekChart: React.FC<{
  width: number;
  daily: Day[];
  days: number;
  peekWin: number;
  endWin: number;
  lang: string;
  labels: { title: string; x: string; y: string; d3: string; d6: string; end: string; aa: string };
  dayT?: number;
  d3T?: number;
  d6T?: number;
  endT?: number;
  aaT?: number;
}> = ({ width, daily, days, peekWin, endWin, lang, labels, dayT = 0, d3T = 0, d6T = 0, endT = 0, aaT = 0 }) => {
  const L = 110, R = width - 50, T = 90, B = 470;
  const ymin = -15, ymax = 30;
  const xs = (d: number) => L + ((d - 0.5) / days) * (R - L);
  const ys = (v: number) => B - ((Math.max(ymin, Math.min(ymax, v)) - ymin) / (ymax - ymin)) * (B - T);
  const d3 = daily[2], d6 = daily[5];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {[-10, 0, 10, 20, 30].map((v) => (
        <g key={v}>
          <line x1={L} x2={R} y1={ys(v)} y2={ys(v)} stroke={v === 0 ? FRAME : GRID} strokeWidth={v === 0 ? 2 : 1} />
          <text x={L - 12} y={ys(v) + 9} textAnchor="end" {...plain} fill={colours.text.muted}>{signed(v, "int", lang)}</text>
        </g>
      ))}
      {[1, 7, 14, 21, 28].map((d) => (
        <text key={d} x={xs(d)} y={B + 34} textAnchor="middle" {...plain} fill={colours.text.muted}>{d}</text>
      ))}
      <text x={(L + R) / 2} y={B + 70} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.x}</text>
      <text x={30} y={(T + B) / 2} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted} transform={`rotate(-90 30 ${(T + B) / 2})`}>{labels.y}</text>
      {daily.map((p, i) => {
        const o = clamp01(dayT - i);
        if (o <= 0) return null;
        const col = p.today >= 0 ? AQUA : CORAL;
        return (
          <g key={i} opacity={o}>
            <line x1={xs(p.day)} x2={xs(p.day)} y1={ys(p.todayLo)} y2={ys(p.todayHi)} stroke={withAlpha(col, 0.5)} strokeWidth={4} />
            <circle cx={xs(p.day)} cy={ys(p.today)} r={7} fill={col} />
          </g>
        );
      })}
      <g opacity={clamp01(d3T)}>
        <circle cx={xs(3)} cy={ys(d3.today)} r={16} fill="none" stroke={LIME} strokeWidth={3} />
        <text x={xs(3) + 24} y={ys(d3.today) - 40} {...mono} fill={LIME}>{fill(labels.d3, { v: signed(d3.today, "fixed1", lang) })}</text>
      </g>
      <g opacity={clamp01(d6T)}>
        <circle cx={xs(6)} cy={ys(d6.today)} r={16} fill="none" stroke={CORAL} strokeWidth={3} />
        <text x={xs(6) + 24} y={ys(d6.today) + 60} {...mono} fill={CORAL}>{fill(labels.d6, { v: signed(d6.today, "fixed1", lang) })}</text>
      </g>
      <g opacity={clamp01(endT)}>
        <line x1={xs(days) + 12} x2={xs(days) + 12} y1={T - 10} y2={B} stroke={DUSK} strokeWidth={3} strokeDasharray="8 6" />
        <text x={xs(days) - 2} y={T + 4} textAnchor="end" {...mono} fill={DUSK}>{labels.end}</text>
      </g>
      <g opacity={clamp01(aaT)}>
        {fill(labels.aa, { peek: formatNumber(peekWin, "percent0", lang), end: formatNumber(endWin, "percent0", lang) }).split("\n").map((l, i) => (
          <text key={i} x={width / 2} y={598 + i * 36} textAnchor="middle" {...plain} fill={colours.text.primary}>{l}</text>
        ))}
      </g>
    </svg>
  );
};

type Guard = { key: string; control: number; treat: number; lo: number; hi: number };

/** S6: the result with its interval, guardrails that held, and a gradual roll-out. */
export const ABResult: React.FC<{
  width: number;
  lift: number;
  lo: number;
  hi: number;
  controlMean: number;
  guard: Guard[];
  rollout: number[];
  lang: string;
  labels: { title: string; est: string; base: string; guard: string; names: Record<string, string>; held: string; roll: string };
  estT?: number;
  guardT?: number;
  rollT?: number;
}> = ({ width, lift, lo, hi, controlMean, guard, rollout, lang, labels, estT = 0, guardT = 0, rollT = 0 }) => {
  const L = 90, R = width - 90;
  const vmin = -2, vmax = 8;
  const xs = (v: number) => L + ((v - vmin) / (vmax - vmin)) * (R - L);
  const t = clamp01(estT);
  const gfmt: Record<string, (v: number) => string> = {
    cancel: (v) => formatNumber(v / 100, "percent1", lang),
    crash: (v) => formatNumber(v, "fixed1", lang),
    load: (v) => formatNumber(Math.round(v), "int", lang) + " ms",
  };
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {[-2, 0, 2, 4, 6, 8].map((v) => (
        <text key={v} x={xs(v)} y={186} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{signed(v, "int", lang)}</text>
      ))}
      <line x1={L} x2={R} y1={150} y2={150} stroke={GRID} strokeWidth={2} />
      <line x1={xs(0)} x2={xs(0)} y1={110} y2={160} stroke={FRAME} strokeWidth={2} />
      <g opacity={t}>
        <line x1={xs(lo)} x2={xs(lo + (hi - lo) * t)} y1={130} y2={130} stroke={PEACH} strokeWidth={10} strokeLinecap="round" />
        <circle cx={xs(lift)} cy={130} r={14} fill={PEACH} stroke={INK} strokeWidth={3} />
        <text x={width / 2} y={92} textAnchor="middle" {...mono} fill={PEACH}>
          {fill(labels.est, { lift: signed(lift, "fixed1", lang), lo: formatNumber(lo, "fixed1", lang), hi: formatNumber(hi, "fixed1", lang) })}
        </text>
        <text x={width / 2} y={226} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted}>{fill(labels.base, { base: formatNumber(controlMean, "int", lang) })}</text>
      </g>
      <g opacity={clamp01(guardT)}>
        <text x={L} y={292} {...mono} fill={colours.text.primary}>{labels.guard}</text>
        {guard.map((g, i) => {
          const y = 340 + i * 48;
          const f = gfmt[g.key] ?? ((v: number) => formatNumber(v, "fixed1", lang));
          return (
            <g key={g.key} opacity={clamp01(guardT * 3 - i)}>
              <text x={L} y={y} {...plain} fill={colours.text.primary}>{labels.names[g.key]}</text>
              <text x={L + 430} y={y} {...plain} fill={colours.text.muted}>{f(g.control)} → {f(g.treat)}</text>
              <text x={R} y={y} textAnchor="end" {...mono} fill={LIME}>{labels.held}</text>
            </g>
          );
        })}
      </g>
      <g opacity={clamp01(rollT * 2)}>
        <text x={L} y={532} {...mono} fill={colours.text.primary}>{labels.roll}</text>
        {rollout.map((r, i) => {
          const w = 220, x = L + i * (w + 30);
          const o = clamp01(rollT * rollout.length - i);
          return (
            <g key={i} opacity={0.25 + 0.75 * o}>
              <rect x={x} y={556} width={w} height={70} rx={12} fill="rgba(230,246,245,0.08)" stroke={FRAME} />
              <rect x={x} y={556} width={w * r * o} height={70} rx={12} fill={withAlpha(PEACH, 0.7)} />
              <text x={x + w / 2} y={602} textAnchor="middle" {...mono} fill={colours.text.primary}>{formatNumber(r, "percent0", lang)}</text>
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/** S7: a novelty effect fading over the weeks; twenty measures, one "significant" by chance. */
export const NoveltyView: React.FC<{
  width: number;
  weekly: number[];
  lift: number;
  metrics: { key: string; p: number }[];
  lang: string;
  labels: { title: string; week: string; final: string; grid: string; names: Record<string, string>; lit: string };
  barsT?: number;
  gridT?: number;
  litT?: number;
}> = ({ width, weekly, lift, metrics, lang, labels, barsT = 0, gridT = 0, litT = 0 }) => {
  const B = 300, T = 90, vmax = 7;
  const ys = (v: number) => B - (v / vmax) * (B - T);
  const bw = 120, gap = 50, x0 = (width - (weekly.length * bw + (weekly.length - 1) * gap)) / 2;
  const cols = 4, cw = (width - 100) / cols, ch = 40;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {weekly.map((v, i) => {
        const o = clamp01(barsT * weekly.length - i);
        const x = x0 + i * (bw + gap);
        return (
          <g key={i} opacity={o}>
            <rect x={x} y={ys(v * o)} width={bw} height={B - ys(v * o)} rx={8} fill={i === 0 ? PEACH : withAlpha(PEACH, 0.55)} />
            <text x={x + bw / 2} y={ys(v) - 12} textAnchor="middle" {...mono} fill={colours.text.primary}>{signed(v, "fixed1", lang)}</text>
            <text x={x + bw / 2} y={B + 32} textAnchor="middle" {...plain} fill={colours.text.muted}>{fill(labels.week, { n: String(i + 1) })}</text>
          </g>
        );
      })}
      <line x1={50} x2={width - 50} y1={B} y2={B} stroke={FRAME} />
      <g opacity={clamp01(barsT * 2 - 1)}>
        <line x1={50} x2={width - 50} y1={ys(lift)} y2={ys(lift)} stroke={AQUA} strokeWidth={3} strokeDasharray="10 7" />
        <text x={width - 50} y={ys(lift) - 10} textAnchor="end" {...mono} fill={AQUA}>{fill(labels.final, { v: signed(lift, "fixed1", lang) })}</text>
      </g>
      <g opacity={clamp01(gridT)}>
        <text x={width / 2} y={384} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.grid}</text>
        {metrics.map((m, i) => {
          const x = 50 + (i % cols) * cw, y = 400 + Math.floor(i / cols) * (ch + 6);
          const sig = m.p < 0.05;
          const lit = sig ? clamp01(litT) : 0;
          const o = clamp01(gridT * metrics.length * 1.2 - i);
          return (
            <g key={m.key} opacity={o}>
              <rect x={x + 4} y={y} width={cw - 8} height={ch} rx={8} fill={lit > 0 ? withAlpha(CORAL, 0.25 + 0.6 * lit) : "rgba(230,246,245,0.07)"} stroke={lit > 0 ? CORAL : GRID} strokeWidth={2} />
              <text x={x + cw / 2} y={y + ch / 2 + 8} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.primary}>{labels.names[m.key] ?? m.key}</text>
            </g>
          );
        })}
        <text x={width / 2} y={652} textAnchor="middle" {...mono} fill={CORAL} opacity={clamp01(litT)}>
          {fill(labels.lit, { p: formatNumber(metrics.find((m) => m.p < 0.05)?.p ?? 0, "fixed2", lang) })}
        </text>
      </g>
    </svg>
  );
};
