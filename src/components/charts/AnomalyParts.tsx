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
const DOT = "rgba(230,246,245,0.55)";

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
const money = (v: number, lang: string) => "£" + formatNumber(v, v >= 100 || Number.isInteger(v) ? "int" : "fixed2", lang);
const clock = (h: number) => `${String(Math.floor(h)).padStart(2, "0")}:00`;

type Claim = { cat: string; amount: number; hour: number };

/** S1: ordinary claims arriving, a month's counter, and the auditors' limited time. */
export const ClaimFeed: React.FC<{
  width: number;
  feed: Claim[];
  nClaims: number;
  lang: string;
  labels: { title: string; claims: string; audit: string; cats: Record<string, string> };
  feedT?: number;
  countT?: number;
  auditT?: number;
}> = ({ width, feed, nClaims, lang, labels, feedT = 1, countT = 0, auditT = 0 }) => {
  const rowH = 50;
  const x0 = 90, x1 = width - 90;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {feed.map((c, i) => {
        const o = clamp01(feedT * feed.length - i);
        const y = 84 + i * rowH;
        return (
          <g key={i} opacity={o} transform={`translate(0 ${(1 - o) * 14})`}>
            <rect x={x0} y={y} width={x1 - x0} height={rowH - 10} rx={10} fill="rgba(230,246,245,0.06)" stroke={GRID} />
            <text x={x0 + 22} y={y + 29} {...plain} fill={colours.text.primary}>{labels.cats[c.cat] ?? c.cat}</text>
            <text x={x0 + 360} y={y + 29} {...plain} fill={colours.text.muted}>{clock(c.hour)}</text>
            <text x={x1 - 22} y={y + 29} textAnchor="end" {...mono} fill={AQUA}>{money(c.amount, lang)}</text>
          </g>
        );
      })}
      <g opacity={clamp01(countT * 3)}>
        <text x={width / 2} y={560} textAnchor="middle" fontFamily={fonts.sans} fontWeight={800} fontSize={84} fill={colours.text.primary}>
          {formatNumber(Math.round(clamp01(countT) * nClaims), "int", lang)}
        </text>
        <text x={width / 2} y={600} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.claims}</text>
      </g>
      <g opacity={clamp01(auditT)}>
        <rect x={140} y={626} width={width - 280} height={54} rx={27} fill={withAlpha(PEACH, 0.16)} stroke={PEACH} strokeWidth={2} />
        <text x={width / 2} y={661} textAnchor="middle" {...mono} fill={PEACH}>{labels.audit}</text>
      </g>
    </svg>
  );
};

type CloudPt = { amount: number; hour: number; odd: boolean };

/** S2: every claim as a dot, amount (log scale) against time of day; no labels. Odd dots ringed later. */
export const ClaimCloud: React.FC<{
  width: number;
  cloud: CloudPt[];
  lang: string;
  labels: { title: string; x: string; y: string; odd: string };
  dotsT?: number;
  oddT?: number;
}> = ({ width, cloud, lang, labels, dotsT = 1, oddT = 0 }) => {
  const L = 150, R = width - 50, T = 90, B = 520;
  const xs = (h: number) => L + ((h + 0.5) / 24) * (R - L);
  const lmin = Math.log10(2), lmax = Math.log10(30000);
  const ys = (a: number) => B - ((Math.log10(a) - lmin) / (lmax - lmin)) * (B - T);
  const n = cloud.length;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {[10, 100, 1000, 10000].map((a) => (
        <g key={a}>
          <line x1={L} x2={R} y1={ys(a)} y2={ys(a)} stroke={GRID} />
          <text x={L - 12} y={ys(a) + 9} textAnchor="end" {...plain} fill={colours.text.muted}>{money(a, lang)}</text>
        </g>
      ))}
      {[0, 6, 12, 18].map((h) => (
        <text key={h} x={xs(h)} y={B + 38} textAnchor="middle" {...plain} fill={colours.text.muted}>{clock(h)}</text>
      ))}
      <line x1={L} x2={R} y1={B} y2={B} stroke={FRAME} />
      <line x1={L} x2={L} y1={T} y2={B} stroke={FRAME} />
      <text x={(L + R) / 2} y={B + 74} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.x}</text>
      <text x={26} y={(T + B) / 2} textAnchor="middle" {...plain} fill={colours.text.muted} transform={`rotate(-90 26 ${(T + B) / 2})`}>{labels.y}</text>
      {cloud.map((c, i) => {
        const o = clamp01(dotsT * n * 1.2 - i * 1.0 + 1);
        if (o <= 0) return null;
        const hi = c.odd ? clamp01(oddT) : 0;
        return (
          <g key={i} opacity={o}>
            <circle cx={xs(c.hour)} cy={ys(c.amount)} r={c.odd ? 5 + hi * 2 : 4.5} fill={c.odd && hi > 0 ? CORAL : withAlpha(AQUA, 0.55 - 0.25 * clamp01(oddT))} />
            {c.odd && hi > 0 && <circle cx={xs(c.hour)} cy={ys(c.amount)} r={13} fill="none" stroke={CORAL} strokeWidth={2} opacity={hi} />}
          </g>
        );
      })}
      <text x={width / 2} y={648} textAnchor="middle" {...mono} fill={CORAL} opacity={clamp01(oddT)}>{labels.odd}</text>
    </svg>
  );
};

/** S3: one column at a time. An amount rule catches the £900 hotel night; the 3 a.m. taxi passes every column. */
export const OneColumn: React.FC<{
  width: number;
  hist: number[];
  cut: number;
  usual: number;
  taxi: { amount: number; taxisCheaper: number; nAtThree: number; nWeekend: number; nFromNonTravellers: number };
  lang: string;
  labels: { rule: string; hotels: string; caught: string; taxi: string; rows: string[]; missed: string };
  histT?: number;
  cutT?: number;
  taxiT?: number;
  rowsT?: number;
  missT?: number;
}> = ({ width, hist, cut, usual, taxi, lang, labels, histT = 1, cutT = 0, taxiT = 0, rowsT = 0, missT = 0 }) => {
  const L = 70, R = width - 50, T = 100, B = 280;
  const xs = (a: number) => L + (a / 1000) * (R - L);
  const bw = (R - L) / hist.length;
  const ys = (n: number) => (n <= 0 ? 0 : Math.max(5, Math.sqrt(n / 400) * (B - T)));
  const vars = {
    cheaper: formatNumber(1 - taxi.taxisCheaper, "percent0", lang),
    three: formatNumber(taxi.nAtThree, "int", lang),
    weekend: formatNumber(taxi.nWeekend, "int", lang),
    non: formatNumber(taxi.nFromNonTravellers, "int", lang),
    amount: money(taxi.amount, lang),
    cut: money(cut, lang),
    usual: money(usual, lang),
  };
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{fill(labels.rule, vars)}</text>
      <text x={L} y={86} {...plain} fill={colours.text.muted}>{fill(labels.hotels, vars)}</text>
      {hist.map((n, i) => {
        const a = (i + 0.5) * (1000 / hist.length);
        const over = a > cut && clamp01(cutT) > 0;
        const h = ys(n) * clamp01(histT);
        return <rect key={i} x={L + i * bw + 2} y={B - h} width={bw - 4} height={h} fill={over ? CORAL : withAlpha(AQUA, 0.75)} />;
      })}
      <line x1={L} x2={R} y1={B} y2={B} stroke={FRAME} />
      {[0, 250, 500, 750, 1000].map((a) => (
        <text key={a} x={xs(a)} y={B + 32} textAnchor="middle" {...plain} fill={colours.text.muted}>{money(a, lang)}</text>
      ))}
      <g opacity={clamp01(cutT)}>
        <line x1={xs(cut)} x2={xs(cut)} y1={T - 8} y2={B} stroke={CORAL} strokeWidth={3} strokeDasharray="10 7" />
        <text x={xs(cut) + 12} y={T + 16} {...mono} fill={CORAL}>{fill(labels.caught, vars)}</text>
      </g>
      <g opacity={clamp01(taxiT)}>
        <rect x={50} y={350} width={width - 100} height={70} rx={14} fill={withAlpha(PEACH, 0.14)} stroke={PEACH} strokeWidth={2} />
        <text x={width / 2} y={395} textAnchor="middle" {...mono} fill={PEACH}>{fill(labels.taxi, vars)}</text>
        {labels.rows.map((r, i) => {
          const o = clamp01(rowsT * labels.rows.length - i);
          const y = 466 + i * 48;
          return (
            <g key={i} opacity={o}>
              <path d={`M ${76} ${y - 8} l 9 10 l 17 -20`} fill="none" stroke={LIME} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
              <text x={120} y={y} {...plain} fill={colours.text.primary}>{fill(r, vars)}</text>
            </g>
          );
        })}
      </g>
      <text x={width / 2} y={676} textAnchor="middle" {...mono} fill={CORAL} opacity={clamp01(missT)}>{labels.missed}</text>
    </svg>
  );
};

type Cut = { f: number; v: number; box: number[]; depth: number };

/** S4: one real random isolation tree on two columns. Cuts isolate the odd claim quickly; a typical one takes many. */
export const IsoCuts: React.FC<{
  width: number;
  points: number[][];
  odd: number;
  normal: number;
  cutsOdd: Cut[];
  cutsNormal: Cut[];
  avgOdd: number;
  avgNormal: number;
  trees: number;
  lang: string;
  labels: { title: string; x: string; y: string; odd: string; normal: string; avg: string; note: string };
  oddT?: number;
  normT?: number;
  avgT?: number;
}> = ({ width, points, odd, normal, cutsOdd, cutsNormal, avgOdd, avgNormal, trees, lang, labels, oddT = 0, normT = 0, avgT = 0 }) => {
  const L = 110, R = width - 40, T = 80, B = 470;
  const xs = (h: number) => L + (h / 24) * (R - L);
  const ys = (t: number) => B - ((t + 1) / 42) * (B - T);
  const region = (p: number[], cuts: Cut[], k: number) => {
    let [x1, y1, x2, y2] = [-0.5, -1, 24, 41];
    for (const c of cuts.slice(0, k)) {
      if (c.f === 0) {
        if (p[0] < c.v) x2 = c.v; else x1 = c.v;
      } else if (p[1] < c.v) y2 = c.v; else y1 = c.v;
    }
    return { x: xs(x1), y: ys(y2), w: xs(x2) - xs(x1), h: ys(y1) - ys(y2) };
  };
  const drawCuts = (cuts: Cut[], t: number, col: string, fade: number) =>
    cuts.map((c, i) => {
      const o = clamp01(t - i) * fade;
      if (o <= 0) return null;
      const [bx1, by1, bx2, by2] = c.box;
      return c.f === 0 ? (
        <line key={i} x1={xs(c.v)} x2={xs(c.v)} y1={ys(Math.min(by2, 41))} y2={ys(Math.max(by1, -1))} stroke={col} strokeWidth={3} opacity={o} />
      ) : (
        <line key={i} x1={xs(Math.max(bx1, -0.5))} x2={xs(Math.min(bx2, 24))} y1={ys(c.v)} y2={ys(c.v)} stroke={col} strokeWidth={3} opacity={o} />
      );
    });
  const po = points[odd], pn = points[normal];
  const kOdd = Math.min(cutsOdd.length, Math.floor(oddT));
  const kNorm = Math.min(cutsNormal.length, Math.floor(normT));
  const ro = region(po, cutsOdd, kOdd);
  const rn = region(pn, cutsNormal, kNorm);
  const inNorm = normT > 0;
  const oddDone = oddT >= cutsOdd.length;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {[0, 6, 12, 18, 24].map((h) => (
        <text key={h} x={xs(h)} y={B + 34} textAnchor="middle" {...plain} fill={colours.text.muted}>{clock(h)}</text>
      ))}
      {[0, 10, 20, 30, 40].map((t) => (
        <text key={t} x={L - 14} y={ys(t) + 9} textAnchor="end" {...plain} fill={colours.text.muted}>{t}</text>
      ))}
      <rect x={xs(-0.5)} y={ys(41)} width={xs(24) - xs(-0.5)} height={ys(-1) - ys(41)} fill="none" stroke={FRAME} />
      <text x={(L + R) / 2} y={B + 72} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.x}</text>
      <text x={30} y={(T + B) / 2} textAnchor="middle" {...plain} fill={colours.text.muted} transform={`rotate(-90 30 ${(T + B) / 2})`}>{labels.y}</text>
      {oddT > 0 && !inNorm && <rect {...{ x: ro.x, y: ro.y, width: ro.w, height: ro.h }} fill={withAlpha(CORAL, 0.14)} />}
      {inNorm && <rect {...{ x: rn.x, y: rn.y, width: rn.w, height: rn.h }} fill={withAlpha(AQUA, 0.16)} />}
      {points.map((p, i) =>
        i === odd || i === normal ? null : <circle key={i} cx={xs(p[0])} cy={ys(p[1])} r={4.5} fill={DOT} />,
      )}
      {drawCuts(cutsOdd, oddT, CORAL, inNorm ? 0.25 : 1)}
      {drawCuts(cutsNormal, normT, AQUA, 1)}
      <circle cx={xs(po[0])} cy={ys(po[1])} r={10} fill={CORAL} stroke="#061A1C" strokeWidth={2} />
      <circle cx={xs(pn[0])} cy={ys(pn[1])} r={10} fill={AQUA} stroke="#061A1C" strokeWidth={2} opacity={inNorm || oddDone ? 1 : 0.9} />
      <text x={L} y={B + 112} {...mono} fill={CORAL} opacity={oddT > 0 ? 1 : 0}>
        {fill(labels.odd, { n: formatNumber(Math.max(kOdd, 0), "int", lang) })}
      </text>
      <text x={L} y={B + 146} {...mono} fill={AQUA} opacity={inNorm ? 1 : 0}>
        {fill(labels.normal, { n: formatNumber(kNorm, "int", lang) })}
      </text>
      <g opacity={clamp01(avgT)}>
        <text x={width / 2} y={B + 182} textAnchor="middle" {...plain} fill={colours.text.primary}>
          {fill(labels.avg, { trees: formatNumber(trees, "int", lang), a: formatNumber(avgOdd, "fixed1", lang), b: formatNumber(avgNormal, "fixed1", lang) })}
        </text>
      </g>
      <text x={R} y={70} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.note}</text>
    </svg>
  );
};

/** S5: every claim's score, most unusual first; a slider sets how many go to the auditors. */
export const ScoreSlider: React.FC<{
  width: number;
  curve: { rank: number; s: number }[];
  nFlag: number;
  nClaims: number;
  flagPct: number;
  lang: string;
  labels: { title: string; x: string; y: string; flag: string; more: string };
  curveT?: number;
  flagT?: number;
}> = ({ width, curve, nFlag, nClaims, flagPct, lang, labels, curveT = 1, flagT = 0 }) => {
  const L = 110, R = width - 50, T = 110, B = 520;
  const maxRank = 1000;
  const pts = curve.filter((c) => c.rank <= maxRank);
  const smin = 0.45, smax = 0.75;
  const xs = (r: number) => L + (r / maxRank) * (R - L);
  const ys = (s: number) => B - ((s - smin) / (smax - smin)) * (B - T);
  const shown = pts.filter((c) => c.rank <= clamp01(curveT) * maxRank);
  const d = shown.map((c, i) => `${i ? "L" : "M"} ${xs(c.rank).toFixed(1)} ${ys(Math.max(c.s, smin)).toFixed(1)}`).join(" ");
  const k = Math.round(clamp01(flagT) * nFlag);
  const vars = { pct: formatNumber(flagPct, "percent0", lang), n: formatNumber(k, "int", lang), total: formatNumber(nClaims, "int", lang) };
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {[0.5, 0.6, 0.7].map((s) => (
        <g key={s}>
          <line x1={L} x2={R} y1={ys(s)} y2={ys(s)} stroke={GRID} />
          <text x={L - 12} y={ys(s) + 9} textAnchor="end" {...plain} fill={colours.text.muted}>{formatNumber(s, "fixed1", lang)}</text>
        </g>
      ))}
      {[0, 250, 500, 750, 1000].map((r) => (
        <text key={r} x={xs(r)} y={B + 34} textAnchor="middle" {...plain} fill={colours.text.muted}>{formatNumber(r, "int", lang)}</text>
      ))}
      <line x1={L} x2={R} y1={B} y2={B} stroke={FRAME} />
      <line x1={L} x2={L} y1={T} y2={B} stroke={FRAME} />
      <text x={(L + R) / 2} y={B + 72} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.x}</text>
      <text x={34} y={(T + B) / 2} textAnchor="middle" {...plain} fill={colours.text.muted} transform={`rotate(-90 34 ${(T + B) / 2})`}>{labels.y}</text>
      {k > 0 && <rect x={L} y={T} width={xs(k) - L} height={B - T} fill={withAlpha(CORAL, 0.2)} />}
      <path d={d} fill="none" stroke={AQUA} strokeWidth={4} />
      {flagT > 0 && (
        <g>
          <line x1={xs(k)} x2={xs(k)} y1={T - 10} y2={B} stroke={CORAL} strokeWidth={3} />
          <circle cx={xs(k)} cy={T - 10} r={11} fill={CORAL} />
          <text x={xs(k) + 22} y={T + 4} {...mono} fill={CORAL}>{fill(labels.flag, vars)}</text>
        </g>
      )}
      <text x={R} y={B + 110} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{fill(labels.more, vars)}</text>
    </svg>
  );
};

const KIND_COL: Record<string, string> = { personal: CORAL, currency: PEACH, hotel: DUSK, duplicate: LIME, overclaim: AQUA };

/** S6: what the auditors found in the flagged claims, against a random sample of the same size. */
export const AuditGrid: React.FC<{
  width: number;
  nFlag: number;
  caught: Record<string, number>;
  randomKinds: Record<string, number>;
  lang: string;
  labels: { flagged: string; random: string; found: string; kinds: Record<string, string> };
  gridT?: number;
  hitT?: number;
  randT?: number;
}> = ({ width, nFlag, caught, randomKinds, lang, labels, gridT = 1, hitT = 0, randT = 0 }) => {
  const group = (c: Record<string, number>) => ({
    personal: (c.personal ?? 0) + (c.taxi3am ?? 0),
    currency: c.currency ?? 0,
    hotel: c.hotel900 ?? 0,
    duplicate: c.duplicate ?? 0,
    overclaim: c.overclaim ?? 0,
  });
  const gf = group(caught), gr = group(randomKinds);
  const seq = (g: Record<string, number>) => Object.entries(g).flatMap(([k, n]) => Array(n).fill(k) as string[]);
  const sf = seq(gf), sr = seq(gr);
  const cols = 12, cell = 28;
  const grid = (x0: number, hits: string[], t: number, title: string) => {
    const nHits = Math.round(clamp01(t) * hits.length);
    return (
      <g>
        <text x={x0 + (cols * cell) / 2} y={96} textAnchor="middle" {...mono} fill={colours.text.primary}>{title}</text>
        {Array.from({ length: nFlag }, (_, i) => {
          const o = clamp01(gridT * nFlag * 1.1 - i);
          const col = i < nHits ? KIND_COL[hits[i]] : "rgba(230,246,245,0.12)";
          return <rect key={i} x={x0 + (i % cols) * cell} y={116 + Math.floor(i / cols) * cell} width={cell - 5} height={cell - 5} rx={4} fill={col} opacity={o} />;
        })}
        <text x={x0 + (cols * cell) / 2} y={116 + Math.ceil(nFlag / cols) * cell + 40} textAnchor="middle" {...mono} fontSize={fs + 6} fill={colours.text.primary} opacity={t > 0 ? 1 : 0}>
          {fill(labels.found, { n: formatNumber(nHits, "int", lang) })}
        </text>
      </g>
    );
  };
  const legend = (["personal", "currency", "hotel", "duplicate", "overclaim"] as const).filter((k) => gf[k] + gr[k] > 0);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {grid(54, sf, hitT, fill(labels.flagged, { n: formatNumber(nFlag, "int", lang) }))}
      {grid(width - 54 - cols * cell, sr, randT, fill(labels.random, { n: formatNumber(nFlag, "int", lang) }))}
      <g opacity={clamp01(hitT * 2)}>
        {legend.map((k, i) => {
          const x = 70 + (i % 2) * 420, y = 600 + Math.floor(i / 2) * 32;
          return (
            <g key={k}>
              <rect x={x} y={y - 20} width={22} height={22} rx={4} fill={KIND_COL[k]} />
              <text x={x + 32} y={y} {...plain} fontSize={fs - 2} fill={colours.text.primary}>{labels.kinds[k]}</text>
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/** S7: unusual isn't wrong (the Tokyo trip), wrong isn't always unusual (overclaims, duplicates), a person in the loop. */
export const AnomalyWatch: React.FC<{
  width: number;
  tokyo: { items: { cat: string; amount: number; hour: number; flagged: boolean }[] };
  overclaim: { n: number; flagged: number; factor: number };
  dup: { n: number; flagged: number };
  lang: string;
  labels: { fine: string; fineSub: string; flag: string; wrong: string; over: string; dup: string; loop: string[]; cats: Record<string, string> };
  fineT?: number;
  wrongT?: number;
  loopT?: number;
}> = ({ width, tokyo, overclaim, dup, lang, labels, fineT = 0, wrongT = 0, loopT = 0 }) => {
  const nFl = tokyo.items.filter((t) => t.flagged).length;
  const vars = {
    k: formatNumber(nFl, "int", lang), n: formatNumber(tokyo.items.length, "int", lang),
    pct: formatNumber(overclaim.factor - 1, "percent0", lang), on: formatNumber(overclaim.n, "int", lang), of: formatNumber(overclaim.flagged, "int", lang),
    dn: formatNumber(dup.n, "int", lang), df: formatNumber(dup.flagged, "int", lang),
  };
  const loopW = (width - 100) / labels.loop.length;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <g opacity={clamp01(fineT)}>
        <rect x={40} y={20} width={width - 80} height={270} rx={18} fill={withAlpha(PEACH, 0.1)} stroke={PEACH} strokeWidth={2} />
        <text x={70} y={64} {...mono} fill={PEACH}>{labels.fine}</text>
        {tokyo.items.map((t, i) => (
          <g key={i}>
            <text x={70} y={112 + i * 40} {...plain} fill={colours.text.primary}>{labels.cats[t.cat] ?? t.cat}</text>
            <text x={360} y={112 + i * 40} {...plain} fill={colours.text.muted}>{clock(t.hour)}</text>
            <text x={600} y={112 + i * 40} textAnchor="end" {...mono} fill={colours.text.primary}>{money(t.amount, lang)}</text>
            {t.flagged && <text x={640} y={112 + i * 40} {...mono} fill={CORAL}>{labels.flag}</text>}
          </g>
        ))}
        <text x={70} y={268} {...plain} fill={PEACH}>{fill(labels.fineSub, vars)}</text>
      </g>
      <g opacity={clamp01(wrongT)}>
        <rect x={40} y={316} width={width - 80} height={200} rx={18} fill={withAlpha(CORAL, 0.1)} stroke={CORAL} strokeWidth={2} />
        <text x={70} y={360} {...mono} fill={CORAL}>{labels.wrong}</text>
        <text x={70} y={416} {...plain} fill={colours.text.primary}>{fill(labels.over, vars)}</text>
        <text x={70} y={470} {...plain} fill={colours.text.primary} opacity={clamp01(wrongT * 2 - 1)}>{fill(labels.dup, vars)}</text>
      </g>
      <g opacity={clamp01(loopT)}>
        {labels.loop.map((s, i) => {
          const x = 50 + i * loopW;
          return (
            <g key={i}>
              <rect x={x + 6} y={560} width={loopW - 40} height={70} rx={14} fill={withAlpha(AQUA, 0.14)} stroke={AQUA} strokeWidth={2} />
              <text x={x + 6 + (loopW - 40) / 2} y={604} textAnchor="middle" {...mono} fontSize={fs - 2} fill={AQUA}>{s}</text>
              {i < labels.loop.length - 1 && <path d={`M ${x + loopW - 30} 595 l 22 0 m -9 -9 l 9 9 l -9 9`} fill="none" stroke={AQUA} strokeWidth={3} />}
            </g>
          );
        })}
        <path d={`M ${50 + (labels.loop.length - 0.5) * loopW - 20} 632 L ${50 + (labels.loop.length - 0.5) * loopW - 20} 672 L ${50 + 0.5 * loopW - 14} 672 L ${50 + 0.5 * loopW - 14} 640`} fill="none" stroke={AQUA} strokeWidth={3} />
        <path d={`M ${50 + 0.5 * loopW - 23} 649 l 9 -9 l 9 9`} fill="none" stroke={AQUA} strokeWidth={3} />
      </g>
    </svg>
  );
};
