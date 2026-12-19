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
const money = (v: number, lang: string, fmt = "fixed2") => "£" + formatNumber(v, fmt, lang);
const jit = (i: number) => {
  const x = Math.sin(i * 12.9898 + 4.1) * 43758.5453;
  return x - Math.floor(x);
};

/** Linear £ axis with ticks every `step` pounds. */
const Axis: React.FC<{ xs: (v: number) => number; max: number; step: number; y: number; top: number; lang: string; label?: string }> = ({ xs, max, step, y, top, lang, label }) => (
  <g>
    {Array.from({ length: Math.floor(max / step) + 1 }, (_, i) => i * step).map((v) => (
      <g key={v}>
        <line x1={xs(v)} x2={xs(v)} y1={top} y2={y} stroke={GRID} />
        <text x={xs(v)} y={y + 32} textAnchor="middle" {...plain} fill={colours.text.muted}>{money(v, lang, "int")}</text>
      </g>
    ))}
    <line x1={xs(0)} x2={xs(max)} y1={y} y2={y} stroke={FRAME} />
    {label && <text x={xs(max / 2)} y={y + 66} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted}>{label}</text>}
  </g>
);
const scaleX = (L: number, R: number, max: number) => (v: number) => L + (v / max) * (R - L);

/** An interval bar with end caps and a centre dot. */
const Bar: React.FC<{ x1: number; x2: number; xm?: number; y: number; colour: string; h?: number; o?: number; sw?: number }> = ({ x1, x2, xm, y, colour, h = 14, o = 1, sw = 5 }) => (
  <g opacity={o}>
    <line x1={x1} x2={x2} y1={y} y2={y} stroke={colour} strokeWidth={sw} strokeLinecap="round" />
    <line x1={x1} x2={x1} y1={y - h} y2={y + h} stroke={colour} strokeWidth={sw - 1} />
    <line x1={x2} x2={x2} y1={y - h} y2={y + h} stroke={colour} strokeWidth={sw - 1} />
    {xm !== undefined && <circle cx={xm} cy={y} r={sw + 4} fill={colour} />}
  </g>
);

/** S1: forty answers from tonight's audience, and their average. */
export const SurveyCard: React.FC<{
  width: number;
  sample: number[];
  mean: number;
  audience: number;
  lang: string;
  labels: { title: string; avg: string; of: string };
  revealT?: number;
  meanT?: number;
}> = ({ width, sample, mean, audience, lang, labels, revealT = 1, meanT = 0 }) => {
  const order = sample.map((v, i) => ({ v, k: jit(i + 3) })).sort((a, b) => a.k - b.k).map((x) => x.v);
  const cols = 5, cw = 150, ch = 44, x0 = (width - cols * cw) / 2;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {order.map((v, i) => {
        const c = i % cols, r = Math.floor(i / cols);
        const o = clamp01(revealT * order.length - i);
        return (
          <g key={i} opacity={o}>
            <rect x={x0 + c * cw + 6} y={78 + r * ch} width={cw - 12} height={ch - 8} rx={8} fill="rgba(230,246,245,0.06)" stroke={GRID} />
            <text x={x0 + c * cw + cw / 2} y={78 + r * ch + 27} textAnchor="middle" {...plain} fill={v === 0 ? colours.text.muted : AQUA}>{money(v, lang)}</text>
          </g>
        );
      })}
      <g opacity={clamp01(meanT * 2)}>
        <text x={width / 2} y={498} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.avg}</text>
        <text x={width / 2} y={566} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={64} fill={PEACH}>{money(mean, lang)}</text>
        <text x={width / 2} y={620} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted} opacity={clamp01(meanT * 2 - 1)}>
          {fill(labels.of, { n: formatNumber(audience, "int", lang) })}
        </text>
      </g>
    </svg>
  );
};

/** S2: four surveys, four averages; then a range around the first. */
export const SampleMeans: React.FC<{
  width: number;
  means: number[];
  lo: number;
  hi: number;
  lang: string;
  labels: { title: string; survey: string; axis: string; ci: string };
  moreT?: number;
  ciT?: number;
}> = ({ width, means, lo, hi, lang, labels, moreT = 0, ciT = 0 }) => {
  const xs = scaleX(150, width - 70, 10);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <Axis xs={xs} max={10} step={2} y={540} top={90} lang={lang} label={labels.axis} />
      {means.map((m, i) => {
        const y = 120 + i * 110;
        const o = i === 0 ? 1 : clamp01(moreT * 3 - (i - 1));
        return (
          <g key={i} opacity={o}>
            <text x={20} y={y + 9} {...plain} fill={colours.text.muted}>{fill(labels.survey, { n: String(i + 1) })}</text>
            {i === 0 && <Bar x1={xs(lo)} x2={xs(lo + (hi - lo) * clamp01(ciT))} y={y} colour={withAlpha(PEACH, 0.85)} o={clamp01(ciT * 4)} />}
            <circle cx={xs(m)} cy={y} r={12} fill={i === 0 ? PEACH : AQUA} />
            <text x={i === 0 ? xs(m) : xs(m) + 24} y={i === 0 ? y - 24 : y + 9} textAnchor={i === 0 ? "middle" : "start"} {...mono} fill={i === 0 ? PEACH : AQUA}>{money(m, lang)}</text>
          </g>
        );
      })}
      <text x={xs((lo + hi) / 2)} y={120 + 50} textAnchor="middle" {...plain} fontSize={fs - 2} fill={PEACH} opacity={clamp01(ciT * 2 - 1)}>{labels.ci}</text>
    </svg>
  );
};

/** S3: spread ÷ √n = standard error; about two either side. */
export const StandardError: React.FC<{
  width: number;
  sd: number;
  n: number;
  se: number;
  mean: number;
  lo: number;
  hi: number;
  lang: string;
  labels: { title: string; spread: string; root: string; se: string; two: string; ci: string };
  step?: number;
}> = ({ width, sd, n, se, mean, lo, hi, lang, labels, step = 0 }) => {
  const rows = [
    { l: labels.spread, v: money(sd, lang), c: AQUA },
    { l: fill(labels.root, { n: String(n) }), v: "÷ " + formatNumber(Math.sqrt(n), "fixed2", lang), c: DUSK },
    { l: labels.se, v: money(se, lang), c: LIME },
  ];
  const xs = scaleX(110, width - 110, 8);
  const ciO = clamp01(step - 3);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {rows.map((r, i) => (
        <g key={i} opacity={clamp01(step - i)}>
          <rect x={90} y={76 + i * 70} width={width - 180} height={56} rx={10} fill={i === 2 ? withAlpha(LIME, 0.14) : "rgba(230,246,245,0.06)"} stroke={i === 2 ? LIME : GRID} />
          <text x={116} y={76 + i * 70 + 37} {...plain} fill={colours.text.primary}>{r.l}</text>
          <text x={width - 116} y={76 + i * 70 + 37} textAnchor="end" {...mono} fill={r.c}>{r.v}</text>
        </g>
      ))}
      <g opacity={ciO}>
        <Axis xs={xs} max={8} step={2} y={560} top={330} lang={lang} />
        <Bar x1={xs(lo)} x2={xs(hi)} xm={xs(mean)} y={440} colour={PEACH} h={20} sw={6} />
        {[-1, 1].map((s) => (
          <g key={s}>
            <line x1={xs(mean)} x2={xs(mean + s * (hi - mean))} y1={400} y2={400} stroke={LIME} strokeWidth={2} strokeDasharray="6 6" />
            <text x={xs(mean + s * (hi - mean) / 2)} y={388} textAnchor="middle" {...plain} fontSize={fs - 2} fill={LIME}>{labels.two}</text>
          </g>
        ))}
        <text x={xs(lo)} y={496} textAnchor="middle" {...mono} fill={PEACH}>{money(lo, lang)}</text>
        <text x={xs(hi)} y={496} textAnchor="middle" {...mono} fill={PEACH}>{money(hi, lang)}</text>
        <text x={width / 2} y={650} textAnchor="middle" {...mono} fill={PEACH}>{labels.ci}</text>
      </g>
    </svg>
  );
};

/** S4: a hundred surveys' intervals stacked, against the true average. */
export const CoverageStack: React.FC<{
  width: number;
  repeats: { mean: number; lo: number; hi: number; covers: boolean }[];
  trueMean: number;
  nCover: number;
  lang: string;
  labels: { title: string; truth: string; count: string };
  reveal?: number;
  missT?: number;
}> = ({ width, repeats, trueMean, nCover, lang, labels, reveal = 100, missT = 0 }) => {
  const xs = scaleX(70, width - 70, 14);
  const shown = Math.floor(reveal);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <Axis xs={xs} max={14} step={2} y={560} top={86} lang={lang} />
      {repeats.slice(0, shown).map((r, i) => {
        const y = 92 + i * 4.6;
        const miss = !r.covers;
        const col = miss ? CORAL : withAlpha(AQUA, missT > 0 ? 0.45 : 0.8);
        return <line key={i} x1={xs(r.lo)} x2={xs(r.hi)} y1={y} y2={y} stroke={col} strokeWidth={miss ? 3.5 : 2.5} />;
      })}
      <line x1={xs(trueMean)} x2={xs(trueMean)} y1={80} y2={560} stroke={PEACH} strokeWidth={4} />
      <text x={xs(trueMean) + 12} y={78} {...plain} fontSize={fs - 2} fill={PEACH}>{fill(labels.truth, { v: money(trueMean, lang) })}</text>
      <text x={width / 2} y={640} textAnchor="middle" {...mono} fill={AQUA} opacity={clamp01(missT * 2)}>
        {fill(labels.count, { n: String(nCover), total: String(repeats.length) })}
      </text>
    </svg>
  );
};

/** S5: interval width for 10, 40, 160 and 640 people. */
export const WidthBySize: React.FC<{
  width: number;
  widths: { n: number; width: number }[];
  centre: number;
  lang: string;
  labels: { title: string; people: string; wide: string; halve: string };
  reveal?: number;
}> = ({ width, widths, centre, lang, labels, reveal = 4 }) => {
  const xs = scaleX(80, width - 80, 12);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <Axis xs={xs} max={12} step={2} y={590} top={80} lang={lang} />
      {widths.map((w, i) => {
        const y = 140 + i * 120;
        const o = clamp01(reveal - i);
        const half = (w.width / 2) * o;
        const pence = w.width < 1;
        return (
          <g key={i} opacity={clamp01(o * 3)}>
            <text x={80} y={y - 26} {...plain} fill={colours.text.primary}>{fill(labels.people, { n: formatNumber(w.n, "int", lang) })}</text>
            <text x={width - 80} y={y - 26} textAnchor="end" {...mono} fill={LIME}>
              {fill(labels.wide, { v: pence ? Math.round(w.width * 100) + "p" : money(w.width, lang) })}
            </text>
            <Bar x1={xs(centre - half)} x2={xs(centre + half)} y={y + 10} colour={AQUA} />
            {i > 0 && <text x={width / 2} y={y - 64} textAnchor="middle" {...plain} fontSize={fs - 4} fill={DUSK} opacity={clamp01(o * 2 - 1)}>{labels.halve}</text>}
          </g>
        );
      })}
    </svg>
  );
};

/** S6: the interval for the average vs what individuals spent. */
export const SpreadVsInterval: React.FC<{
  width: number;
  sample: number[];
  lo: number;
  hi: number;
  mean: number;
  maxSpend: number;
  lang: string;
  labels: { title: string; ci: string; people: string };
  dotsT?: number;
  ciT?: number;
}> = ({ width, sample, lo, hi, mean, maxSpend, lang, labels, dotsT = 1, ciT = 0 }) => {
  const xs = scaleX(80, width - 80, 22);
  const counts: Record<string, number> = {};
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <Axis xs={xs} max={22} step={4} y={560} top={100} lang={lang} />
      <g opacity={clamp01(ciT * 2)}>
        <rect x={xs(lo)} y={110} width={xs(hi) - xs(lo)} height={450} fill={withAlpha(PEACH, 0.12)} />
        <Bar x1={xs(lo)} x2={xs(hi)} xm={xs(mean)} y={160} colour={PEACH} h={18} sw={6} />
        <text x={xs(hi) + 22} y={168} {...plain} fill={PEACH}>{labels.ci}</text>
      </g>
      {sample.map((v, i) => {
        const k = String(v);
        counts[k] = (counts[k] ?? 0) + 1;
        const y = 540 - (counts[k] - 1) * 24;
        return <circle key={i} cx={xs(v)} cy={y} r={10} fill={AQUA} opacity={clamp01(dotsT * sample.length - i)} />;
      })}
      <g opacity={clamp01(dotsT * 2 - 1)}>
        <text x={xs(maxSpend)} y={500} textAnchor="middle" {...mono} fill={AQUA}>{money(maxSpend, lang)}</text>
        <text x={width / 2} y={650} textAnchor="middle" {...plain} fill={AQUA}>{fill(labels.people, { max: money(maxSpend, lang) })}</text>
      </g>
    </svg>
  );
};

/** S7: a bigger sample of matinees only: narrow, and in the wrong place. */
export const BiasedInterval: React.FC<{
  width: number;
  trueMean: number;
  fair: { n: number; mean: number; lo: number; hi: number };
  biased: { n: number; mean: number; lo: number; hi: number };
  lang: string;
  labels: { title: string; truth: string; fair: string; biased: string; wrong: string };
  biasT?: number;
  wrongT?: number;
}> = ({ width, trueMean, fair, biased, lang, labels, biasT = 0, wrongT = 0 }) => {
  const xs = scaleX(80, width - 80, 10);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <Axis xs={xs} max={10} step={2} y={520} top={110} lang={lang} />
      <line x1={xs(trueMean)} x2={xs(trueMean)} y1={104} y2={520} stroke={PEACH} strokeWidth={4} />
      <text x={xs(trueMean) + 12} y={100} {...plain} fontSize={fs - 2} fill={PEACH}>{fill(labels.truth, { v: money(trueMean, lang) })}</text>
      <text x={80} y={196} {...plain} fill={AQUA}>{fill(labels.fair, { n: String(fair.n) })}</text>
      <Bar x1={xs(fair.lo)} x2={xs(fair.hi)} xm={xs(fair.mean)} y={240} colour={AQUA} h={18} sw={6} />
      <g opacity={clamp01(biasT * 2)}>
        <text x={80} y={356} {...plain} fill={CORAL}>{fill(labels.biased, { n: String(biased.n) })}</text>
        <Bar x1={xs(biased.lo)} x2={xs(biased.hi)} xm={xs(biased.mean)} y={400} colour={CORAL} h={18} sw={6} />
      </g>
      <g opacity={clamp01(wrongT * 2)}>
        <line x1={xs(biased.hi) + 14} x2={xs(trueMean) - 8} y1={400} y2={400} stroke={CORAL} strokeWidth={2} strokeDasharray="6 6" />
        <text x={width / 2} y={620} textAnchor="middle" {...mono} fill={CORAL}>{labels.wrong}</text>
      </g>
    </svg>
  );
};
