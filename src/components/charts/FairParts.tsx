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
const YOUNG = AQUA;
const OLDER = PEACH;

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
const pct = (v: number, lang: string) => formatNumber(v, "percent0", lang);

const Tick: React.FC<{ x: number; y: number; col?: string }> = ({ x, y, col = LIME }) => (
  <path d={`M ${x} ${y} l 9 10 l 17 -20`} fill="none" stroke={col} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
);
const Cross: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <path d={`M ${x} ${y - 10} l 18 18 m 0 -18 l -18 18`} fill="none" stroke={CORAL} strokeWidth={4} strokeLinecap="round" />
);

/** S1: an application form, the model, and a shortlist forming. */
export const ApplicantForm: React.FC<{
  width: number;
  labels: { title: string; fields: { k: string; v: string }[]; model: string; learned: string; shortlist: string; names: string[] };
  formT?: number;
  modelT?: number;
  listT?: number;
}> = ({ width, labels, formT = 1, modelT = 0, listT = 0 }) => {
  const picks = [true, false, true, true, false, true];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <g opacity={clamp01(formT)}>
        <rect x={40} y={30} width={420} height={400} rx={18} fill="rgba(230,246,245,0.06)" stroke={FRAME} strokeWidth={2} />
        <text x={70} y={80} {...mono} fill={colours.text.primary}>{labels.title}</text>
        {labels.fields.map((f, i) => (
          <g key={i} opacity={clamp01(formT * labels.fields.length - i)}>
            <text x={70} y={136 + i * 60} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{f.k}</text>
            <rect x={70} y={146 + i * 60} width={360} height={2} fill={GRID} />
            <text x={430} y={136 + i * 60} textAnchor="end" {...mono} fontSize={fs - 2} fill={AQUA}>{f.v}</text>
          </g>
        ))}
      </g>
      <g opacity={clamp01(modelT)}>
        <path d="M 470 230 l 50 0 m -12 -12 l 12 12 l -12 12" fill="none" stroke={FRAME} strokeWidth={3} />
        <rect x={530} y={180} width={360} height={100} rx={16} fill={withAlpha(DUSK, 0.25)} stroke={DUSK} strokeWidth={2} />
        <text x={710} y={238} textAnchor="middle" {...mono} fill={DUSK}>{labels.model}</text>
        <text x={710} y={320} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>
          {labels.learned.split("\n").map((l, i) => <tspan key={i} x={710} dy={i ? 28 : 0}>{l}</tspan>)}
        </text>
      </g>
      <g opacity={clamp01(listT * 3)}>
        <text x={70} y={490} {...mono} fill={colours.text.primary}>{labels.shortlist}</text>
        {labels.names.map((n, i) => {
          const x = 70 + (i % 3) * 270, y = 546 + Math.floor(i / 3) * 56;
          const o = clamp01(listT * labels.names.length - i);
          return (
            <g key={i} opacity={o}>
              <rect x={x} y={y - 34} width={250} height={46} rx={10} fill="rgba(230,246,245,0.06)" stroke={GRID} />
              <text x={x + 20} y={y - 4} {...plain} fill={colours.text.primary}>{n}</text>
              {picks[i] ? <Tick x={x + 206} y={y - 12} /> : <Cross x={x + 208} y={y - 10} />}
            </g>
          );
        })}
      </g>
    </svg>
  );
};

const PairBars: React.FC<{
  x: number; y: number; w: number; h: number; a: number; b: number; t: number; lang: string; title?: string; la: string; lb: string; vmax?: number;
}> = ({ x, y, w, h, a, b, t, lang, title, la, lb, vmax = 0.8 }) => {
  const bw = w * 0.32, gap = w * 0.12, x0 = x + (w - 2 * bw - gap) / 2;
  const bar = (v: number, i: number, col: string, lab: string) => {
    const hh = (v / vmax) * h * clamp01(t);
    const bx = x0 + i * (bw + gap);
    return (
      <g key={i}>
        <rect x={bx} y={y + h - hh} width={bw} height={hh} rx={8} fill={col} />
        <text x={bx + bw / 2} y={y + h - hh - 14} textAnchor="middle" {...mono} fontSize={fs + 6} fill={colours.text.primary} opacity={t > 0.3 ? 1 : 0}>{pct(v, lang)}</text>
        <text x={bx + bw / 2} y={y + h + 34} textAnchor="middle" {...plain} fontSize={fs - 2} fill={col}>{lab}</text>
      </g>
    );
  };
  return (
    <g>
      {title && <text x={x + w / 2} y={y - 50} textAnchor="middle" {...mono} fill={colours.text.primary}>{title}</text>}
      <line x1={x} x2={x + w} y1={y + h} y2={y + h} stroke={FRAME} />
      {bar(a, 0, YOUNG, la)}
      {bar(b, 1, OLDER, lb)}
    </g>
  );
};

/** S2: accurate overall; the shortlist split by age. */
export const GroupRates: React.FC<{
  width: number;
  acc: number;
  rateYoung: number;
  rateOlder: number;
  lang: string;
  labels: { acc: string; split: string; young: string; older: string };
  accT?: number;
  splitT?: number;
}> = ({ width, acc, rateYoung, rateOlder, lang, labels, accT = 0, splitT = 0 }) => (
  <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
    <g opacity={clamp01(accT)}>
      <text x={width / 2} y={56} textAnchor="middle" {...mono} fill={colours.text.muted}>{labels.acc}</text>
      <text x={width / 2} y={150} textAnchor="middle" fontFamily={fonts.sans} fontWeight={800} fontSize={96} fill={LIME}>{pct(acc * clamp01(accT), lang)}</text>
    </g>
    <g opacity={clamp01(splitT * 3)}>
      <PairBars x={150} y={290} w={width - 300} h={300} a={rateYoung} b={rateOlder} t={splitT} lang={lang} title={labels.split} la={labels.young} lb={labels.older} vmax={0.45} />
    </g>
  </svg>
);

/** S3: history (mostly school leavers, older applicants who would have stayed rarely hired) and proxies that track age. */
export const ProxyView: React.FC<{
  width: number;
  olderSharePast: number;
  offeredYoung: number;
  offeredOlder: number;
  proxyCorr: Record<string, number>;
  lang: string;
  labels: { past: string; youngShare: string; offered: string; young: string; older: string; features: string; age: string; removed: string; proxies: Record<string, string>; tracks: string };
  histT?: number;
  offerT?: number;
  ageT?: number;
  proxyT?: number;
}> = ({ width, olderSharePast, offeredYoung, offeredOlder, proxyCorr, lang, labels, histT = 0, offerT = 0, ageT = 0, proxyT = 0 }) => {
  const L = 60, W = width - 120;
  const yShare = 1 - olderSharePast;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <g opacity={clamp01(histT)}>
        <text x={L} y={50} {...mono} fill={colours.text.primary}>{labels.past}</text>
        <rect x={L} y={70} width={W * yShare * clamp01(histT)} height={44} rx={8} fill={YOUNG} />
        <rect x={L + W * yShare} y={70} width={W * olderSharePast} height={44} rx={8} fill={OLDER} opacity={clamp01(histT * 2 - 1)} />
        <text x={L + 16} y={101} {...mono} fill={INK}>{fill(labels.youngShare, { p: pct(yShare, lang) })}</text>
      </g>
      <g opacity={clamp01(offerT)}>
        <text x={L} y={170} {...plain} fill={colours.text.primary}>{labels.offered}</text>
        {[{ v: offeredYoung, col: YOUNG, l: labels.young }, { v: offeredOlder, col: OLDER, l: labels.older }].map((r, i) => (
          <g key={i}>
            <text x={L} y={216 + i * 48} {...plain} fill={r.col}>{r.l}</text>
            <rect x={L + 230} y={194 + i * 48} width={(W - 340) * r.v * clamp01(offerT)} height={30} rx={6} fill={r.col} />
            <text x={L + 230 + (W - 340) * r.v + 14} y={218 + i * 48} {...mono} fill={colours.text.primary}>{pct(r.v, lang)}</text>
          </g>
        ))}
      </g>
      <g opacity={clamp01(ageT)}>
        <line x1={L} x2={L + W} y1={300} y2={300} stroke={GRID} />
        <text x={L} y={346} {...mono} fill={colours.text.primary}>{labels.features}</text>
        <text x={L} y={396} {...mono} fill={colours.text.muted}>{labels.age}</text>
        <line x1={L - 6} x2={L + 80} y1={388} y2={388} stroke={CORAL} strokeWidth={4} />
        <text x={L + 110} y={396} {...plain} fill={CORAL}>{labels.removed}</text>
      </g>
      <g opacity={clamp01(proxyT * 2)}>
        {Object.entries(proxyCorr).map(([k, r], i) => {
          const y = 470 + i * 90;
          const o = clamp01(proxyT * 2 - i);
          return (
            <g key={k} opacity={o}>
              <text x={L} y={y} {...mono} fill={PEACH}>{labels.proxies[k] ?? k}</text>
              <rect x={L} y={y + 16} width={(W - 300) * r * o} height={26} rx={6} fill={withAlpha(PEACH, 0.7)} />
              <text x={L + (W - 300) * r + 16} y={y + 38} {...plain} fill={colours.text.primary}>{fill(labels.tracks, { r: formatNumber(r, "fixed2", lang) })}</text>
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/** S4: two fairness measures by group. */
export const TwoMeasures: React.FC<{
  width: number;
  rateYoung: number;
  rateOlder: number;
  tprYoung: number;
  tprOlder: number;
  lang: string;
  labels: { rate: string; tpr: string; young: string; older: string };
  rateT?: number;
  tprT?: number;
}> = ({ width, rateYoung, rateOlder, tprYoung, tprOlder, lang, labels, rateT = 0, tprT = 0 }) => {
  const w = (width - 120) / 2;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <g opacity={clamp01(rateT * 3)}>
        <PairBars x={40} y={170} w={w} h={380} a={rateYoung} b={rateOlder} t={rateT} lang={lang} la={labels.young} lb={labels.older} />
        {labels.rate.split("\n").map((l, i) => <text key={i} x={40 + w / 2} y={60 + i * 34} textAnchor="middle" {...mono} fill={colours.text.primary}>{l}</text>)}
      </g>
      <g opacity={clamp01(tprT * 3)}>
        <PairBars x={80 + w} y={170} w={w} h={380} a={tprYoung} b={tprOlder} t={tprT} lang={lang} la={labels.young} lb={labels.older} />
        {labels.tpr.split("\n").map((l, i) => <text key={i} x={80 + w + w / 2} y={60 + i * 34} textAnchor="middle" {...mono} fill={colours.text.primary}>{l}</text>)}
      </g>
    </svg>
  );
};

type Pair = { young: number; older: number };

/** S5: group cut-offs can make one measure equal, but then the other drifts apart. */
export const TradeOff: React.FC<{
  width: number;
  eqRate: { rate: Pair; tpr: Pair };
  eqTpr: { rate: Pair; tpr: Pair };
  lang: string;
  labels: { title: string; a: string; b: string; rate: string; tpr: string; equal: string; apart: string; young: string; older: string };
  aT?: number;
  bT?: number;
}> = ({ width, eqRate, eqTpr, lang, labels, aT = 0, bT = 0 }) => {
  const card = (y: number, title: string, d: { rate: Pair; tpr: Pair }, equalKey: "rate" | "tpr", t: number) => (
    <g opacity={clamp01(t)}>
      <rect x={40} y={y} width={width - 80} height={230} rx={18} fill="rgba(230,246,245,0.06)" stroke={FRAME} />
      <text x={70} y={y + 46} {...mono} fill={colours.text.primary}>{title}</text>
      {(["rate", "tpr"] as const).map((k, i) => {
        const eq = k === equalKey;
        const col = eq ? LIME : CORAL;
        const ry = y + 104 + i * 70;
        return (
          <g key={k}>
            <text x={70} y={ry} {...plain} fill={colours.text.primary}>{k === "rate" ? labels.rate : labels.tpr}</text>
            <text x={540} y={ry} textAnchor="end" {...mono} fill={YOUNG}>{pct(d[k].young, lang)}</text>
            <text x={566} y={ry} textAnchor="middle" {...plain} fill={colours.text.muted}>/</text>
            <text x={592} y={ry} {...mono} fill={OLDER}>{pct(d[k].older, lang)}</text>
            <text x={width - 70} y={ry} textAnchor="end" {...mono} fill={col}>{eq ? labels.equal : labels.apart}</text>
          </g>
        );
      })}
    </g>
  );
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={40} textAnchor="middle" {...plain} fill={colours.text.muted}>{fill(labels.title, {})}</text>
      <text x={width / 2} y={76} textAnchor="middle" {...mono} fill={YOUNG}>{labels.young}<tspan fill={colours.text.muted}> / </tspan><tspan fill={OLDER}>{labels.older}</tspan></text>
      {card(100, labels.a, eqRate, "rate", aT)}
      {card(360, labels.b, eqTpr, "tpr", bT)}
      <g opacity={clamp01(bT)} transform={`translate(${width / 2} 640)`}>
        <line x1={-110} x2={110} y1={-14} y2={6} stroke={FRAME} strokeWidth={4} />
        <path d="M -8 20 L 0 -4 L 8 20 Z" fill={FRAME} />
        <circle cx={-110} cy={-14} r={12} fill={YOUNG} />
        <circle cx={110} cy={6} r={12} fill={OLDER} />
      </g>
    </svg>
  );
};

/** S6: a checklist, then the gap in shortlisting among those who would stay, before and after removing proxies. */
export const FixList: React.FC<{
  width: number;
  before: { young: { tpr: number }; older: { tpr: number } };
  after: { young: { tpr: number }; older: { tpr: number } };
  gapBeforePts: number;
  gapAfterPts: number;
  lang: string;
  labels: { items: string[]; measure: string; before: string; after: string; gap: string };
  reveal?: number;
  fixT?: number;
}> = ({ width, before, after, gapBeforePts, gapAfterPts, lang, labels, reveal = 0, fixT = 0 }) => {
  const H = 170, top = 440, vmax = 0.7, bw = 70;
  const bars = (cx: number, d: { young: { tpr: number }; older: { tpr: number } }, title: string, gap: number, t: number) => (
    <g opacity={clamp01(t * 2)}>
      <text x={cx} y={top - 30} textAnchor="middle" {...mono} fill={colours.text.primary}>{title}</text>
      {[d.young.tpr, d.older.tpr].map((v, i) => {
        const h = (v / vmax) * H * clamp01(t);
        const x = cx - bw - 6 + i * (bw + 12);
        return (
          <g key={i}>
            <rect x={x} y={top + H - h} width={bw} height={h} rx={6} fill={i ? OLDER : YOUNG} />
            <text x={x + bw / 2} y={top + H - h - 10} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.primary}>{pct(v, lang)}</text>
          </g>
        );
      })}
      <text x={cx} y={top + H + 40} textAnchor="middle" {...mono} fill={gap > 10 ? CORAL : LIME}>{fill(labels.gap, { n: formatNumber(gap, "int", lang) })}</text>
    </g>
  );
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {labels.items.map((s, i) => {
        const o = clamp01(reveal - i);
        return (
          <g key={i} opacity={o}>
            <Tick x={60} y={52 + i * 54} />
            <text x={104} y={60 + i * 54} {...plain} fill={colours.text.primary}>{s}</text>
          </g>
        );
      })}
      <text x={width / 2} y={354} textAnchor="middle" {...plain} fill={colours.text.muted} opacity={clamp01(fixT * 2)}>{labels.measure}</text>
      {bars(width * 0.28, before, labels.before, gapBeforePts, Math.min(1, fixT * 2))}
      {bars(width * 0.72, after, labels.after, gapAfterPts, clamp01(fixT * 2 - 1))}
    </svg>
  );
};

/** S7: protected characteristics, a model card, and the gap tracked after launch. */
export const FairWatch: React.FC<{
  width: number;
  labels: { law: string; chars: string[]; card: string; cardRows: string[]; dash: string };
  charsT?: number;
  cardT?: number;
  dashT?: number;
}> = ({ width, labels, charsT = 0, cardT = 0, dashT = 0 }) => {
  const chipW = (width - 100) / 3;
  const pts = Array.from({ length: 12 }, (_, i) => [i, 0.5 + 0.18 * Math.sin(i * 1.3) * Math.exp(-i / 10)]);
  const dx = (i: number) => 520 + (i / 11) * 340, dy = (v: number) => 640 - v * 220;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={40} textAnchor="middle" {...mono} fill={colours.text.primary} opacity={clamp01(charsT * 3)}>{labels.law}</text>
      {labels.chars.map((c, i) => {
        const x = 50 + (i % 3) * chipW, y = 60 + Math.floor(i / 3) * 70;
        const o = clamp01(charsT * labels.chars.length - i);
        const hi = i === 0;
        return (
          <g key={i} opacity={o}>
            <rect x={x + 6} y={y} width={chipW - 12} height={58} rx={16} fill={hi ? withAlpha(PEACH, 0.3) : "rgba(230,246,245,0.07)"} stroke={hi ? PEACH : GRID} strokeWidth={2} />
            {c.split("\n").map((l, j, all) => (
              <text key={j} x={x + chipW / 2} y={y + 37 + (j - (all.length - 1) / 2) * 24} textAnchor="middle" {...plain} fontSize={fs - 6} fill={hi ? PEACH : colours.text.primary}>{l}</text>
            ))}
          </g>
        );
      })}
      <g opacity={clamp01(cardT)}>
        <rect x={50} y={290} width={420} height={370} rx={16} fill="rgba(230,246,245,0.06)" stroke={FRAME} />
        <text x={76} y={334} {...mono} fill={AQUA}>{labels.card}</text>
        {labels.cardRows.map((r, i) => (
          <g key={i}>
            <Tick x={76} y={382 + i * 56} col={AQUA} />
            <text x={116} y={390 + i * 56} {...plain} fontSize={fs - 4} fill={colours.text.primary}>{r}</text>
          </g>
        ))}
      </g>
      <g opacity={clamp01(dashT)}>
        <rect x={500} y={290} width={386} height={370} rx={16} fill="rgba(230,246,245,0.06)" stroke={FRAME} />
        {labels.dash.split("\n").map((l, i) => <text key={i} x={524} y={334 + i * 32} {...mono} fontSize={fs - 2} fill={LIME}>{l}</text>)}
        <line x1={520} x2={860} y1={dy(0)} y2={dy(0)} stroke={GRID} />
        <path d={pts.slice(0, Math.max(2, Math.round(clamp01(dashT) * 12))).map(([i, v], j) => `${j ? "L" : "M"} ${dx(i)} ${dy(v)}`).join(" ")} fill="none" stroke={LIME} strokeWidth={4} />
      </g>
    </svg>
  );
};
