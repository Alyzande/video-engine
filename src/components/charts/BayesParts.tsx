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
const CHOC = "#8a5a3c";

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
const int = (v: number, lang: string) => formatNumber(v, "int", lang);
const pct = (v: number, lang: string) => formatNumber(v, "percent0", lang);

/** S1: a production line, a camera and one flagged bar. */
export const LineCamera: React.FC<{
  width: number;
  sensPct: number;
  lang: string;
  labels: { title: string; camera: string; catches: string; flagged: string; ask: string; guess: string };
  moveT?: number;
  flagT?: number;
  askT?: number;
}> = ({ width, sensPct, lang, labels, moveT = 0, flagT = 0, askT = 0 }) => {
  const belt = 330, bw = 92, gap = 40;
  const shift = (moveT * 4) % 1;
  const flagX = width / 2 - bw / 2;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <rect x={width / 2 - 60} y={100} width={120} height={70} rx={12} fill="rgba(230,246,245,0.1)" stroke={FRAME} strokeWidth={2} />
      <circle cx={width / 2} cy={135} r={20} fill="none" stroke={AQUA} strokeWidth={4} />
      <text x={width / 2 + 80} y={144} {...plain} fontSize={fs - 2} fill={colours.text.muted}>{labels.camera}</text>
      <path d={`M${width / 2 - 20} 170 L${width / 2 - 90} ${belt - 50} L${width / 2 + 90} ${belt - 50} L${width / 2 + 20} 170 Z`} fill={withAlpha(AQUA, 0.08)} />
      <rect x={30} y={belt} width={width - 60} height={18} rx={9} fill="rgba(230,246,245,0.18)" />
      {Array.from({ length: 8 }, (_, i) => {
        const x = -bw + (i + shift) * (bw + gap) + (flagT > 0 ? 0 : 0);
        const centre = Math.abs(x - flagX) < (bw + gap) / 2;
        const hi = centre && flagT > 0;
        return (
          <g key={i}>
            <rect x={x} y={belt - 44} width={bw} height={40} rx={6} fill={CHOC} stroke={hi ? CORAL : "none"} strokeWidth={4} />
            {[1, 2, 3].map((k) => <line key={k} x1={x + (bw * k) / 4} x2={x + (bw * k) / 4} y1={belt - 42} y2={belt - 6} stroke="rgba(0,0,0,0.25)" strokeWidth={2} />)}
          </g>
        );
      })}
      <g opacity={clamp01(flagT * 2)}>
        <rect x={width / 2 - 90} y={belt + 40} width={180} height={48} rx={24} fill={withAlpha(CORAL, 0.2)} stroke={CORAL} strokeWidth={2} />
        <text x={width / 2} y={belt + 72} textAnchor="middle" {...mono} fill={CORAL}>{labels.flagged}</text>
      </g>
      <text x={width / 2} y={470} textAnchor="middle" {...plain} fill={AQUA}>{fill(labels.catches, { n: String(sensPct) })}</text>
      <g opacity={clamp01(askT * 2)}>
        <text x={width / 2} y={548} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.ask}</text>
        <text x={width / 2} y={604} textAnchor="middle" {...plain} fontSize={fs - 2} fill={PEACH} opacity={clamp01(askT * 2 - 1)}>{fill(labels.guess, { n: String(sensPct) })}</text>
      </g>
    </svg>
  );
};

/** S2: probability as a share: one bar in 200. */
export const ProbShare: React.FC<{
  width: number;
  perBars: number;
  prior: number;
  lang: string;
  labels: { title: string; share: string; scale: string };
  gridT?: number;
  shareT?: number;
}> = ({ width, perBars, prior, lang, labels, gridT = 1, shareT = 0 }) => {
  const cols = 20, cw = 38, ch = 22, x0 = (width - cols * cw) / 2;
  const hit = 137;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{fill(labels.title, { n: int(perBars, lang) })}</text>
      {Array.from({ length: perBars }, (_, i) => {
        const c = i % cols, r = Math.floor(i / cols);
        const o = clamp01(gridT * perBars / 20 - r);
        return <rect key={i} x={x0 + c * cw + 3} y={80 + r * (ch + 8)} width={cw - 6} height={ch} rx={3} fill={i === hit && shareT > 0 ? CORAL : withAlpha(CHOC, 0.85)} stroke={i === hit && shareT > 0 ? CORAL : "none"} strokeWidth={3} opacity={o} />;
      })}
      <g opacity={clamp01(shareT * 2)}>
        <text x={width / 2} y={460} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={54} fill={CORAL}>
          1 ÷ {int(perBars, lang)} = {prior.toLocaleString(lang === "en" ? "en-GB" : lang, { minimumFractionDigits: 3, maximumFractionDigits: 3 })}
        </text>
        <text x={width / 2} y={520} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.share}</text>
        <g>
          <line x1={140} x2={width - 140} y1={590} y2={590} stroke={FRAME} strokeWidth={3} />
          <text x={140} y={630} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted}>0</text>
          <text x={width - 140} y={630} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted}>1</text>
          <circle cx={140 + prior * (width - 280)} cy={590} r={10} fill={CORAL} />
          <text x={width / 2} y={630} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.scale}</text>
        </g>
      </g>
    </svg>
  );
};

/** S3: two different conditional probabilities. */
export const TwoQuestions: React.FC<{
  width: number;
  sensPct: number;
  lang: string;
  labels: { known: string; knownQ: string; want: string; wantQ: string; not: string };
  knownT?: number;
  wantT?: number;
}> = ({ width, sensPct, labels, knownT = 1, wantT = 0 }) => {
  const card = (y: number, head: string, q: string, val: string, c: string, o: number) => (
    <g opacity={o}>
      <rect x={60} y={y} width={width - 120} height={190} rx={18} fill={withAlpha(c, 0.12)} stroke={c} strokeWidth={2} />
      <text x={90} y={y + 46} {...plain} fontSize={fs - 2} fill={colours.text.muted}>{head}</text>
      <text x={90} y={y + 100} {...mono} fill={colours.text.primary}>{q}</text>
      <text x={width - 90} y={y + 160} textAnchor="end" fontFamily={fonts.mono} fontWeight={700} fontSize={52} fill={c}>{val}</text>
    </g>
  );
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {card(60, labels.known, labels.knownQ, `${sensPct}%`, AQUA, clamp01(knownT * 2))}
      <text x={width / 2} y={318} textAnchor="middle" {...mono} fill={CORAL} opacity={clamp01(wantT * 2)}>{labels.not}</text>
      {card(350, labels.want, labels.wantQ, "?", PEACH, clamp01(wantT * 2))}
    </svg>
  );
};

/** S4: ten thousand bars, counted out. */
export const CountGrid: React.FC<{
  width: number;
  bars: number;
  nCaught: number;
  nMissed: number;
  nFalse: number;
  nFlagged: number;
  lang: string;
  labels: { caught: string; missed: string; falseAlarm: string; good: string; flagged: string; share: string };
  gridT?: number;
  faultT?: number;
  falseT?: number;
  sumT?: number;
}> = ({ width, bars, nCaught, nMissed, nFalse, nFlagged, lang, labels, gridT = 1, faultT = 0, falseT = 0, sumT = 0 }) => {
  const cols = 125, cell = 5.6, x0 = (width - cols * cell) / 2, y0 = 66;
  const rows = Math.ceil(bars / cols);
  const cells: React.ReactNode[] = [];
  // draw the background as one rect, then coloured cells for the flagged / faulty groups (row-major from the top)
  const groups = [
    { n: nCaught, c: CORAL, o: clamp01(faultT * 2) },
    { n: nMissed, c: PEACH, o: clamp01(faultT * 2) },
    { n: nFalse, c: LIME, o: clamp01(falseT * 2) },
  ];
  let k = 0;
  groups.forEach((g, gi) => {
    for (let i = 0; i < g.n; i++, k++) {
      const c = k % cols, r = Math.floor(k / cols);
      cells.push(<rect key={`${gi}-${i}`} x={x0 + c * cell} y={y0 + r * cell} width={cell - 1} height={cell - 1} fill={g.c} opacity={g.o} />);
    }
  });
  const W = width - 120;
  const fw = (nCaught / nFlagged) * W;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <g opacity={clamp01(gridT * 2)}>
        {Array.from({ length: rows }, (_, r) => (
          <line key={r} x1={x0} x2={x0 + cols * cell - 1} y1={y0 + r * cell + cell / 2} y2={y0 + r * cell + cell / 2} stroke={withAlpha(CHOC, 0.75)} strokeWidth={cell - 1} strokeDasharray={`${cell - 1} 1`} />
        ))}
      </g>
      {cells}
      <g>
        {[
          { l: fill(labels.caught, { n: int(nCaught, lang) }), c: CORAL, o: clamp01(faultT * 2) },
          { l: fill(labels.missed, { n: int(nMissed, lang) }), c: PEACH, o: clamp01(faultT * 2) },
          { l: fill(labels.falseAlarm, { n: int(nFalse, lang) }), c: LIME, o: clamp01(falseT * 2) },
        ].map((g, i) => (
          <g key={i} opacity={g.o}>
            <rect x={60 + i * 290} y={532} width={18} height={18} fill={g.c} />
            <text x={86 + i * 290} y={548} {...plain} fontSize={fs - 4} fill={g.c}>{g.l}</text>
          </g>
        ))}
      </g>
      <g opacity={clamp01(sumT * 2)}>
        <text x={60} y={600} {...plain} fontSize={fs - 2} fill={colours.text.primary}>{fill(labels.flagged, { n: int(nFlagged, lang) })}</text>
        <rect x={60} y={614} width={fw} height={34} fill={CORAL} />
        <rect x={60 + fw} y={614} width={W - fw} height={34} fill={withAlpha(LIME, 0.75)} />
        <text x={60 + fw + 12} y={639} {...mono} fontSize={fs - 2} fill="#062826">{fill(labels.share, { p: pct(nCaught / nFlagged, lang) })}</text>
      </g>
    </svg>
  );
};

/** S5: Bayes' theorem, written out and filled in. */
export const BayesFormula: React.FC<{
  width: number;
  sensitivity: number;
  prior: number;
  pFlag: number;
  posterior: number;
  lang: string;
  labels: { post: string; like: string; prior: string; evidence: string; lhs: string; t1: string; t2: string; t3: string };
  step?: number;
}> = ({ width, sensitivity, prior, pFlag, posterior, lang, labels, step = 0 }) => {
  const cx = width / 2;
  const f = (v: number, d: number) => v.toLocaleString(lang === "en" ? "en-GB" : lang, { minimumFractionDigits: d, maximumFractionDigits: d });
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <g opacity={clamp01(step)}>
        <text x={cx} y={96} textAnchor="middle" {...mono} fill={PEACH}>{labels.lhs}</text>
        <text x={cx} y={124} textAnchor="middle" {...plain} fontSize={fs - 4} fill={PEACH}>{labels.post}</text>
        <text x={cx} y={170} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={34} fill={colours.text.primary}>=</text>
        <text x={cx - 180} y={226} textAnchor="middle" {...mono} fill={AQUA}>{labels.t1}</text>
        <text x={cx} y={226} textAnchor="middle" {...mono} fill={colours.text.primary}>×</text>
        <text x={cx + 180} y={226} textAnchor="middle" {...mono} fill={CORAL}>{labels.t2}</text>
        <text x={cx - 180} y={254} textAnchor="middle" {...plain} fontSize={fs - 4} fill={AQUA}>{labels.like}</text>
        <text x={cx + 180} y={254} textAnchor="middle" {...plain} fontSize={fs - 4} fill={CORAL}>{labels.prior}</text>
        <line x1={90} x2={width - 90} y1={276} y2={276} stroke={colours.text.primary} strokeWidth={3} />
        <text x={cx} y={320} textAnchor="middle" {...mono} fill={LIME}>{labels.t3}</text>
        <text x={cx} y={348} textAnchor="middle" {...plain} fontSize={fs - 4} fill={LIME}>{labels.evidence}</text>
      </g>
      <g opacity={clamp01(step - 1)}>
        <rect x={60} y={400} width={width - 120} height={230} rx={18} fill="rgba(230,246,245,0.06)" stroke={GRID} />
        <text x={cx - 110} y={466} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={40} fill={AQUA}>{f(sensitivity, 2)}</text>
        <text x={cx} y={466} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={40} fill={colours.text.primary}>×</text>
        <text x={cx + 110} y={466} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={40} fill={CORAL}>{f(prior, 3)}</text>
        <line x1={cx - 210} x2={cx + 210} y1={490} y2={490} stroke={colours.text.primary} strokeWidth={3} />
        <text x={cx} y={540} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={40} fill={LIME}>{f(pFlag, 4)}</text>
        <g opacity={clamp01(step - 2)}>
          <text x={cx + 250} y={504} {...mono} fontSize={40} fill={colours.text.primary}>=</text>
          <text x={cx + 300} y={504} fontFamily={fonts.mono} fontWeight={700} fontSize={40} fill={PEACH}>{pct(posterior, lang)}</text>
        </g>
        <text x={cx} y={600} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{int(Math.round(sensitivity * prior * 10000), lang)} ÷ {int(Math.round(pFlag * 10000), lang)} (per 10,000)</text>
      </g>
    </svg>
  );
};

/** S6: each new check updates the belief again. */
export const UpdateAgain: React.FC<{
  width: number;
  prior: number;
  posterior: number;
  posterior2: number;
  lang: string;
  labels: { before: string; one: string; two: string; note: string };
  reveal?: number;
}> = ({ width, prior, posterior, posterior2, lang, labels, reveal = 3 }) => {
  const items = [
    { l: labels.before, v: prior, c: CORAL },
    { l: labels.one, v: posterior, c: PEACH },
    { l: labels.two, v: posterior2, c: LIME },
  ];
  const B = 520, H = 380;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {[0, 0.25, 0.5, 0.75, 1].map((p) => (
        <g key={p}>
          <line x1={110} x2={width - 50} y1={B - p * H} y2={B - p * H} stroke={GRID} />
          <text x={96} y={B - p * H + 8} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{pct(p, lang)}</text>
        </g>
      ))}
      {items.map((it, i) => {
        const x = 170 + i * 250;
        const o = clamp01(reveal - i);
        const h = Math.max(it.v * H * o, 3);
        return (
          <g key={i} opacity={clamp01(o * 3)}>
            <rect x={x} y={B - h} width={140} height={h} rx={8} fill={it.c} />
            <text x={x + 70} y={B - h - 16} textAnchor="middle" {...mono} fill={it.c}>{formatNumber(it.v, it.v < 0.01 ? "percent1" : "percent0", lang)}</text>
            <text x={x + 70} y={B + 36} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{it.l}</text>
          </g>
        );
      })}
      <line x1={110} x2={width - 50} y1={B} y2={B} stroke={FRAME} />
      <text x={width / 2} y={630} textAnchor="middle" {...mono} fontSize={fs - 2} fill={PEACH} opacity={clamp01(reveal - 2)}>{labels.note}</text>
    </svg>
  );
};

/** S7: when faults are rarer, most flags are false alarms. */
export const BaseRate: React.FC<{
  width: number;
  posterior: number;
  posteriorRare: number;
  perBars: number;
  rarePerBars: number;
  rareOneIn: number;
  lang: string;
  labels: { title: string; rate: string; real: string; oneIn: string; ask: string };
  firstT?: number;
  rareT?: number;
  askT?: number;
}> = ({ width, posterior, posteriorRare, perBars, rarePerBars, rareOneIn, lang, labels, firstT = 1, rareT = 0, askT = 0 }) => {
  const W = width - 120;
  const row = (y: number, per: number, p: number, o: number, extra?: string) => (
    <g opacity={o}>
      <text x={60} y={y} {...plain} fill={colours.text.primary}>{fill(labels.rate, { n: int(per, lang) })}</text>
      <rect x={60} y={y + 18} width={W} height={50} fill={withAlpha(LIME, 0.6)} />
      <rect x={60} y={y + 18} width={Math.max(p * W, 3)} height={50} fill={CORAL} />
      <text x={60} y={y + 104} {...mono} fill={CORAL}>{fill(labels.real, { p: formatNumber(p, p < 0.01 ? "percent1" : "percent0", lang) })}</text>
      {extra && <text x={width - 60} y={y + 104} textAnchor="end" {...plain} fontSize={fs - 2} fill={colours.text.muted}>{extra}</text>}
    </g>
  );
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {row(130, perBars, posterior, clamp01(firstT * 2))}
      {row(330, rarePerBars, posteriorRare, clamp01(rareT * 2), fill(labels.oneIn, { n: int(rareOneIn, lang) }))}
      <text x={width / 2} y={610} textAnchor="middle" {...mono} fill={PEACH} opacity={clamp01(askT * 2)}>{labels.ask}</text>
    </svg>
  );
};
