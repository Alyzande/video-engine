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
const FRAME = "rgba(230,246,245,0.45)";
const MUTED = "rgba(230,246,245,0.6)";

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
const pct = (v: number, lang: string, f: "percent0" | "percent1" = "percent0") => formatNumber(v, f, lang);
const f3 = (v: number, lang: string) =>
  v.toLocaleString(LOCALES[lang] ?? lang, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const gbp = (v: number, lang: string) => "£" + formatNumber(Math.round(v), "int", lang);

type Run = { month: string; data: string; code: string; depth: number; lr: number; seed: number; gini: number;
  currentGini: number | null; beats: boolean; maxChange: number; promoted: boolean };

const Title: React.FC<{ width: number; text: string }> = ({ width, text }) => (
  <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{text}</text>
);

/** S1: March's model can't be rebuilt; retraining today gives different premiums. */
export const RebuildGap: React.FC<{
  width: number;
  lang: string;
  months: string[];
  diffHist: number[];
  maxDiff: number;
  pMarchExample: number;
  pTodayExample: number;
  labels: { title: string; march: string; today: string; driver: string; hist: string; upTo: string };
  lineT?: number;
  driverT?: number;
  histT?: number;
}> = ({ width, lang, months, diffHist, maxDiff, pMarchExample, pTodayExample, labels, lineT = 1, driverT = 0, histT = 0 }) => {
  const L = 70, R = width - 70, step = (R - L) / (months.length - 1);
  // histogram: bins of 5 points from -60% to +80%
  const hL = 90, hR = width - 60, hB = 600, hT = 420, nb = diffHist.length;
  const bw = (hR - hL) / nb, top = Math.max(...diffHist);
  const sx = (v: number) => hL + ((v + 0.6) / 1.4) * (hR - hL);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <line x1={L} x2={L + (R - L) * clamp01(lineT)} y1={110} y2={110} stroke={FRAME} strokeWidth={3} />
      {months.map((m, i) => {
        const x = L + i * step, on = clamp01(lineT * months.length - i);
        const mar = i === 2;
        return (
          <g key={m} opacity={on}>
            <circle cx={x} cy={110} r={mar ? 14 : 8} fill={mar ? "none" : AQUA} stroke={mar ? CORAL : "none"} strokeWidth={4} strokeDasharray={mar ? "6 5" : undefined} />
            <text x={x} y={148} textAnchor="middle" {...plain} fontSize={fs - 4} fill={mar ? CORAL : MUTED}>{m}</text>
            {mar && <text x={x} y={84} textAnchor="middle" {...mono} fill={CORAL}>?</text>}
          </g>
        );
      })}
      <g opacity={clamp01(driverT * 2)}>
        <rect x={40} y={180} width={width - 80} height={176} rx={10} fill={withAlpha(AQUA, 0.07)} stroke={withAlpha(AQUA, 0.4)} />
        <text x={64} y={218} {...plain} fontSize={fs - 2} fill={MUTED}>{labels.driver}</text>
        <text x={64} y={268} {...plain} fill={colours.text.primary}>{labels.march}</text>
        <text x={width - 64} y={268} textAnchor="end" {...mono} fill={AQUA}>{gbp(pMarchExample, lang)}</text>
        <text x={64} y={318} {...plain} fill={colours.text.primary} opacity={clamp01(driverT * 2 - 1)}>{labels.today}</text>
        <text x={width - 64} y={318} textAnchor="end" {...mono} fill={CORAL} opacity={clamp01(driverT * 2 - 1)}>{gbp(pTodayExample, lang)}</text>
      </g>
      <g opacity={clamp01(histT * 3)}>
        <text x={hL - 50} y={hT - 26} {...plain} fontSize={fs - 2} fill={MUTED}>{labels.hist}</text>
        {diffHist.map((c, i) => {
          const h = (c / top) * (hB - hT) * clamp01(histT * 1.5);
          const mid = -0.6 + (i + 0.5) * 0.05;
          return <rect key={i} x={hL + i * bw + 1} y={hB - h} width={bw - 2} height={h} fill={Math.abs(mid) <= 0.05 ? LIME : PEACH} />;
        })}
        <line x1={hL} x2={hR} y1={hB} y2={hB} stroke={FRAME} />
        {[-0.4, 0, 0.4, 0.8].map((v) => (
          <text key={v} x={sx(v)} y={hB + 32} textAnchor="middle" {...plain} fontSize={fs - 4} fill={MUTED}>
            {(v > 0 ? "+" : "") + pct(v, lang)}
          </text>
        ))}
        <text x={sx(maxDiff)} y={hT + 10} textAnchor="end" {...mono} fill={CORAL} opacity={clamp01(histT * 2 - 1)}>
          {fill(labels.upTo, { v: pct(maxDiff, lang) })}
        </text>
      </g>
    </svg>
  );
};

/** S2: the steps as code, in order. */
export const PipelineSteps: React.FC<{
  width: number;
  lang: string;
  labels: { title: string; s1: string; s2: string; s3: string; s4: string; s5: string; s6: string; code: string };
  stepsT?: number;
  runT?: number;
}> = ({ width, labels, stepsT = 1, runT = 0 }) => {
  const steps = [labels.s1, labels.s2, labels.s3, labels.s4, labels.s5, labels.s6];
  const y0 = 78, h = 66, gap = 20;
  const lit = runT * steps.length;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {steps.map((s, i) => {
        const y = y0 + i * (h + gap), on = clamp01(stepsT * steps.length - i);
        const done = clamp01(lit - i);
        return (
          <g key={s} opacity={on}>
            <rect x={160} y={y} width={width - 320} height={h} rx={10}
              fill={withAlpha(done > 0 ? LIME : AQUA, 0.08 + 0.1 * done)} stroke={done > 0 ? LIME : withAlpha(AQUA, 0.5)} strokeWidth={2} />
            <text x={190} y={y + 42} {...mono} fill={MUTED}>{i + 1}</text>
            <text x={235} y={y + 42} {...mono} fill={colours.text.primary}>{s}</text>
            {done >= 1 && <text x={width - 190} y={y + 42} textAnchor="end" {...mono} fill={LIME}>✓</text>}
            {i < steps.length - 1 && <text x={width / 2} y={y + h + 18} textAnchor="middle" {...plain} fontSize={fs - 6} fill={FRAME}>▼</text>}
          </g>
        );
      })}
      <text x={width / 2} y={y0 + 6 * (h + gap) + 24} textAnchor="middle" {...plain} fontSize={fs - 2} fill={LIME} opacity={clamp01(runT * 3 - 2)}>{labels.code}</text>
    </svg>
  );
};

/** S3: pin four things, and the rebuild matches exactly. */
export const PinFour: React.FC<{
  width: number;
  lang: string;
  runs: Run[];
  pinnedDiff: number;
  labels: { title: string; data: string; code: string; settings: string; env: string; dataTool: string; codeTool: string;
    settingsTool: string; envTool: string; codeVal: string; settingsVal: string; envVal: string; result: string };
  pinsT?: number;
  resultT?: number;
}> = ({ width, lang, runs, pinnedDiff, labels, pinsT = 1, resultT = 0 }) => {
  const mar = runs[2];
  const rows: [string, string, string, string][] = [
    [labels.data, labels.dataTool, mar.data, PEACH],
    [labels.code, labels.codeTool, labels.codeVal, AQUA],
    [labels.settings, labels.settingsTool, fill(labels.settingsVal, { d: String(mar.depth), lr: formatNumber(mar.lr, "fixed2", lang), s: String(mar.seed) }), LIME],
    [labels.env, labels.envTool, labels.envVal, DUSK],
  ];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {rows.map(([k, tool, val, c], i) => {
        const y = 78 + i * 112;
        return (
          <g key={k} opacity={clamp01(pinsT * rows.length - i)}>
            <rect x={40} y={y} width={width - 80} height={98} rx={10} fill={withAlpha(c, 0.08)} stroke={withAlpha(c, 0.6)} />
            <text x={64} y={y + 40} {...mono} fill={c}>● {k}</text>
            <text x={width - 64} y={y + 40} textAnchor="end" {...plain} fontSize={fs - 2} fill={MUTED}>{tool}</text>
            <text x={100} y={y + 78} {...plain} fill={colours.text.primary}>{val}</text>
          </g>
        );
      })}
      <g opacity={clamp01(resultT * 2)}>
        <rect x={40} y={540} width={width - 80} height={80} rx={10} fill={withAlpha(LIME, 0.12)} stroke={LIME} />
        <text x={width / 2} y={590} textAnchor="middle" {...mono} fill={LIME}>{fill(labels.result, { v: pct(pinnedDiff, lang, "percent1") })}</text>
      </g>
    </svg>
  );
};

/** S4: every run logged; two compared side by side. */
export const RunTable: React.FC<{
  width: number;
  lang: string;
  runs: Run[];
  labels: { title: string; month: string; data: string; code: string; settings: string; score: string; compare: string; cmpCode: string; cmpScore: string };
  rowsT?: number;
  cmpT?: number;
}> = ({ width, lang, runs, labels, rowsT = 1, cmpT = 0 }) => {
  const cols = [56, 170, 360, 480, 800];
  const y0 = 108, rh = 38;
  const hi = (i: number) => (i === 2 || i === 3) && cmpT > 0;
  const a = runs[2], b = runs[3];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {[labels.month, labels.data, labels.code, labels.settings, labels.score].map((h, k) => (
        <text key={h} x={cols[k]} y={y0 - 14} textAnchor={k === 4 ? "end" : "start"} {...plain} fontSize={fs - 4} fill={MUTED}>{h}</text>
      ))}
      <line x1={40} x2={width - 40} y1={y0 - 4} y2={y0 - 4} stroke={FRAME} />
      {runs.map((r, i) => {
        const y = y0 + i * rh;
        return (
          <g key={r.month} opacity={clamp01(rowsT * runs.length - i)}>
            {hi(i) && <rect x={40} y={y + 2} width={width - 80} height={rh - 4} rx={4} fill={withAlpha(DUSK, 0.22 * clamp01(cmpT * 2))} />}
            <text x={cols[0]} y={y + 27} {...plain} fontSize={fs - 3} fill={colours.text.primary}>{r.month}</text>
            <text x={cols[1]} y={y + 27} {...plain} fontSize={fs - 3} fill={PEACH}>{r.data}</text>
            <text x={cols[2]} y={y + 27} {...plain} fontSize={fs - 3} fill={AQUA}>{r.code}</text>
            <text x={cols[3]} y={y + 27} {...plain} fontSize={fs - 3} fill={r.depth > 3 ? CORAL : LIME}>
              {`depth ${r.depth} · ${formatNumber(r.lr, "fixed2", lang)}`}
            </text>
            <text x={cols[4]} y={y + 27} textAnchor="end" {...mono} fontSize={fs - 3} fill={colours.text.primary}>{formatNumber(r.gini, "fixed2", lang)}</text>
          </g>
        );
      })}
      <g opacity={clamp01(cmpT * 2)}>
        <rect x={40} y={528} width={width - 80} height={124} rx={10} fill={withAlpha(DUSK, 0.1)} stroke={DUSK} />
        <text x={64} y={566} {...mono} fontSize={fs - 2} fill={DUSK}>{fill(labels.compare, { a: a.month, b: b.month })}</text>
        <text x={64} y={600} {...plain} fontSize={fs - 3} fill={colours.text.primary}>{fill(labels.cmpCode, { a: a.code, b: b.code })}</text>
        <text x={64} y={630} {...plain} fontSize={fs - 3} fill={colours.text.primary}>
          {fill(labels.cmpScore, { a: f3(a.gini, lang), b: f3(b.gini, lang) })}
        </text>
      </g>
    </svg>
  );
};

/** S5: a monthly schedule and a gate. */
export const GateFlow: React.FC<{
  width: number;
  lang: string;
  runs: Run[];
  gateLimit: number;
  labels: { title: string; schedule: string; tool: string; check1: string; check2: string; live: string; kept: string;
    julTitle: string; julScore: string; julPrices: string };
  monthsT?: number;
  julT?: number;
}> = ({ width, lang, runs, gateLimit, labels, monthsT = 1, julT = 0 }) => {
  const cw = (width - 80) / 6;
  const jul = runs.findIndex((r) => !r.promoted);
  const j = runs[jul];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <text x={40} y={96} {...plain} fontSize={fs - 2} fill={AQUA}>{labels.schedule}</text>
      <text x={width - 40} y={96} textAnchor="end" {...plain} fontSize={fs - 2} fill={MUTED}>{labels.tool}</text>
      <text x={40} y={134} {...plain} fontSize={fs - 3} fill={MUTED}>{labels.check1}</text>
      <text x={40} y={164} {...plain} fontSize={fs - 3} fill={MUTED}>{fill(labels.check2, { v: pct(gateLimit, lang) })}</text>
      {runs.map((r, i) => {
        const x = 40 + (i % 6) * cw, y = 190 + Math.floor(i / 6) * 120;
        const c = r.promoted ? LIME : CORAL;
        return (
          <g key={r.month} opacity={clamp01(monthsT * runs.length - i)}>
            <rect x={x + 6} y={y} width={cw - 12} height={104} rx={8} fill={withAlpha(c, 0.1)} stroke={withAlpha(c, 0.7)} strokeWidth={i === jul ? 3 : 1.5} />
            <text x={x + cw / 2} y={y + 38} textAnchor="middle" {...mono} fill={colours.text.primary}>{r.month}</text>
            <text x={x + cw / 2} y={y + 78} textAnchor="middle" {...mono} fill={c}>{r.promoted ? "✓" : "✗"}</text>
          </g>
        );
      })}
      <g opacity={clamp01(julT * 2)}>
        <rect x={40} y={446} width={width - 80} height={190} rx={10} fill={withAlpha(CORAL, 0.08)} stroke={CORAL} />
        <text x={64} y={484} {...mono} fill={CORAL}>{fill(labels.julTitle, { m: j.month, d: String(j.depth) })}</text>
        <text x={64} y={526} {...plain} fontSize={fs - 2} fill={colours.text.primary}>
          {fill(labels.julScore, { a: f3(j.gini, lang), b: f3(j.currentGini ?? 0, lang) })}
        </text>
        <text x={64} y={564} {...plain} fontSize={fs - 2} fill={colours.text.primary}>{fill(labels.julPrices, { v: pct(j.maxChange, lang) })}</text>
        <text x={64} y={610} {...mono} fontSize={fs - 2} fill={LIME}>{labels.kept}</text>
      </g>
    </svg>
  );
};

/** S6: from a quote back to the model, its run, data and code. */
export const AuditTrail: React.FC<{
  width: number;
  lang: string;
  runs: Run[];
  labels: { title: string; quote: string; quoteVal: string; model: string; modelVal: string; run: string; runVal: string;
    inputs: string; inputsVal: string; uses: string };
  trailT?: number;
  usesT?: number;
}> = ({ width, lang, runs, labels, trailT = 1, usesT = 0 }) => {
  const mar = runs[2];
  const items: [string, string, string][] = [
    [labels.quote, labels.quoteVal, AQUA],
    [labels.model, labels.modelVal, DUSK],
    [labels.run, fill(labels.runVal, { m: mar.month, g: f3(mar.gini, lang) }), LIME],
    [labels.inputs, fill(labels.inputsVal, { d: mar.data, c: mar.code }), PEACH],
  ];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {items.map(([k, v, c], i) => {
        const y = 76 + i * 118;
        return (
          <g key={k} opacity={clamp01(trailT * items.length - i)}>
            <rect x={60 + i * 24} y={y} width={width - 120 - i * 48} height={88} rx={10} fill={withAlpha(c, 0.08)} stroke={c} />
            <text x={84 + i * 24} y={y + 36} {...plain} fontSize={fs - 3} fill={MUTED}>{k}</text>
            <text x={84 + i * 24} y={y + 70} {...mono} fontSize={fs - 2} fill={colours.text.primary}>{v}</text>
            {i < items.length - 1 && <text x={width / 2} y={y + 112} textAnchor="middle" {...plain} fontSize={fs - 6} fill={FRAME}>▼</text>}
          </g>
        );
      })}
      <text x={width / 2} y={590} textAnchor="middle" {...plain} fontSize={fs - 2} fill={LIME} opacity={clamp01(usesT * 2)}>{labels.uses}</text>
    </svg>
  );
};

/** S7: training/serving skew; a seed alone; log every run. */
export const SkewWatch: React.FC<{
  width: number;
  lang: string;
  skew: { miles: number; training: number; live: number; diff: number };
  seedOnlyMax: number;
  labels: { title: string; train: string; trainRule: string; live: string; liveRule: string; driver: string; seed: string; seedVal: string; log: string };
  skewT?: number;
  seedT?: number;
  logT?: number;
}> = ({ width, lang, skew, seedOnlyMax, labels, skewT = 1, seedT = 0, logT = 0 }) => {
  const half = (width - 100) / 2;
  const miles = formatNumber(skew.miles, "int", lang);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <g opacity={clamp01(skewT * 2)}>
        {[[labels.train, labels.trainRule, skew.training, AQUA], [labels.live, labels.liveRule, skew.live, CORAL]].map(([h, rule, p, c], i) => {
          const x = 40 + i * (half + 20);
          return (
            <g key={String(h)}>
              <rect x={x} y={76} width={half} height={190} rx={10} fill={withAlpha(String(c), 0.08)} stroke={String(c)} />
              <text x={x + 24} y={114} {...mono} fill={String(c)}>{h}</text>
              <text x={x + 24} y={156} {...plain} fontSize={fs - 3} fill={colours.text.primary}>{fill(String(rule), { m: miles })}</text>
              <text x={x + half / 2} y={236} textAnchor="middle" {...mono} fontSize={fs + 8} fill={String(c)} opacity={clamp01(skewT * 2 - 1)}>{gbp(Number(p), lang)}</text>
            </g>
          );
        })}
        <text x={width / 2} y={306} textAnchor="middle" {...plain} fontSize={fs - 2} fill={MUTED} opacity={clamp01(skewT * 2 - 1)}>
          {fill(labels.driver, { m: miles, v: pct(Math.abs(skew.diff), lang) })}
        </text>
      </g>
      <g opacity={clamp01(seedT * 2)}>
        <rect x={40} y={340} width={width - 80} height={120} rx={10} fill={withAlpha(PEACH, 0.08)} stroke={PEACH} />
        <text x={64} y={384} {...mono} fill={PEACH}>{labels.seed}</text>
        <text x={64} y={428} {...plain} fontSize={fs - 2} fill={colours.text.primary}>{fill(labels.seedVal, { v: pct(seedOnlyMax, lang) })}</text>
      </g>
      <g opacity={clamp01(logT * 2)}>
        <rect x={40} y={490} width={width - 80} height={90} rx={10} fill={withAlpha(LIME, 0.1)} stroke={LIME} />
        <text x={width / 2} y={545} textAnchor="middle" {...mono} fill={LIME}>{labels.log}</text>
      </g>
    </svg>
  );
};
