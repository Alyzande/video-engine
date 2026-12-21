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
const f1 = (v: number, lang: string) => formatNumber(v, "fixed1", lang);
const f2 = (v: number, lang: string) => formatNumber(v, "fixed2", lang);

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

/** S1: applications get a score; a cut-off splits approve from decline. */
export const LoanQueue: React.FC<{
  width: number;
  lang: string;
  nApps: number;
  labels: { title: string; apps: string; score: string; approve: string; decline: string; goals: string };
  appsT?: number;
  cutT?: number;
  goalsT?: number;
}> = ({ width, lang, nApps, labels, appsT = 1, cutT = 0, goalsT = 0 }) => {
  const scores = [0.91, 0.84, 0.77, 0.69, 0.62, 0.55, 0.44, 0.33];
  const L = 60, R = width - 60, cutX = L + 0.5 * (R - L);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <text x={width / 2} y={96} textAnchor="middle" {...mono} fill={AQUA} opacity={clamp01(appsT * 3)}>{fill(labels.apps, { n: int(nApps, lang) })}</text>
      <text x={L} y={140} {...plain} fontSize={fs - 4} fill={MUTED}>{labels.score}</text>
      {scores.map((s, i) => {
        const x = L + s * (R - L);
        const ok = s >= 0.5;
        const c = cutT > 0.5 ? (ok ? LIME : CORAL) : AQUA;
        return (
          <g key={i} opacity={clamp01(appsT * scores.length - i)}>
            <rect x={x - 22} y={160 + i * 38} width={44} height={28} rx={6} fill={withAlpha(c, 0.25)} stroke={c} />
            <circle cx={x} cy={174 + i * 38} r={6} fill={c} />
          </g>
        );
      })}
      <g opacity={clamp01(cutT * 2)}>
        <line x1={cutX} x2={cutX} y1={150} y2={470} stroke={PEACH} strokeWidth={3} strokeDasharray="8 6" />
        <text x={cutX + 16} y={500} {...mono} fontSize={fs - 2} fill={LIME}>{labels.approve + " →"}</text>
        <text x={cutX - 16} y={500} textAnchor="end" {...mono} fontSize={fs - 2} fill={CORAL}>{"← " + labels.decline}</text>
      </g>
      <g opacity={clamp01(goalsT * 2)}>
        <rect x={40} y={540} width={width - 80} height={76} rx={10} fill={withAlpha(DUSK, 0.1)} stroke={DUSK} />
        <text x={width / 2} y={588} textAnchor="middle" {...mono} fill={DUSK}>{labels.goals}</text>
      </g>
    </svg>
  );
};

/** S2: expected profit as the cut-off moves; the peak marked. */
export const ProfitCutoff: React.FC<{
  width: number;
  lang: string;
  profitCurve: { approve: number[]; profit: number[] };
  profitGood: number;
  lossBad: number;
  approveRate: number;
  labels: { title: string; good: string; bad: string; x: string; y: string; best: string };
  costsT?: number;
  curveT?: number;
  bestT?: number;
}> = ({ width, lang, profitCurve, profitGood, lossBad, approveRate, labels, costsT = 1, curveT = 0, bestT = 0 }) => {
  const L = 110, R = width - 50, T = 210, B = 520;
  const { approve, profit } = profitCurve;
  const minP = -1.6e6, maxP = 2.0e6;
  const sx = (a: number) => L + a * (R - L);
  const sy = (p: number) => B - ((Math.max(p, minP) - minP) / (maxP - minP)) * (B - T);
  const k = Math.max(2, Math.ceil(clamp01(curveT) * approve.length));
  const bi = profit.indexOf(Math.max(...profit));
  const cw = (width - 100) / 2;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {[[fill(labels.good, { v: int(profitGood, lang) }), LIME], [fill(labels.bad, { v: int(lossBad, lang) }), CORAL]].map(([t, c], i) => (
        <g key={i} opacity={clamp01(costsT * 2 - i)}>
          <rect x={40 + i * (cw + 20)} y={70} width={cw} height={70} rx={10} fill={withAlpha(c, 0.08)} stroke={c} />
          <text x={40 + i * (cw + 20) + cw / 2} y={114} textAnchor="middle" {...mono} fontSize={fs - 2} fill={c}>{t}</text>
        </g>
      ))}
      <g opacity={clamp01(curveT * 3)}>
        {[-1e6, 0, 1e6].map((v) => (
          <g key={v}>
            <line x1={L} x2={R} y1={sy(v)} y2={sy(v)} stroke={v === 0 ? FRAME : GRID} />
            <text x={L - 12} y={sy(v) + 8} textAnchor="end" {...plain} fontSize={fs - 4} fill={MUTED}>{(v < 0 ? "−" : "") + "£" + f1(Math.abs(v) / 1e6, lang) + "M"}</text>
          </g>
        ))}
        {[0, 0.5, 1].map((v) => (
          <text key={v} x={sx(v)} y={B + 32} textAnchor="middle" {...plain} fontSize={fs - 4} fill={MUTED}>{pct0(v, lang)}</text>
        ))}
        <text x={(L + R) / 2} y={B + 64} textAnchor="middle" {...plain} fontSize={fs - 3} fill={MUTED}>{labels.x}</text>
        <text x={L} y={T - 22} {...plain} fontSize={fs - 3} fill={MUTED}>{labels.y}</text>
        <polyline points={approve.slice(0, k).map((a, i) => `${sx(a)},${sy(profit[i])}`).join(" ")} fill="none" stroke={AQUA} strokeWidth={5} />
      </g>
      <g opacity={clamp01(bestT * 2)}>
        <line x1={sx(approve[bi])} x2={sx(approve[bi])} y1={sy(profit[bi])} y2={B} stroke={LIME} strokeWidth={2} strokeDasharray="6 6" />
        <circle cx={sx(approve[bi])} cy={sy(profit[bi])} r={10} fill={LIME} />
        <text x={sx(approve[bi])} y={sy(profit[bi]) - 22} textAnchor="middle" {...mono} fontSize={fs - 2} fill={LIME}>{fill(labels.best, { v: pct0(approveRate, lang) })}</text>
      </g>
    </svg>
  );
};

/** S3: calibration chart and the Gini. */
export const ScoreCheck: React.FC<{
  width: number;
  lang: string;
  calibration: { predicted: number[]; actual: number[]; count: number[] };
  gini: number;
  labels: { title: string; gini: string; x: string; y: string; ideal: string };
  giniT?: number;
  calT?: number;
}> = ({ width, lang, calibration, gini, labels, giniT = 1, calT = 0 }) => {
  const L = 120, R = width - 60, T = 170, B = 520, maxV = 0.4;
  const sx = (v: number) => L + (v / maxV) * (R - L);
  const sy = (v: number) => B - (v / maxV) * (B - T);
  const pts = calibration.predicted.map((p, i) => [p, calibration.actual[i], calibration.count[i]] as const).filter((x) => x[2] >= 200);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <g opacity={clamp01(giniT * 2)}>
        <text x={width / 2} y={110} textAnchor="middle" {...mono} fill={AQUA}>{fill(labels.gini, { v: f2(gini, lang) })}</text>
      </g>
      <g opacity={clamp01(calT * 3)}>
        {[0, 0.1, 0.2, 0.3, 0.4].map((v) => (
          <g key={v}>
            <line x1={L} x2={R} y1={sy(v)} y2={sy(v)} stroke={GRID} />
            <text x={L - 12} y={sy(v) + 8} textAnchor="end" {...plain} fontSize={fs - 4} fill={MUTED}>{pct0(v, lang)}</text>
            <text x={sx(v)} y={B + 32} textAnchor="middle" {...plain} fontSize={fs - 4} fill={MUTED}>{pct0(v, lang)}</text>
          </g>
        ))}
        <line x1={sx(0)} y1={sy(0)} x2={sx(maxV)} y2={sy(maxV)} stroke={FRAME} strokeWidth={2} strokeDasharray="8 8" />
        <text x={sx(0.3)} y={sy(0.34)} textAnchor="end" {...plain} fontSize={fs - 4} fill={MUTED}>{labels.ideal}</text>
        <text x={(L + R) / 2} y={B + 64} textAnchor="middle" {...plain} fontSize={fs - 3} fill={MUTED}>{labels.x}</text>
        <text x={L} y={T - 20} {...plain} fontSize={fs - 3} fill={MUTED}>{labels.y}</text>
        {pts.map(([p, a], i) => (
          <circle key={i} cx={sx(p)} cy={sy(a)} r={11} fill={PEACH} opacity={clamp01(calT * pts.length - i)} />
        ))}
      </g>
    </svg>
  );
};

/** S4: approval by sex; approval among those who repaid. */
export const GroupSplit: React.FC<{
  width: number;
  lang: string;
  rateWomen: number;
  rateMen: number;
  tprWomen: number;
  tprMen: number;
  labels: { title: string; all: string; repaid: string; women: string; men: string; proxy: string };
  allT?: number;
  repaidT?: number;
  proxyT?: number;
}> = ({ width, lang, rateWomen, rateMen, tprWomen, tprMen, labels, allT = 1, repaidT = 0, proxyT = 0 }) => {
  const L = 200, R = width - 140;
  const groups: [string, number, number, number][] = [[labels.all, rateWomen, rateMen, allT], [labels.repaid, tprWomen, tprMen, repaidT]];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {groups.map(([h, w, m, t], g) => (
        <g key={h} opacity={clamp01(t * 3)}>
          <text x={40} y={110 + g * 190} {...mono} fontSize={fs - 2} fill={colours.text.primary}>{h}</text>
          {[[labels.women, w, PEACH], [labels.men, m, DUSK]].map(([lab, v, c], i) => {
            const bw = (R - L) * Number(v) * clamp01(t * 1.5);
            return (
              <g key={String(lab)}>
                <text x={40} y={160 + g * 190 + i * 60} {...plain} fill={String(c)}>{String(lab)}</text>
                <rect x={L} y={136 + g * 190 + i * 60} width={Math.max(4, bw)} height={36} rx={4} fill={String(c)} />
                <text x={L + bw + 14} y={163 + g * 190 + i * 60} {...mono} fill={String(c)}>{pct0(Number(v), lang)}</text>
              </g>
            );
          })}
        </g>
      ))}
      <g opacity={clamp01(proxyT * 2)}>
        <rect x={40} y={520} width={width - 80} height={100} rx={10} fill={withAlpha(CORAL, 0.08)} stroke={CORAL} />
        {wrap(labels.proxy, 46).map((l, j, a) => (
          <text key={j} x={width / 2} y={570 - ((a.length - 1) * 32) / 2 + 9 + j * 32} textAnchor="middle" {...mono} fontSize={fs - 2} fill={CORAL}>{l}</text>
        ))}
      </g>
    </svg>
  );
};

/** S5: candidate models, profit against the gap; the chosen one marked. */
export const FairTradeOff: React.FC<{
  width: number;
  lang: string;
  candidates: { features: string; weight: number; gap: number }[];
  candidateProfitRel: number[];
  gapBeforeExact: number;
  gapAfterExact: number;
  profitCost: number;
  chosen: { features: string; weight: number };
  labels: { title: string; x: string; y: string; current: string; chosen: string; dropped: string; cost: string };
  dotsT?: number;
  chosenT?: number;
}> = ({ width, lang, candidates, candidateProfitRel, gapBeforeExact, gapAfterExact, profitCost, chosen, labels, dotsT = 1, chosenT = 0 }) => {
  const L = 120, R = width - 60, T = 120, B = 470;
  const minY = 0.8, maxY = 1.02, minX = -2, maxX = 7;
  const sx = (g: number) => L + ((g - minX) / (maxX - minX)) * (R - L);
  const sy = (p: number) => B - ((p - minY) / (maxY - minY)) * (B - T);
  const pts = candidates.map((c, i) => ({ g: c.gap * 100, p: candidateProfitRel[i], f: c.features, w: c.weight }));
  const isChosen = (q: { f: string; w: number }) => q.f === chosen.features && q.w === chosen.weight;
  const isBase = (q: { f: string; w: number }) => q.f === "all" && q.w === 1;
  const drop = pts.find((q) => q.f === "noProxies" && q.w === 1);
  const ch = pts.find(isChosen);
  const base = pts.find(isBase);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {[0.8, 0.9, 1.0].map((v) => (
        <g key={v}>
          <line x1={L} x2={R} y1={sy(v)} y2={sy(v)} stroke={GRID} />
          <text x={L - 12} y={sy(v) + 8} textAnchor="end" {...plain} fontSize={fs - 4} fill={MUTED}>{pct0(v, lang)}</text>
        </g>
      ))}
      {[0, 2, 4, 6].map((v) => (
        <text key={v} x={sx(v)} y={B + 32} textAnchor="middle" {...plain} fontSize={fs - 4} fill={MUTED}>{int(v, lang)}</text>
      ))}
      <line x1={sx(0)} x2={sx(0)} y1={T} y2={B} stroke={FRAME} strokeDasharray="6 6" />
      <text x={(L + R) / 2} y={B + 64} textAnchor="middle" {...plain} fontSize={fs - 3} fill={MUTED}>{labels.x}</text>
      <text x={L} y={T - 20} {...plain} fontSize={fs - 3} fill={MUTED}>{labels.y}</text>
      {pts.map((q, i) => (
        <circle key={i} cx={sx(q.g)} cy={sy(q.p)} r={10} fill={withAlpha(AQUA, 0.5)} stroke={AQUA} opacity={clamp01(dotsT * pts.length / 3 - i / 3)} />
      ))}
      {base && (
        <g opacity={clamp01(dotsT * 2)}>
          <circle cx={sx(base.g)} cy={sy(base.p)} r={13} fill="none" stroke={CORAL} strokeWidth={3} />
          <text x={sx(base.g)} y={sy(base.p) - 22} textAnchor="end" {...mono} fontSize={fs - 3} fill={CORAL}>{fill(labels.current, { g: f1(gapBeforeExact, lang) })}</text>
        </g>
      )}
      {drop && (
        <text x={sx(drop.g) + 18} y={sy(drop.p) + 8} {...plain} fontSize={fs - 4} fill={MUTED} opacity={clamp01(dotsT * 2 - 1)}>{labels.dropped}</text>
      )}
      {ch && (
        <g opacity={clamp01(chosenT * 2)}>
          <circle cx={sx(ch.g)} cy={sy(ch.p)} r={14} fill={LIME} />
          <text x={sx(ch.g) - 18} y={sy(ch.p) + 46} textAnchor="start" {...mono} fontSize={fs - 3} fill={LIME}>{fill(labels.chosen, { g: f1(gapAfterExact, lang) })}</text>
          <rect x={40} y={560} width={width - 80} height={70} rx={10} fill={withAlpha(LIME, 0.1)} stroke={LIME} />
          <text x={width / 2} y={605} textAnchor="middle" {...mono} fontSize={fs - 2} fill={LIME}>{fill(labels.cost, { a: f1(gapBeforeExact, lang), b: f1(gapAfterExact, lang), c: pct0(profitCost, lang) })}</text>
        </g>
      )}
    </svg>
  );
};

/** S6: no separate cut-offs; one rule for everyone; reasons for a decline. */
export const OneRule: React.FC<{
  width: number;
  lang: string;
  labels: { title: string; twoCuts: string; women: string; men: string; oneCut: string; letter: string; r1: string; r2: string; r3: string };
  twoT?: number;
  oneT?: number;
  letterT?: number;
}> = ({ width, labels, twoT = 1, oneT = 0, letterT = 0 }) => {
  const L = 60, R = width - 60;
  const cross = clamp01(twoT * 2 - 1);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <g opacity={clamp01(twoT * 3)}>
        <text x={L} y={100} {...plain} fontSize={fs - 2} fill={MUTED}>{labels.twoCuts}</text>
        {[[labels.women, 0.42, PEACH], [labels.men, 0.55, DUSK]].map(([lab, v, c], i) => (
          <g key={String(lab)}>
            <line x1={L} x2={R} y1={150 + i * 50} y2={150 + i * 50} stroke={GRID} strokeWidth={14} strokeLinecap="round" />
            <line x1={L + Number(v) * (R - L)} x2={L + Number(v) * (R - L)} y1={134 + i * 50} y2={166 + i * 50} stroke={String(c)} strokeWidth={5} />
            <text x={L + Number(v) * (R - L) + 12} y={158 + i * 50} {...plain} fontSize={fs - 4} fill={String(c)}>{String(lab)}</text>
          </g>
        ))}
        <line x1={L} y1={120} x2={L + (R - L) * cross} y2={120 + 90 * cross} stroke={CORAL} strokeWidth={5} />
        <line x1={R} y1={120} x2={R - (R - L) * cross} y2={120 + 90 * cross} stroke={CORAL} strokeWidth={5} />
      </g>
      <g opacity={clamp01(oneT * 2)}>
        <line x1={L} x2={R} y1={290} y2={290} stroke={GRID} strokeWidth={14} strokeLinecap="round" />
        <line x1={L + 0.5 * (R - L)} x2={L + 0.5 * (R - L)} y1={266} y2={314} stroke={LIME} strokeWidth={6} />
        <text x={width / 2} y={350} textAnchor="middle" {...mono} fill={LIME}>{labels.oneCut}</text>
      </g>
      <g opacity={clamp01(letterT * 2)}>
        <rect x={80} y={390} width={width - 160} height={230} rx={8} fill="rgba(230,246,245,0.06)" stroke={FRAME} />
        <text x={110} y={436} {...mono} fontSize={fs - 2} fill={colours.text.primary}>{labels.letter}</text>
        {[labels.r1, labels.r2, labels.r3].map((r, i) => (
          <text key={r} x={110} y={490 + i * 42} {...plain} fontSize={fs - 2} fill={colours.text.primary} opacity={clamp01(letterT * 4 - 1 - i)}>{"• " + r}</text>
        ))}
      </g>
    </svg>
  );
};

/** S7: three traps. */
export const LendTraps: React.FC<{
  width: number;
  lang: string;
  labels: { title: string; t1: string; b1: string; t2: string; b2: string; t3: string; b3: string };
  t1?: number;
  t2?: number;
  t3?: number;
}> = ({ width, labels, t1 = 1, t2 = 0, t3 = 0 }) => {
  const items: [string, string, string, number][] = [
    [labels.t1, labels.b1, CORAL, t1],
    [labels.t2, labels.b2, PEACH, t2],
    [labels.t3, labels.b3, DUSK, t3],
  ];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {items.map(([h, b, c, t], i) => (
        <g key={h} opacity={clamp01(t * 2)}>
          <rect x={40} y={76 + i * 186} width={width - 80} height={166} rx={10} fill={withAlpha(c, 0.08)} stroke={c} />
          <text x={64} y={118 + i * 186} {...mono} fill={c}>{h}</text>
          {wrap(b, 50).map((l, j) => (
            <text key={j} x={64} y={160 + i * 186 + j * 32} {...plain} fontSize={fs - 2} fill={colours.text.primary}>{l}</text>
          ))}
        </g>
      ))}
    </svg>
  );
};
