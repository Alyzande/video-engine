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
const FRAME = "rgba(230,246,245,0.45)";
const GRID = "rgba(230,246,245,0.14)";
const MUTED = "rgba(230,246,245,0.6)";

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
const int = (v: number, lang: string) => formatNumber(v, "int", lang);
const pct0 = (v: number, lang: string) => formatNumber(v, "percent0", lang);

const wrap = (s: string, n: number) => {
  const lines: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    if (cur && (cur + " " + w).length > n) { lines.push(cur); cur = w; } else cur = cur ? cur + " " + w : w;
  }
  if (cur) lines.push(cur);
  return lines;
};

const Title: React.FC<{ width: number; text: string }> = ({ width, text }) => (
  <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{text}</text>
);

/** S1: the volume, the rarity, and two ways to be wrong. */
export const PaymentStream: React.FC<{
  width: number;
  lang: string;
  perDay: number;
  fraudOneIn: number;
  labels: { title: string; perDay: string; oneIn: string; miss: string; missBody: string; block: string; blockBody: string };
  dotsT?: number;
  wrongT?: number;
}> = ({ width, lang, perDay, fraudOneIn, labels, dotsT = 1, wrongT = 0 }) => {
  const cols = 25, rows = 8, gap = (width - 80) / cols;
  const shown = Math.floor(clamp01(dotsT) * cols * rows);
  const cw = (width - 100) / 2;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {Array.from({ length: shown }, (_, i) => (
        <circle key={i} cx={40 + gap / 2 + (i % cols) * gap} cy={84 + Math.floor(i / cols) * 26} r={8}
          fill={i === 137 ? CORAL : withAlpha(AQUA, 0.55)} />
      ))}
      <g opacity={clamp01(dotsT * 2 - 1)}>
        <text x={40} y={330} {...mono} fill={AQUA}>{fill(labels.perDay, { n: int(perDay, lang) })}</text>
        <text x={width - 40} y={330} textAnchor="end" {...mono} fill={CORAL}>{fill(labels.oneIn, { n: int(fraudOneIn, lang) })}</text>
      </g>
      {[[labels.miss, labels.missBody, CORAL], [labels.block, labels.blockBody, PEACH]].map(([h, b, c], i) => (
        <g key={h} opacity={clamp01(wrongT * 2 - i)}>
          <rect x={40 + i * (cw + 20)} y={370} width={cw} height={250} rx={12} fill={withAlpha(c, 0.08)} stroke={c} />
          <text x={40 + i * (cw + 20) + cw / 2} y={420} textAnchor="middle" {...mono} fill={c}>{h}</text>
          {wrap(b, 22).map((l, j) => (
            <text key={j} x={40 + i * (cw + 20) + cw / 2} y={474 + j * 36} textAnchor="middle" {...plain} fill={colours.text.primary}>{l}</text>
          ))}
        </g>
      ))}
    </svg>
  );
};

/** S2: a payment judged against the cardholder's own habits. */
export const HabitCard: React.FC<{
  width: number;
  lang: string;
  example: { usual: number; amount: number };
  labels: { title: string; payment: string; usual: string; f1: string; f2: string; f3: string; f4: string; f5: string };
  cardT?: number;
  flagsT?: number;
}> = ({ width, lang, example, labels, cardT = 1, flagsT = 0 }) => {
  const flags = [labels.f1, labels.f2, labels.f3, labels.f4, labels.f5];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <g opacity={clamp01(cardT * 2)}>
        <rect x={40} y={76} width={width - 80} height={150} rx={12} fill={withAlpha(AQUA, 0.07)} stroke={withAlpha(AQUA, 0.6)} />
        <text x={70} y={124} {...plain} fontSize={fs - 2} fill={MUTED}>{labels.payment}</text>
        <text x={70} y={190} {...mono} fontSize={fs + 20} fill={CORAL}>{"£" + int(example.amount, lang)}</text>
        <text x={width - 70} y={124} textAnchor="end" {...plain} fontSize={fs - 2} fill={MUTED}>{labels.usual}</text>
        <text x={width - 70} y={190} textAnchor="end" {...mono} fontSize={fs + 20} fill={AQUA}>{"£" + int(example.usual, lang)}</text>
      </g>
      {flags.map((f, i) => (
        <g key={f} opacity={clamp01(flagsT * flags.length - i)}>
          <rect x={40} y={250 + i * 76} width={width - 80} height={62} rx={8} fill={withAlpha(PEACH, 0.08)} stroke={withAlpha(PEACH, 0.5)} />
          <text x={70} y={290 + i * 76} {...mono} fill={PEACH}>!</text>
          <text x={110} y={290 + i * 76} {...plain} fill={colours.text.primary}>{f}</text>
        </g>
      ))}
    </svg>
  );
};

/** S3: risk scores for genuine payments and fraud; accuracy is no guide. */
export const ScoreSplit: React.FC<{
  width: number;
  lang: string;
  scoreHistGood: number[];
  scoreHistFraud: number[];
  accNever: number;
  labels: { title: string; good: string; fraud: string; axis: string; never: string; neverBody: string };
  histT?: number;
  neverT?: number;
}> = ({ width, lang, scoreHistGood, scoreHistFraud, accNever, labels, histT = 1, neverT = 0 }) => {
  const L = 70, R = width - 50, n = scoreHistGood.length, bw = (R - L) / n;
  const panel = (h: number[], c: string, T: number, B: number, lab: string) => {
    const top = Math.sqrt(Math.max(...h));
    return (
      <g>
        <text x={L} y={T - 10} {...plain} fontSize={fs - 2} fill={c}>{lab}</text>
        {h.map((v, i) => {
          const hh = (Math.sqrt(v) / top) * (B - T) * clamp01(histT * 1.5);
          return <rect key={i} x={L + i * bw + 1} y={B - hh} width={bw - 2} height={hh} fill={c} />;
        })}
        <line x1={L} x2={R} y1={B} y2={B} stroke={FRAME} />
      </g>
    );
  };
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {panel(scoreHistGood, AQUA, 110, 250, labels.good)}
      {panel(scoreHistFraud, CORAL, 300, 440, labels.fraud)}
      {[0, 0.5, 1].map((v) => (
        <text key={v} x={L + v * (R - L)} y={472} textAnchor="middle" {...plain} fontSize={fs - 4} fill={MUTED}>{formatNumber(v, "fixed1", lang)}</text>
      ))}
      <text x={(L + R) / 2} y={502} textAnchor="middle" {...plain} fontSize={fs - 3} fill={MUTED}>{labels.axis}</text>
      <g opacity={clamp01(neverT * 2)}>
        <rect x={40} y={528} width={width - 80} height={100} rx={10} fill={withAlpha(PEACH, 0.08)} stroke={PEACH} />
        <text x={64} y={568} {...mono} fill={PEACH}>{fill(labels.never, { v: formatNumber(accNever * 100, "fixed2", lang) + "%" })}</text>
        <text x={64} y={604} {...plain} fontSize={fs - 2} fill={colours.text.primary}>{labels.neverBody}</text>
      </g>
    </svg>
  );
};

/** S4: total cost a day as the threshold moves; the cheapest point. */
export const CostThreshold: React.FC<{
  width: number;
  lang: string;
  curve: { caught: number[]; stoppedPerK: number[]; costPerDay: number[] };
  bestIndex: number;
  recall: number;
  fpPer10k: number;
  lossAvg: number;
  declineCost: number;
  labels: { title: string; missed: string; declined: string; yAxis: string; low: string; high: string; best: string; bestBody: string };
  costsT?: number;
  curveT?: number;
  bestT?: number;
}> = ({ width, lang, curve, bestIndex, recall, fpPer10k, lossAvg, declineCost, labels, costsT = 1, curveT = 0, bestT = 0 }) => {
  const L = 110, R = width - 50, T = 200, B = 470, cap = 300000;
  const n = curve.costPerDay.length;
  const sx = (i: number) => L + (i / (n - 1)) * (R - L);
  const sy = (v: number) => B - (Math.min(v, cap) / cap) * (B - T);
  const k = Math.max(2, Math.ceil(clamp01(curveT) * n));
  const pts = curve.costPerDay.slice(0, k).map((v, i) => `${sx(i)},${sy(v)}`).join(" ");
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <g opacity={clamp01(costsT * 2)}>
        <text x={40} y={100} {...plain} fontSize={fs - 2} fill={CORAL}>{fill(labels.missed, { v: int(lossAvg, lang) })}</text>
        <text x={40} y={138} {...plain} fontSize={fs - 2} fill={PEACH}>{fill(labels.declined, { v: int(declineCost, lang) })}</text>
      </g>
      <g opacity={clamp01(curveT * 3)}>
        {[0, 100000, 200000, 300000].map((v) => (
          <g key={v}>
            <line x1={L} x2={R} y1={sy(v)} y2={sy(v)} stroke={GRID} />
            <text x={L - 12} y={sy(v) + 8} textAnchor="end" {...plain} fontSize={fs - 4} fill={MUTED}>{"£" + int(v / 1000, lang) + "K"}</text>
          </g>
        ))}
        <text x={L} y={T - 20} {...plain} fontSize={fs - 3} fill={MUTED}>{labels.yAxis}</text>
        <polyline points={pts} fill="none" stroke={AQUA} strokeWidth={5} />
        <text x={L} y={B + 34} {...plain} fontSize={fs - 4} fill={MUTED}>{labels.low}</text>
        <text x={R} y={B + 34} textAnchor="end" {...plain} fontSize={fs - 4} fill={MUTED}>{labels.high}</text>
      </g>
      <g opacity={clamp01(bestT * 2)}>
        <circle cx={sx(bestIndex)} cy={sy(curve.costPerDay[bestIndex])} r={12} fill={LIME} />
        <rect x={40} y={530} width={width - 80} height={100} rx={10} fill={withAlpha(LIME, 0.08)} stroke={LIME} />
        <text x={64} y={570} {...mono} fill={LIME}>{labels.best}</text>
        <text x={64} y={606} {...plain} fontSize={fs - 2} fill={colours.text.primary}>
          {fill(labels.bestBody, { r: pct0(recall, lang), f: formatNumber(fpPer10k, "fixed1", lang) })}
        </text>
      </g>
    </svg>
  );
};

/** S5: allow, confirm in the app, or decline. */
export const ThreeBands: React.FC<{
  width: number;
  lang: string;
  bands: { stopped: number; declinedPer10k: number; checkedPerK: number; costPerDay: number };
  costPerDayBest: number;
  labels: { title: string; allow: string; check: string; decline: string; stopped: string; checked: string; cost: string; low: string; high: string };
  bandsT?: number;
  numsT?: number;
}> = ({ width, lang, bands, costPerDayBest, labels, bandsT = 1, numsT = 0 }) => {
  const segs: [string, string, number][] = [[labels.allow, AQUA, 0.5], [labels.check, PEACH, 0.3], [labels.decline, CORAL, 0.2]];
  let x = 40;
  const W = width - 80;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {segs.map(([lab, c, w], i) => {
        const x0 = x;
        x += W * w;
        return (
          <g key={lab} opacity={clamp01(bandsT * 3 - i)}>
            <rect x={x0 + 3} y={90} width={W * w - 6} height={150} rx={10} fill={withAlpha(c, 0.18)} stroke={c} strokeWidth={2} />
            {wrap(lab, Math.floor((W * w) / 16)).map((l, j) => (
              <text key={j} x={x0 + (W * w) / 2} y={160 + j * 32} textAnchor="middle" {...mono} fontSize={fs - 2} fill={c}>{l}</text>
            ))}
          </g>
        );
      })}
      <line x1={40} x2={width - 40} y1={262} y2={262} stroke={FRAME} />
      <text x={40} y={292} {...plain} fontSize={fs - 4} fill={MUTED}>{labels.low}</text>
      <text x={width - 40} y={292} textAnchor="end" {...plain} fontSize={fs - 4} fill={MUTED}>{labels.high}</text>
      <g opacity={clamp01(numsT * 2)}>
        {[
          [fill(labels.stopped, { v: pct0(bands.stopped, lang) }), CORAL],
          [fill(labels.checked, { v: formatNumber(bands.checkedPerK, "fixed1", lang) }), PEACH],
          [fill(labels.cost, { a: "£" + int(costPerDayBest / 1000, lang) + "K", b: "£" + int(bands.costPerDay / 1000, lang) + "K" }), LIME],
        ].map(([t, c], i) => (
          <g key={i}>
            <rect x={40} y={330 + i * 96} width={width - 80} height={80} rx={10} fill={withAlpha(String(c), 0.08)} stroke={String(c)} />
            <text x={64} y={380 + i * 96} {...mono} fontSize={fs - 2} fill={String(c)}>{t}</text>
          </g>
        ))}
      </g>
    </svg>
  );
};

/** S6: scoring inside the payment; fraud confirmed weeks later. */
export const LateLabels: React.FC<{
  width: number;
  lang: string;
  budget: number;
  reportAges: number[];
  reportKnown: number[];
  knownTwoWeeks: number;
  labels: { title: string; budget: string; known: string; axis: string; twoWeeks: string };
  budgetT?: number;
  curveT?: number;
}> = ({ width, lang, budget, reportAges, reportKnown, knownTwoWeeks, labels, budgetT = 1, curveT = 0 }) => {
  const L = 110, R = width - 60, T = 250, B = 540;
  const maxA = reportAges[reportAges.length - 1];
  const sx = (a: number) => L + (a / maxA) * (R - L);
  const sy = (v: number) => B - v * (B - T);
  const k = Math.max(2, Math.ceil(clamp01(curveT) * reportAges.length));
  const pts = reportAges.slice(0, k).map((a, i) => `${sx(a)},${sy(reportKnown[i])}`).join(" ");
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <g opacity={clamp01(budgetT * 2)}>
        <rect x={40} y={76} width={width - 80} height={84} rx={10} fill={withAlpha(AQUA, 0.08)} stroke={AQUA} />
        <text x={width / 2} y={128} textAnchor="middle" {...mono} fill={AQUA}>{fill(labels.budget, { b: int(budget, lang) })}</text>
      </g>
      <g opacity={clamp01(curveT * 3)}>
        <text x={L} y={T - 30} {...plain} fontSize={fs - 2} fill={MUTED}>{labels.known}</text>
        {[0, 0.5, 1].map((v) => (
          <g key={v}>
            <line x1={L} x2={R} y1={sy(v)} y2={sy(v)} stroke={GRID} />
            <text x={L - 12} y={sy(v) + 8} textAnchor="end" {...plain} fontSize={fs - 4} fill={MUTED}>{pct0(v, lang)}</text>
          </g>
        ))}
        {[0, 4, 8, 12].map((a) => (
          <text key={a} x={sx(a)} y={B + 32} textAnchor="middle" {...plain} fontSize={fs - 4} fill={MUTED}>{int(a, lang)}</text>
        ))}
        <text x={(L + R) / 2} y={B + 66} textAnchor="middle" {...plain} fontSize={fs - 3} fill={MUTED}>{labels.axis}</text>
        <polyline points={pts} fill="none" stroke={CORAL} strokeWidth={5} />
      </g>
      <g opacity={clamp01(curveT * 2 - 1)}>
        <circle cx={sx(2)} cy={sy(knownTwoWeeks)} r={10} fill={PEACH} />
        <text x={sx(2) + 20} y={sy(knownTwoWeeks) + 50} {...mono} fontSize={fs - 2} fill={PEACH}>
          {fill(labels.twoWeeks, { v: pct0(knownTwoWeeks, lang) })}
        </text>
      </g>
    </svg>
  );
};

/** S7: the catch rate drifts down as fraud changes; retraining recovers it. */
export const FraudDrift: React.FC<{
  width: number;
  lang: string;
  driftRecall: number[];
  retrainedRecall: number[];
  labels: { title: string; axis: string; month: string; old: string; retrained: string; analysts: string };
  barsT?: number;
  retrainT?: number;
  analystsT?: number;
}> = ({ width, lang, driftRecall, retrainedRecall, labels, barsT = 1, retrainT = 0, analystsT = 0 }) => {
  const L = 110, R = width - 50, T = 130, B = 450, n = driftRecall.length;
  const bw = (R - L) / n;
  const sy = (v: number) => B - v * (B - T);
  const last = n - 1;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <text x={L} y={T - 30} {...plain} fontSize={fs - 2} fill={MUTED}>{labels.axis}</text>
      {[0, 0.5, 1].map((v) => (
        <g key={v}>
          <line x1={L} x2={R} y1={sy(v)} y2={sy(v)} stroke={GRID} />
          <text x={L - 12} y={sy(v) + 8} textAnchor="end" {...plain} fontSize={fs - 4} fill={MUTED}>{pct0(v, lang)}</text>
        </g>
      ))}
      {driftRecall.map((r, i) => {
        const k = clamp01(barsT * n - i);
        return (
          <g key={i} opacity={clamp01(k * 3)}>
            <rect x={L + i * bw + (i === last ? 6 : 10)} y={sy(r * k)} width={i === last ? bw / 2 - 9 : bw - 20} height={B - sy(r * k)} rx={4} fill={withAlpha(CORAL, 0.35 + 0.5 * (i / n))} />
            <text x={L + i * bw + (i === last ? bw / 4 + 2 : bw / 2)} y={sy(r) - 10} textAnchor="middle" {...plain} fontSize={fs - 4} fill={CORAL}>{pct0(r, lang)}</text>
            <text x={L + i * bw + bw / 2} y={B + 32} textAnchor="middle" {...plain} fontSize={fs - 4} fill={MUTED}>{fill(labels.month, { n: String(i) })}</text>
          </g>
        );
      })}
      <g opacity={clamp01(retrainT * 2)}>
        <rect x={L + last * bw + bw / 2 + 3} y={sy(retrainedRecall[last])} width={bw / 2 - 9} height={B - sy(retrainedRecall[last])} rx={4} fill={withAlpha(LIME, 0.2)} stroke={LIME} strokeWidth={3} />
        <text x={L + last * bw + (3 * bw) / 4} y={sy(retrainedRecall[last]) - 10} textAnchor="middle" {...mono} fontSize={fs - 2} fill={LIME}>{pct0(retrainedRecall[last], lang)}</text>
      </g>
      <g>
        <rect x={40} y={514} width={26} height={16} fill={CORAL} opacity={clamp01(barsT * 3)} />
        <text x={76} y={530} {...plain} fontSize={fs - 3} fill={CORAL} opacity={clamp01(barsT * 3)}>{labels.old}</text>
        <rect x={40} y={550} width={26} height={16} fill="none" stroke={LIME} strokeWidth={3} opacity={clamp01(retrainT * 2)} />
        <text x={76} y={566} {...plain} fontSize={fs - 3} fill={LIME} opacity={clamp01(retrainT * 2)}>{labels.retrained}</text>
      </g>
      <text x={width / 2} y={626} textAnchor="middle" {...mono} fontSize={fs - 2} fill={DUSK} opacity={clamp01(analystsT * 2)}>{labels.analysts}</text>
    </svg>
  );
};
