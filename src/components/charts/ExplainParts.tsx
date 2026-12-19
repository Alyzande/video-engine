import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber, LOCALES } from "../../engine/refs";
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
const dec3 = (v: number, lang: string) => v.toLocaleString(LOCALES[lang] ?? lang, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const pct = (v: number, lang: string) => formatNumber(v, "percent0", lang);

type Row = { values: number[]; prob: number; actual: number };
type Names = Record<string, string>;

const Tick: React.FC<{ x: number; y: number; c: string }> = ({ x, y, c }) => (
  <path d={`M${x} ${y} l9 9 l17 -19`} stroke={c} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
);

/** S1: the appointment book, with the model's no-show risk for each booking. */
export const NoShowBook: React.FC<{
  width: number;
  rows: Row[];
  lang: string;
  labels: { title: string; times: string[]; types: string[]; days: string; risk: string; call: string; ask: string };
  rowsT?: number;
  askT?: number;
}> = ({ width, rows, lang, labels, rowsT = 1, askT = 0 }) => (
  <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
    <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
    <text x={width - 70} y={92} textAnchor="end" {...plain} fontSize={fs - 2} fill={colours.text.muted}>{labels.risk}</text>
    {rows.map((r, i) => {
      const y = 110 + i * 66;
      const hi = r.prob > 0.5;
      const o = clamp01(rowsT * rows.length - i);
      return (
        <g key={i} opacity={o}>
          <rect x={50} y={y} width={width - 100} height={56} rx={10} fill={hi ? withAlpha(CORAL, 0.16) : "rgba(230,246,245,0.06)"} stroke={hi ? CORAL : GRID} strokeWidth={hi ? 2 : 1} />
          <text x={72} y={y + 36} {...mono} fill={colours.text.muted}>{labels.times[i]}</text>
          <text x={190} y={y + 36} {...plain} fill={colours.text.primary}>{labels.types[r.values[3]]}</text>
          <text x={470} y={y + 36} {...plain} fontSize={fs - 2} fill={colours.text.muted}>{fill(labels.days, { n: String(r.values[0]) })}</text>
          <rect x={width - 250} y={y + 20} width={110} height={16} rx={8} fill={GRID} />
          <rect x={width - 250} y={y + 20} width={110 * r.prob} height={16} rx={8} fill={hi ? CORAL : AQUA} />
          <text x={width - 70} y={y + 36} textAnchor="end" {...mono} fill={hi ? CORAL : AQUA}>{pct(r.prob, lang)}</text>
        </g>
      );
    })}
    <text x={width - 70} y={530} textAnchor="end" {...plain} fontSize={fs - 2} fill={CORAL} opacity={clamp01(rowsT * 2 - 1)}>{labels.call}</text>
    <g opacity={clamp01(askT * 2)}>
      <rect x={140} y={560} width={width - 280} height={74} rx={37} fill={withAlpha(PEACH, 0.16)} stroke={PEACH} strokeWidth={2} />
      <text x={width / 2} y={607} textAnchor="middle" {...mono} fill={PEACH}>{labels.ask}</text>
    </g>
  </svg>
);

/** S2: permutation importance for each column. */
export const ImportanceBars: React.FC<{
  width: number;
  perm: { feature: string; drop: number }[];
  lang: string;
  labels: { title: string; axis: string; names: Names };
  reveal?: number;
  topT?: number;
}> = ({ width, perm, lang, labels, reveal = 1, topT = 0 }) => {
  const order = [...perm].sort((a, b) => b.drop - a.drop);
  const max = order[0].drop;
  const L = 330, R = width - 140;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {order.map((p, i) => {
        const y = 100 + i * 70;
        const top = i < 3 && topT > 0;
        const c = top ? LIME : withAlpha(AQUA, topT > 0 ? 0.5 : 0.9);
        const w = (R - L) * (Math.max(p.drop, 0) / max) * clamp01(reveal * 1.4 - i * 0.06);
        return (
          <g key={p.feature}>
            <text x={L - 18} y={y + 30} textAnchor="end" {...plain} fill={top ? LIME : colours.text.primary}>{labels.names[p.feature]}</text>
            <rect x={L} y={y + 6} width={Math.max(w, 2)} height={34} rx={6} fill={c} />
            <text x={L + Math.max(w, 2) + 12} y={y + 32} {...plain} fontSize={fs - 2} fill={colours.text.muted} opacity={clamp01(reveal * 2 - 1)}>{dec3(p.drop, lang)}</text>
          </g>
        );
      })}
      <text x={width / 2} y={612} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted}>{labels.axis}</text>
    </svg>
  );
};

/** S3: shuffle one column and watch the score fall. */
export const ShuffleDemo: React.FC<{
  width: number;
  shuffleRows: { past: number; actual: number }[];
  shuffleOrder: number[];
  base: number;
  shuffled: number;
  shuffledLow: number;
  lang: string;
  labels: { title: string; col: string; out: string; yes: string; no: string; score: string; top: string; low: string };
  shuffleT?: number;
  dropT?: number;
  lowT?: number;
}> = ({ width, shuffleRows, shuffleOrder, base, shuffled, shuffledLow, lang, labels, shuffleT = 0, dropT = 0, lowT = 0 }) => {
  const t = clamp01(shuffleT);
  const e = t * t * (3 - 2 * t);
  const y0 = 120, h = 54;
  const score = base + (shuffled - base) * clamp01(dropT);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <text x={160} y={100} textAnchor="middle" {...plain} fontSize={fs - 2} fill={LIME}>{labels.col}</text>
      <text x={340} y={100} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted}>{labels.out}</text>
      {shuffleRows.map((r, i) => (
        <g key={i}>
          <rect x={250} y={y0 + i * h} width={180} height={h - 8} rx={8} fill="rgba(230,246,245,0.06)" stroke={GRID} />
          <text x={340} y={y0 + i * h + 32} textAnchor="middle" {...plain} fill={r.actual ? CORAL : colours.text.muted}>{r.actual ? labels.yes : labels.no}</text>
        </g>
      ))}
      {shuffleRows.map((r, i) => {
        const j = shuffleOrder[i];
        const y = y0 + (i + (j - i) * e) * h;
        const x = 70 + Math.sin(Math.PI * e) * (i % 2 ? -28 : 28);
        return (
          <g key={`p${i}`}>
            <rect x={x} y={y} width={180} height={h - 8} rx={8} fill={withAlpha(LIME, 0.14)} stroke={LIME} />
            <text x={x + 90} y={y + 32} textAnchor="middle" {...mono} fill={LIME}>{r.past}</text>
          </g>
        );
      })}
      <g opacity={clamp01(dropT * 3)}>
        <text x={700} y={150} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.score}</text>
        <text x={700} y={240} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={76} fill={dropT > 0.5 ? CORAL : AQUA}>{formatNumber(score, "fixed2", lang)}</text>
        <text x={700} y={290} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted}>{fill(labels.top, { a: formatNumber(base, "fixed2", lang) })}</text>
      </g>
      <g opacity={clamp01(lowT * 2)}>
        <rect x={50} y={480} width={width - 100} height={120} rx={14} fill="rgba(230,246,245,0.06)" stroke={FRAME} />
        <text x={width / 2} y={530} textAnchor="middle" {...plain} fill={colours.text.primary}>{labels.low}</text>
        <text x={width / 2} y={576} textAnchor="middle" {...mono} fill={AQUA}>
          {formatNumber(base, "fixed2", lang)} → {formatNumber(shuffledLow, "fixed2", lang)}
        </text>
      </g>
    </svg>
  );
};

/** S4: a meaningless pet ID: built-in importance vs shuffle importance. */
export const PetIdTrap: React.FC<{
  width: number;
  builtin: { feature: string; imp: number }[];
  perm2: { feature: string; drop: number }[];
  lang: string;
  labels: { title: string; builtin: string; perm: string; names: Names };
  leftT?: number;
  rightT?: number;
}> = ({ width, builtin, perm2, lang, labels, leftT = 1, rightT = 0 }) => {
  const col = (items: { feature: string; v: number }[], x0: number, t: number, title: string) => {
    const s = [...items].sort((a, b) => b.v - a.v);
    const max = s[0].v;
    const bw = width / 2 - 70;
    return (
      <g opacity={clamp01(t * 3)}>
        <text x={x0 + bw / 2} y={96} textAnchor="middle" {...mono} fill={colours.text.primary}>{title}</text>
        {s.map((p, i) => {
          const y = 116 + i * 62;
          const id = p.feature === "petId";
          const w = bw * (Math.max(p.v, 0) / max) * clamp01(t * 1.5 - i * 0.05);
          return (
            <g key={p.feature}>
              <rect x={x0} y={y} width={Math.max(w, 2)} height={46} rx={6} fill={id ? withAlpha(CORAL, 0.8) : withAlpha(AQUA, 0.28)} stroke={id ? CORAL : "none"} />
              <text x={x0 + 10} y={y + 31} {...plain} fontSize={fs - 2} fill={id ? colours.text.primary : colours.text.primary}>{labels.names[p.feature]}</text>
            </g>
          );
        })}
      </g>
    );
  };
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {col(builtin.map((b) => ({ feature: b.feature, v: b.imp })), 40, leftT, labels.builtin)}
      {col(perm2.map((b) => ({ feature: b.feature, v: b.drop })), width / 2 + 30, rightT, labels.perm)}
      <line x1={width / 2} x2={width / 2} y1={70} y2={620} stroke={GRID} />
    </svg>
  );
};

/** S5: distance and travel time carry the same information and share the credit. */
export const SharedCredit: React.FC<{
  width: number;
  scatter: number[][];
  corr: number;
  distanceDrop: number;
  travelDrop: number;
  bothDrop: number;
  lang: string;
  labels: { title: string; x: string; y: string; r: string; alone1: string; alone2: string; both: string };
  dotsT?: number;
  barsT?: number;
  bothT?: number;
}> = ({ width, scatter, corr, distanceDrop, travelDrop, bothDrop, lang, labels, dotsT = 1, barsT = 0, bothT = 0 }) => {
  const L = 110, R = 480, T = 90, B = 330;
  const xs = (v: number) => L + (Math.min(v, 45) / 45) * (R - L);
  const ys = (v: number) => B - (Math.min(v, 115) / 115) * (B - T);
  const bars = [
    { l: labels.alone1, v: distanceDrop, t: barsT, c: AQUA },
    { l: labels.alone2, v: travelDrop, t: barsT, c: AQUA },
    { l: labels.both, v: bothDrop, t: bothT, c: LIME },
  ];
  const max = bothDrop;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <line x1={L} x2={R} y1={B} y2={B} stroke={FRAME} />
      <line x1={L} x2={L} y1={T} y2={B} stroke={FRAME} />
      {scatter.map(([d, t], i) => (
        <circle key={i} cx={xs(d)} cy={ys(t)} r={5} fill={DUSK} opacity={0.75 * clamp01(dotsT * scatter.length / 40 - i / 40)} />
      ))}
      <text x={(L + R) / 2} y={B + 34} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted}>{labels.x}</text>
      <text x={L - 16} y={(T + B) / 2} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted} transform={`rotate(-90 ${L - 16} ${(T + B) / 2})`}>{labels.y}</text>
      <text x={R + 40} y={(T + B) / 2} {...mono} fill={DUSK} opacity={clamp01(dotsT * 2 - 1)}>{fill(labels.r, { r: formatNumber(corr, "fixed2", lang) })}</text>
      {bars.map((b, i) => {
        const y = 400 + i * 80;
        const w = (width - 480) * (b.v / max) * clamp01(b.t);
        return (
          <g key={i} opacity={clamp01(b.t * 3)}>
            <text x={330} y={y + 30} textAnchor="end" {...plain} fill={i === 2 ? LIME : colours.text.primary}>{b.l}</text>
            <rect x={350} y={y + 6} width={Math.max(w, 2)} height={34} rx={6} fill={b.c} />
            <text x={350 + Math.max(w, 2) + 12} y={y + 32} {...plain} fontSize={fs - 2} fill={colours.text.muted}>{dec3(b.v, lang)}</text>
          </g>
        );
      })}
    </svg>
  );
};

/** S6: what pushed one booking's prediction up or down (contributions add up from the average). */
export const LocalExplain: React.FC<{
  width: number;
  booking: { values: number[]; prob: number; avg: number; contrib: number[] };
  lang: string;
  labels: { title: string; avg: string; final: string; rows: string[]; types: string[]; weekdays: string[] };
  reveal?: number;
}> = ({ width, booking, lang, labels, reveal = 8 }) => {
  const { values, prob, avg, contrib } = booking;
  const L = 470, R = width - 60;
  const xs = (p: number) => L + p * (R - L);
  const order = contrib.map((c, i) => ({ c, i })).sort((a, b) => Math.abs(b.c) - Math.abs(a.c));
  const vars = (i: number): Record<string, string> => ({
    v: i === 3 ? labels.types[values[3]] : i === 4 ? labels.weekdays[values[4]] : formatNumber(values[i], i === 5 ? "fixed1" : "int", lang),
  });
  let run = avg;
  const rowH = 54, y0 = 130;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {[0, 0.25, 0.5, 0.75, 1].map((p) => (
        <g key={p}>
          <line x1={xs(p)} x2={xs(p)} y1={84} y2={y0 + 9 * rowH - 6} stroke={GRID} />
          <text x={xs(p)} y={80} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{pct(p, lang)}</text>
        </g>
      ))}
      <text x={L - 16} y={y0 + 30} textAnchor="end" {...plain} fill={colours.text.muted}>{labels.avg}</text>
      <rect x={xs(0)} y={y0 + 8} width={xs(avg) - xs(0)} height={30} rx={4} fill={withAlpha(AQUA, 0.4)} />
      <text x={xs(avg) + 10} y={y0 + 32} {...plain} fontSize={fs - 2} fill={AQUA}>{pct(avg, lang)}</text>
      {order.map(({ c, i }, k) => {
        const o = clamp01(reveal - k);
        const y = y0 + (k + 1) * rowH;
        const a = run, b = run + c;
        run = b;
        const up = c >= 0;
        const col = up ? CORAL : AQUA;
        return (
          <g key={i} opacity={o}>
            <text x={L - 16} y={y + 30} textAnchor="end" {...plain} fontSize={fs - 2} fill={colours.text.primary}>{fill(labels.rows[i], vars(i))}</text>
            <line x1={xs(a)} x2={xs(a)} y1={y - 14} y2={y + 8} stroke={FRAME} strokeDasharray="3 3" />
            <rect x={xs(Math.min(a, b))} y={y + 8} width={Math.max(Math.abs(xs(b) - xs(a)), 2)} height={30} rx={4} fill={col} />
            <text x={xs(Math.max(a, b)) + 10} y={y + 32} {...mono} fontSize={fs - 2} fill={col}>
              {(up ? "+" : "−") + formatNumber(Math.abs(c) * 100, "int", lang)}
            </text>
          </g>
        );
      })}
      <g opacity={clamp01(reveal - order.length)}>
        <text x={L - 16} y={y0 + 8 * rowH + 30} textAnchor="end" {...mono} fill={PEACH}>{labels.final}</text>
        <rect x={xs(0)} y={y0 + 8 * rowH + 8} width={xs(prob) - xs(0)} height={30} rx={4} fill={PEACH} />
        <text x={xs(prob) + 10} y={y0 + 8 * rowH + 32} {...mono} fill={PEACH}>{pct(prob, lang)}</text>
      </g>
    </svg>
  );
};

/** S7: importance is not cause; what it is good for. */
export const CauseWatch: React.FC<{
  width: number;
  lang: string;
  labels: { a: string; b: string; note: string; uses: string[] };
  crossT?: number;
  usesT?: number;
}> = ({ width, labels, crossT = 0, usesT = 0 }) => {
  const bw = 380;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <rect x={40} y={60} width={bw} height={90} rx={14} fill={withAlpha(AQUA, 0.14)} stroke={AQUA} strokeWidth={2} />
      <text x={40 + bw / 2} y={114} textAnchor="middle" {...mono} fill={AQUA}>{labels.a}</text>
      <rect x={width - 40 - bw} y={60} width={bw} height={90} rx={14} fill="rgba(230,246,245,0.06)" stroke={FRAME} />
      <text x={width - 40 - bw / 2} y={114} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.b}</text>
      <line x1={40 + bw + 14} x2={width - 40 - bw - 22} y1={105} y2={105} stroke={FRAME} strokeWidth={4} />
      <path d={`M${width - 40 - bw - 34} 93 l14 12 l-14 12`} stroke={FRAME} strokeWidth={4} fill="none" />
      <g opacity={clamp01(crossT * 2)} stroke={CORAL} strokeWidth={6} strokeLinecap="round">
        <line x1={width / 2 - 26} y1={79} x2={width / 2 + 26} y2={131} />
        <line x1={width / 2 + 26} y1={79} x2={width / 2 - 26} y2={131} />
      </g>
      <text x={width / 2} y={210} textAnchor="middle" {...plain} fontSize={fs - 2} fill={PEACH} opacity={clamp01(crossT * 2 - 1)}>{labels.note}</text>
      {labels.uses.map((u, i) => {
        const y = 300 + i * 96;
        return (
          <g key={i} opacity={clamp01(usesT * 3 - i)}>
            <rect x={140} y={y} width={width - 280} height={74} rx={14} fill={withAlpha(LIME, 0.1)} stroke={withAlpha(LIME, 0.6)} />
            <Tick x={176} y={y + 37} c={LIME} />
            <text x={226} y={y + 46} {...plain} fill={colours.text.primary}>{u}</text>
          </g>
        );
      })}
    </svg>
  );
};
