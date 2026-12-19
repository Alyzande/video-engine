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

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
const money = (v: number, lang: string, fmt = "int") => "£" + formatNumber(v, fmt, lang);
const jit = (i: number) => {
  const x = Math.sin(i * 12.9898 + 4.1) * 43758.5453;
  return x - Math.floor(x);
};

type Pt = { price: number; age: number; kind: string; iqr: boolean; z: boolean; clean: number; keep: boolean };
type Decision = { id: string; kind: string; listed: number; age: number; decision: string; fixed: number | null };

const KIND_COL: Record<string, string> = { typo: CORAL, pence: CORAL, zero: CORAL, racing: LIME, cargo: LIME };

/** Log-scale price axis from £50 to £20,000. */
const logAxis = (L: number, R: number) => {
  const a = Math.log10(50), b = Math.log10(20000);
  return (p: number) => L + ((Math.log10(Math.max(p, 50)) - a) / (b - a)) * (R - L);
};
const LogTicks: React.FC<{ xs: (p: number) => number; y: number; lang: string }> = ({ xs, y, lang }) => (
  <g>
    {[100, 1000, 10000].map((p) => (
      <g key={p}>
        <line x1={xs(p)} x2={xs(p)} y1={y - 300} y2={y} stroke={GRID} />
        <text x={xs(p)} y={y + 32} textAnchor="middle" {...plain} fill={colours.text.muted}>{money(p, lang)}</text>
      </g>
    ))}
    <line x1={xs(50)} x2={xs(20000)} y1={y} y2={y} stroke={FRAME} />
  </g>
);

/** S1: listings arriving; the average jumps when a £15,000 typo appears. */
export const ListingFeed: React.FC<{
  width: number;
  points: Pt[];
  meanBefore: number;
  meanAfter: number;
  lang: string;
  labels: { title: string; bike: string; years: string; avg: string; typo: string };
  feedT?: number;
  typoT?: number;
}> = ({ width, points, meanBefore, meanAfter, lang, labels, feedT = 1, typoT = 0 }) => {
  const rows = points.filter((p) => p.kind === "ok").slice(0, 6);
  const typo = points.find((p) => p.kind === "typo")!;
  const all = [...rows, typo];
  const mean = meanBefore + (meanAfter - meanBefore) * clamp01(typoT);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {all.map((p, i) => {
        const isTypo = i === all.length - 1;
        const o = isTypo ? clamp01(typoT * 3) : clamp01(feedT * rows.length - i);
        const y = 78 + i * 58;
        return (
          <g key={i} opacity={o}>
            <rect x={90} y={y} width={width - 180} height={48} rx={10} fill={isTypo ? withAlpha(CORAL, 0.18) : "rgba(230,246,245,0.06)"} stroke={isTypo ? CORAL : GRID} strokeWidth={isTypo ? 2 : 1} />
            <text x={114} y={y + 32} {...plain} fill={colours.text.primary}>{labels.bike}</text>
            <text x={400} y={y + 32} {...plain} fill={colours.text.muted}>{fill(labels.years, { n: formatNumber(p.age, "int", lang) })}</text>
            <text x={width - 114} y={y + 32} textAnchor="end" {...mono} fill={isTypo ? CORAL : AQUA}>{money(p.price, lang)}</text>
          </g>
        );
      })}
      <text x={width - 90} y={78 + all.length * 58 + 18} textAnchor="end" {...plain} fontSize={fs - 4} fill={CORAL} opacity={clamp01(typoT * 3)}>{labels.typo}</text>
      <g opacity={clamp01(feedT * 2)}>
        <text x={width / 2} y={560} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.avg}</text>
        <text x={width / 2} y={642} textAnchor="middle" fontFamily={fonts.sans} fontWeight={800} fontSize={84} fill={typoT > 0.05 ? CORAL : colours.text.primary}>{money(mean, lang)}</text>
      </g>
    </svg>
  );
};

/** S2: every listing on a log-scale strip, with the far-away ones labelled. */
export const PriceStrip: React.FC<{
  width: number;
  points: Pt[];
  lang: string;
  labels: { title: string; axis: string; kinds: Record<string, string> };
  dotsT?: number;
  labelT?: number;
}> = ({ width, points, lang, labels, dotsT = 1, labelT = 0 }) => {
  const xs = logAxis(70, width - 50);
  const base = 380;
  const planted = points.filter((p) => p.kind !== "ok").sort((a, b) => a.price - b.price);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <LogTicks xs={xs} y={base} lang={lang} />
      <text x={width / 2} y={base + 70} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.axis}</text>
      {points.map((p, i) => {
        const o = clamp01(dotsT * points.length * 1.1 - i);
        const odd = p.kind !== "ok";
        return <circle key={i} cx={xs(p.price)} cy={base - 30 - jit(i) * 150} r={odd ? 9 : 5.5} fill={odd && labelT > 0 ? KIND_COL[p.kind] : withAlpha(AQUA, 0.6)} opacity={o} />;
      })}
      {planted.map((p, i) => {
        const o = clamp01(labelT * planted.length - i);
        const x = xs(p.price);
        const ly = 488 + i * 32;
        const idx = points.indexOf(p);
        const dy = base - 30 - jit(idx) * 150;
        return (
          <g key={i} opacity={o}>
            <path d={`M ${x} ${dy + 10} L ${x} ${ly - 8} L ${490} ${ly - 8}`} fill="none" stroke={withAlpha(KIND_COL[p.kind], 0.5)} strokeDasharray="4 4" />
            <text x={80} y={ly} {...plain} fontSize={fs - 4} fill={KIND_COL[p.kind]}>{labels.kinds[p.kind]} · {money(p.price, lang)}</text>
          </g>
        );
      })}
    </svg>
  );
};

/** S3: the mean slides towards the typo; the median barely moves. */
export const MeanMedian: React.FC<{
  width: number;
  points: Pt[];
  meanBefore: number;
  meanAfter: number;
  medianBefore: number;
  medianAfter: number;
  lang: string;
  labels: { title: string; mean: string; median: string; off: string };
  typoT?: number;
}> = ({ width, points, meanBefore, meanAfter, medianBefore, medianAfter, lang, labels, typoT = 0 }) => {
  const L = 60, R = width - 60, base = 400, vmax = 1000;
  const xs = (p: number) => L + (Math.min(p, vmax) / vmax) * (R - L);
  const t = clamp01(typoT);
  const mean = meanBefore + (meanAfter - meanBefore) * t;
  const med = medianBefore + (medianAfter - medianBefore) * t;
  const shown = points.filter((p) => p.kind !== "typo" && p.price <= vmax);
  const off = points.filter((p) => p.price > vmax && p.kind !== "typo").length;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {[0, 250, 500, 750, 1000].map((p) => (
        <g key={p}>
          <line x1={xs(p)} x2={xs(p)} y1={140} y2={base} stroke={GRID} />
          <text x={xs(p)} y={base + 32} textAnchor="middle" {...plain} fill={colours.text.muted}>{money(p, lang)}</text>
        </g>
      ))}
      <line x1={L} x2={R} y1={base} y2={base} stroke={FRAME} />
      {shown.map((p, i) => <circle key={i} cx={xs(p.price)} cy={base - 20 - jit(i) * 200} r={5} fill={withAlpha(AQUA, 0.5)} />)}
      <text x={R} y={128} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{fill(labels.off, { n: String(off) })}</text>
      <g opacity={t}>
        <path d={`M ${R - 10} ${base - 120} l 40 0 m -12 -12 l 12 12 l -12 12`} fill="none" stroke={CORAL} strokeWidth={3} />
        <text x={R - 16} y={base - 136} textAnchor="end" {...mono} fill={CORAL}>£15,000</text>
      </g>
      {[{ v: med, col: AQUA, l: labels.median, y: 500 }, { v: mean, col: CORAL, l: labels.mean, y: 590 }].map((m, i) => (
        <g key={i}>
          <line x1={xs(m.v)} x2={xs(m.v)} y1={150} y2={m.y - 30} stroke={m.col} strokeWidth={4} />
          <text x={xs(m.v)} y={m.y} textAnchor="middle" {...mono} fill={m.col}>{fill(m.l, { v: money(m.v, lang) })}</text>
        </g>
      ))}
    </svg>
  );
};

/** S4 and S5: the quartile rule (box plot) or the 3-standard-deviation rule, on a log-scale strip. */
export const OutlierRule: React.FC<{
  width: number;
  points: Pt[];
  rule: "iqr" | "z";
  q1: number;
  q3: number;
  fence: number;
  mean?: number;
  sd?: number;
  sdWithout?: number;
  count: number;
  lang: string;
  labels: { title: string; axis: string; fence: string; box?: string; count: string; sd?: string };
  boxT?: number;
  fenceT?: number;
  flagT?: number;
}> = ({ width, points, rule, q1, q3, fence, sd = 0, sdWithout = 0, count, lang, labels, boxT = 1, fenceT = 0, flagT = 0 }) => {
  const xs = logAxis(70, width - 50);
  const base = 420;
  const flagged = (p: Pt) => (rule === "iqr" ? p.iqr : p.z);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <LogTicks xs={xs} y={base} lang={lang} />
      <text x={width / 2} y={base + 70} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.axis}</text>
      {rule === "iqr" && (
        <g opacity={clamp01(boxT)}>
          <rect x={xs(q1)} y={110} width={xs(q3) - xs(q1)} height={60} fill={withAlpha(DUSK, 0.35)} stroke={DUSK} strokeWidth={3} />
          <line x1={xs(Math.max(q1 - 1.5 * (q3 - q1), 50))} x2={xs(q1)} y1={140} y2={140} stroke={DUSK} strokeWidth={3} />
          <line x1={xs(q3)} x2={xs(fence)} y1={140} y2={140} stroke={DUSK} strokeWidth={3} opacity={clamp01(fenceT)} />
          {labels.box && <text x={(xs(q1) + xs(q3)) / 2} y={96} textAnchor="middle" {...plain} fontSize={fs - 4} fill={DUSK}>{labels.box}</text>}
        </g>
      )}
      <g opacity={clamp01(fenceT)}>
        <line x1={xs(fence)} x2={xs(fence)} y1={100} y2={base} stroke={CORAL} strokeWidth={3} strokeDasharray="10 7" />
        <text x={xs(fence) - 12} y={220} textAnchor="end" {...mono} fontSize={fs - 2} fill={CORAL}>{fill(labels.fence, { v: money(fence, lang) })}</text>
      </g>
      {points.map((p, i) => {
        const f = flagged(p) && flagT > 0;
        return <circle key={i} cx={xs(p.price)} cy={base - 30 - jit(i) * 170} r={f ? 9 : 5.5} fill={f ? CORAL : withAlpha(AQUA, 0.55)} />;
      })}
      <text x={width / 2} y={590} textAnchor="middle" {...mono} fontSize={fs + 6} fill={CORAL} opacity={clamp01(flagT)}>{fill(labels.count, { n: String(count), total: String(points.length) })}</text>
      {labels.sd && (
        <text x={width / 2} y={640} textAnchor="middle" {...plain} fill={colours.text.primary} opacity={clamp01(fenceT)}>
          {fill(labels.sd, { sd: money(sd, lang), without: money(sdWithout, lang) })}
        </text>
      )}
    </svg>
  );
};

/** S6: a decision for each flagged listing, then the price line before and after. */
export const DecisionTable: React.FC<{
  width: number;
  decisions: Decision[];
  okFlaggedList: { price: number; age: number }[];
  points: Pt[];
  slopeRaw: number;
  interceptRaw: number;
  slopeClean: number;
  interceptClean: number;
  lang: string;
  labels: { kinds: Record<string, string>; fix: string; remove: string; keep: string; normal: string; raw: string; clean: string; x: string };
  reveal?: number;
  fitT?: number;
}> = ({ width, decisions, okFlaggedList, points, slopeRaw, interceptRaw, slopeClean, interceptClean, lang, labels, reveal = 0, fitT = 0 }) => {
  const rows = [
    ...decisions.map((d) => ({ name: labels.kinds[d.kind], listed: d.listed, dec: d.decision, fixed: d.fixed })),
    ...okFlaggedList.map((o) => ({ name: labels.normal, listed: o.price, dec: "keep", fixed: null as number | null })),
  ];
  const decCol: Record<string, string> = { fix: PEACH, remove: CORAL, keep: LIME };
  const decLab: Record<string, string> = { fix: labels.fix, remove: labels.remove, keep: labels.keep };
  const L = 110, R = width - 50, T = 430, B = 640, vmax = 900;
  const xs = (a: number) => L + (a / 15) * (R - L);
  const ys = (p: number) => B - (Math.min(p, vmax) / vmax) * (B - T);
  const t = clamp01(fitT);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {rows.map((r, i) => {
        const o = clamp01(reveal - i * 0.5);
        const y = 30 + i * 44;
        return (
          <g key={i} opacity={o}>
            <text x={60} y={y + 26} {...plain} fontSize={fs - 2} fill={colours.text.primary}>{r.name}</text>
            <text x={520} y={y + 26} textAnchor="end" {...mono} fontSize={fs - 2} fill={colours.text.primary}>{money(r.listed, lang)}</text>
            <rect x={550} y={y + 4} width={150} height={32} rx={16} fill={withAlpha(decCol[r.dec], 0.2)} stroke={decCol[r.dec]} strokeWidth={2} />
            <text x={625} y={y + 27} textAnchor="middle" {...mono} fontSize={fs - 4} fill={decCol[r.dec]}>{decLab[r.dec]}</text>
            {r.fixed !== null && <text x={720} y={y + 26} {...mono} fontSize={fs - 2} fill={PEACH}>→ {money(r.fixed, lang)}</text>}
          </g>
        );
      })}
      <g opacity={clamp01(t * 3)}>
        <line x1={L} x2={R} y1={B} y2={B} stroke={FRAME} />
        {[0, 5, 10, 15].map((a) => <text key={a} x={xs(a)} y={B + 28} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{a}</text>)}
        <text x={R} y={B + 56} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.x}</text>
        {points.filter((p) => p.keep).map((p, i) => <circle key={i} cx={xs(p.age + (jit(i) - 0.5) * 0.5)} cy={ys(p.clean)} r={3.5} fill={withAlpha(AQUA, 0.45)} />)}
        <line x1={xs(0)} x2={xs(15)} y1={ys(interceptRaw)} y2={ys(interceptRaw + 15 * slopeRaw)} stroke={CORAL} strokeWidth={4} strokeDasharray="10 7" />
        <line x1={xs(0)} x2={xs(15)} y1={ys(interceptClean)} y2={ys(Math.max(0, interceptClean + 15 * slopeClean))} stroke={LIME} strokeWidth={4} opacity={clamp01(t * 2 - 0.5)} />
        <text x={R} y={T - 10} textAnchor="end" {...mono} fontSize={fs - 2} fill={CORAL}>{fill(labels.raw, { v: money(Math.abs(slopeRaw), lang) })}</text>
        <text x={R} y={T + 24} textAnchor="end" {...mono} fontSize={fs - 2} fill={LIME} opacity={clamp01(t * 2 - 0.5)}>{fill(labels.clean, { v: money(Math.abs(slopeClean), lang) })}</text>
      </g>
    </svg>
  );
};

/** S7: sometimes the outlier is the point; keep a record of what changed. */
export const OutlierWatch: React.FC<{
  width: number;
  amounts: number[];
  lang: string;
  labels: { title: string; rows: string[]; point: string; log: string; logRows: string[] };
  fraudT?: number;
  logT?: number;
}> = ({ width, amounts, lang, labels, fraudT = 0, logT = 0 }) => {
  const big = amounts.indexOf(Math.max(...amounts));
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <g opacity={clamp01(fraudT * 2)}>
        <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
        {labels.rows.map((r, i) => {
          const hi = i === big && fraudT > 0.5;
          const y = 70 + i * 52;
          return (
            <g key={i}>
              <rect x={90} y={y} width={width - 180} height={42} rx={10} fill={hi ? withAlpha(CORAL, 0.22) : "rgba(230,246,245,0.06)"} stroke={hi ? CORAL : GRID} strokeWidth={hi ? 3 : 1} />
              <text x={114} y={y + 29} {...plain} fill={colours.text.primary}>{r}</text>
              <text x={width - 114} y={y + 29} textAnchor="end" {...mono} fill={hi ? CORAL : AQUA}>{money(amounts[i], lang, "fixed2")}</text>
            </g>
          );
        })}
        <text x={width / 2} y={70 + labels.rows.length * 52 + 34} textAnchor="middle" {...mono} fill={CORAL} opacity={clamp01(fraudT * 2 - 1)}>{labels.point}</text>
      </g>
      <g opacity={clamp01(logT)}>
        <rect x={90} y={460} width={width - 180} height={200} rx={14} fill="rgba(230,246,245,0.06)" stroke={FRAME} />
        <text x={116} y={500} {...mono} fill={LIME}>{labels.log}</text>
        {labels.logRows.map((r, i) => (
          <text key={i} x={116} y={544 + i * 36} {...plain} fontSize={fs - 2} fill={colours.text.primary}>{r}</text>
        ))}
      </g>
    </svg>
  );
};
