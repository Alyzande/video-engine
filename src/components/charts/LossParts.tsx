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
const int = (v: number, lang: string) => formatNumber(v, "int", lang);
const money = (v: number, lang: string, fmt = "int") => "£" + formatNumber(v, fmt, lang);

/** S1: last year's daily bouquet sales, one wedding order, and tomorrow's unknown. */
export const SalesHistory: React.FC<{
  width: number;
  history: number[];
  weddingDay: number;
  lang: string;
  labels: { title: string; axis: string; wedding: string; tomorrow: string };
  barsT?: number;
  askT?: number;
}> = ({ width, history, weddingDay, lang, labels, barsT = 1, askT = 0 }) => {
  const L = 90, R = width - 120, B = 560, T = 110, max = 250;
  const bw = (R - L) / history.length;
  const ys = (v: number) => B - (v / max) * (B - T);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {[0, 50, 100, 150, 200, 250].map((v) => (
        <g key={v}>
          <line x1={L} x2={width - 40} y1={ys(v)} y2={ys(v)} stroke={GRID} />
          <text x={L - 12} y={ys(v) + 8} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{int(v, lang)}</text>
        </g>
      ))}
      {history.map((v, i) => {
        const o = clamp01(barsT * history.length - i);
        const w = i === weddingDay;
        return <rect key={i} x={L + i * bw + 2} y={ys(v * o)} width={bw - 4} height={B - ys(v * o)} rx={2} fill={w ? CORAL : withAlpha(AQUA, 0.8)} />;
      })}
      <text x={L + weddingDay * bw + bw + 10} y={ys(history[weddingDay]) + 24} {...plain} fontSize={fs - 2} fill={CORAL} opacity={clamp01(barsT * 2 - 1)}>{labels.wedding}</text>
      <g opacity={clamp01(askT * 2)}>
        <rect x={R + 14} y={ys(60)} width={bw + 16} height={B - ys(60)} rx={3} fill="none" stroke={PEACH} strokeWidth={3} strokeDasharray="6 5" />
        <text x={R + 14 + (bw + 16) / 2} y={ys(60) - 16} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={44} fill={PEACH}>?</text>
        <text x={width - 40} y={B + 70} textAnchor="end" {...plain} fontSize={fs - 2} fill={PEACH}>{labels.tomorrow}</text>
      </g>
      <line x1={L} x2={R} y1={B} y2={B} stroke={FRAME} />
      <text x={L} y={B + 36} {...plain} fontSize={fs - 2} fill={colours.text.muted}>{labels.axis}</text>
    </svg>
  );
};

/** S2: one day's error becomes a penalty; training lowers the average penalty. */
export const ErrorPenalty: React.FC<{
  width: number;
  history: number[];
  forecast: number;
  lang: string;
  labels: { title: string; forecast: string; sold: string; error: string; penalty: string; avg: string };
  gapT?: number;
  manyT?: number;
}> = ({ width, history, forecast, lang, labels, gapT = 0, manyT = 0 }) => {
  const actual = history[0];
  const B = 330, scale = 2.6;
  const days = history.slice(1, 15).filter((v) => v < 150).slice(0, 12);
  const pens = days.map((v) => Math.abs(forecast - v));
  const avg = pens.reduce((a, b) => a + b, 0) / pens.length;
  const pmax = Math.max(...pens);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {[
        { v: forecast, x: 220, c: PEACH, l: labels.forecast },
        { v: actual, x: 380, c: AQUA, l: labels.sold },
      ].map((b) => (
        <g key={b.l}>
          <rect x={b.x} y={B - b.v * scale} width={110} height={b.v * scale} rx={6} fill={withAlpha(b.c, 0.8)} />
          <text x={b.x + 55} y={B - b.v * scale - 14} textAnchor="middle" {...mono} fill={b.c}>{int(b.v, lang)}</text>
          <text x={b.x + 55} y={B + 34} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted}>{b.l}</text>
        </g>
      ))}
      <g opacity={clamp01(gapT * 2)}>
        <line x1={340} x2={500} y1={B - forecast * scale} y2={B - forecast * scale} stroke={FRAME} strokeDasharray="5 5" />
        <line x1={510} x2={510} y1={B - actual * scale} y2={B - forecast * scale} stroke={CORAL} strokeWidth={4} />
        <text x={526} y={B - ((actual + forecast) / 2) * scale + 8} {...mono} fill={CORAL}>{fill(labels.error, { n: int(Math.abs(actual - forecast), lang) })}</text>
        <text x={526} y={B - ((actual + forecast) / 2) * scale + 44} {...plain} fontSize={fs - 2} fill={colours.text.muted} opacity={clamp01(gapT * 2 - 1)}>{labels.penalty}</text>
      </g>
      <g opacity={clamp01(manyT * 2)}>
        {pens.map((p, i) => {
          const x = 120 + i * 58;
          const h = (p / pmax) * 150 * clamp01(manyT * 1.5);
          return <rect key={i} x={x} y={600 - h} width={40} height={h} rx={4} fill={withAlpha(CORAL, 0.75)} />;
        })}
        <line x1={110} x2={width - 110} y1={600 - (avg / pmax) * 150} y2={600 - (avg / pmax) * 150} stroke={LIME} strokeWidth={3} />
        <text x={110} y={420} {...plain} fontSize={fs - 2} fill={LIME}>{labels.avg}</text>
        <line x1={110} x2={width - 110} y1={600} y2={600} stroke={FRAME} />
      </g>
    </svg>
  );
};

/** S3: squaring errors of 2, 5 and 20. */
export const SquaredError: React.FC<{
  width: number;
  errors: number[];
  squares: number[];
  lang: string;
  labels: { title: string; miss: string; squared: string; times: string; mean: string };
  reveal?: number;
  sqT?: number;
}> = ({ width, errors, squares, lang, labels, reveal = 3, sqT = 0 }) => {
  const L = 300, R = width - 140;
  const max = squares[squares.length - 1];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <text x={L} y={100} {...plain} fontSize={fs - 2} fill={colours.text.muted}>{labels.squared}</text>
      {errors.map((e, i) => {
        const y = 130 + i * 120;
        const o = clamp01(reveal - i);
        const v = e + (squares[i] - e) * clamp01(sqT);
        const w = Math.max(((R - L) * v) / max, 4);
        return (
          <g key={i} opacity={o}>
            <text x={L - 20} y={y + 40} textAnchor="end" {...plain} fill={colours.text.primary}>{fill(labels.miss, { n: int(e, lang) })}</text>
            <rect x={L} y={y + 12} width={w} height={42} rx={6} fill={i === 2 ? CORAL : withAlpha(AQUA, 0.85)} />
            <text x={L + w + 14} y={y + 42} {...mono} fill={i === 2 ? CORAL : AQUA}>{int(sqT > 0.5 ? squares[i] : e, lang)}</text>
          </g>
        );
      })}
      <g opacity={clamp01(sqT * 2 - 1)}>
        <text x={width / 2} y={530} textAnchor="middle" {...mono} fill={CORAL}>{labels.times}</text>
        <text x={width / 2} y={600} textAnchor="middle" {...plain} fill={LIME}>{labels.mean}</text>
      </g>
    </svg>
  );
};

/** S4: the history as dots; squared error lands on the mean, absolute error on the median. */
export const CentreStrip: React.FC<{
  width: number;
  history: number[];
  sq: number;
  abs: number;
  lang: string;
  labels: { title: string; axis: string; sq: string; abs: string; wedding: string };
  dotsT?: number;
  linesT?: number;
}> = ({ width, history, sq, abs, lang, labels, dotsT = 1, linesT = 0 }) => {
  const L = 70, R = width - 70, max = 250;
  const xs = (v: number) => L + (v / max) * (R - L);
  const counts: Record<number, number> = {};
  const B = 470;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {[0, 50, 100, 150, 200, 250].map((v) => (
        <g key={v}>
          <line x1={xs(v)} x2={xs(v)} y1={140} y2={B} stroke={GRID} />
          <text x={xs(v)} y={B + 34} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted}>{int(v, lang)}</text>
        </g>
      ))}
      <line x1={L} x2={R} y1={B} y2={B} stroke={FRAME} />
      <text x={(L + R) / 2} y={B + 70} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted}>{labels.axis}</text>
      {history.map((v, i) => {
        const bin = Math.round(v / 5);
        counts[bin] = (counts[bin] ?? 0) + 1;
        const y = B - 14 - (counts[bin] - 1) * 20;
        const w = v > 150;
        return <circle key={i} cx={xs(v)} cy={y} r={8} fill={w ? CORAL : AQUA} opacity={clamp01(dotsT * history.length - i)} />;
      })}
      <text x={xs(240)} y={B - 40} textAnchor="middle" {...plain} fontSize={fs - 2} fill={CORAL} opacity={clamp01(dotsT * 2 - 1)}>{labels.wedding}</text>
      <g opacity={clamp01(linesT * 2)}>
        <line x1={xs(abs)} x2={xs(abs)} y1={150} y2={B} stroke={LIME} strokeWidth={4} />
        <line x1={xs(sq)} x2={xs(sq)} y1={220} y2={B} stroke={PEACH} strokeWidth={4} />
        <text x={xs(abs) - 10} y={140} textAnchor="end" {...mono} fill={LIME}>{fill(labels.abs, { n: int(abs, lang) })}</text>
        <text x={xs(sq) + 12} y={210} {...mono} fill={PEACH}>{fill(labels.sq, { n: int(sq, lang) })}</text>
      </g>
    </svg>
  );
};

/** S5: an asymmetric penalty, and the forecast that minimises the cost of mistakes. */
export const AsymLoss: React.FC<{
  width: number;
  wasteCost: number;
  lostProfit: number;
  curveQ: number[];
  costCurve: number[];
  sq: number;
  abs: number;
  asym: number;
  lang: string;
  labels: { title: string; short: string; over: string; err: string; curve: string; best: string };
  vT?: number;
  curveT?: number;
}> = ({ width, wasteCost, lostProfit, curveQ, costCurve, sq, abs, asym, lang, labels, vT = 1, curveT = 0 }) => {
  // top: penalty vs error (forecast - actual), from -15 to 15
  const cx = width / 2, top = 90, base = 280, ex = 15;
  const xe = (e: number) => cx + (e / ex) * 330;
  const pmax = lostProfit * ex;
  const ye = (p: number) => base - (p / pmax) * (base - top);
  const pen = (e: number) => (e > 0 ? wasteCost * e : -lostProfit * e);
  // bottom: cost curve vs forecast
  const L = 110, R = width - 70, B = 600, T = 380;
  const qmin = curveQ[0], qmax = curveQ[curveQ.length - 1];
  const cmin = Math.min(...costCurve), cmax = Math.max(...costCurve);
  const xq = (q: number) => L + ((q - qmin) / (qmax - qmin)) * (R - L);
  const yc = (c: number) => B - ((c - cmin) / (cmax - cmin)) * (B - T) * 0.9 - 10;
  const n = Math.max(2, Math.floor(curveQ.length * clamp01(curveT)));
  const path = curveQ.slice(0, n).map((q, i) => `${i ? "L" : "M"}${xq(q)} ${yc(costCurve[i])}`).join(" ");
  const at = (q: number) => costCurve[curveQ.indexOf(q)];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <g opacity={clamp01(vT * 2)}>
        <line x1={xe(-ex)} x2={xe(ex)} y1={base} y2={base} stroke={FRAME} />
        <line x1={cx} x2={cx} y1={top - 10} y2={base} stroke={GRID} />
        <path d={`M${xe(-ex)} ${ye(pen(-ex))} L${cx} ${ye(0)} L${xe(ex)} ${ye(pen(ex))}`} stroke={CORAL} strokeWidth={5} fill="none" strokeLinejoin="round" />
        <text x={xe(-ex)} y={top - 14} {...plain} fontSize={fs - 2} fill={CORAL}>{fill(labels.short, { v: money(lostProfit, lang) })}</text>
        <text x={xe(ex)} y={ye(pen(ex)) - 18} textAnchor="end" {...plain} fontSize={fs - 2} fill={colours.text.primary}>{fill(labels.over, { v: money(wasteCost, lang) })}</text>
        <text x={cx} y={base + 32} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.err}</text>
      </g>
      <g opacity={clamp01(curveT * 4)}>
        <line x1={L} x2={R} y1={B} y2={B} stroke={FRAME} />
        {[40, 60, 80, 100, 120].filter((q) => q >= qmin && q <= qmax).map((q) => (
          <text key={q} x={xq(q)} y={B + 30} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{int(q, lang)}</text>
        ))}
        <text x={L} y={T - 8} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.curve}</text>
        <path d={path} stroke={AQUA} strokeWidth={4} fill="none" />
      </g>
      <g opacity={clamp01(curveT * 2 - 1)}>
        {[
          { q: abs, c: LIME },
          { q: sq, c: PEACH },
        ].map((m) => (
          <circle key={m.q} cx={xq(m.q)} cy={yc(at(m.q))} r={8} fill={m.c} />
        ))}
        <circle cx={xq(asym)} cy={yc(at(asym))} r={12} fill="none" stroke={CORAL} strokeWidth={4} />
        <line x1={xq(asym)} x2={xq(asym)} y1={yc(at(asym)) + 14} y2={B} stroke={CORAL} strokeDasharray="5 5" />
        <text x={xq(asym) + 20} y={yc(at(asym)) - 80} {...mono} fill={CORAL}>{fill(labels.best, { n: int(asym, lang) })}</text>
      </g>
    </svg>
  );
};

/** S6: log loss for a yes/no prediction. */
export const LogLossCurve: React.FC<{
  width: number;
  logLoss: { p: number[]; loss: number[] };
  lang: string;
  labels: { title: string; x: string; y: string; right: string; wrong60: string; wrong99: string };
  curveT?: number;
  marksT?: number;
}> = ({ width, logLoss, lang, labels, curveT = 1, marksT = 0 }) => {
  const L = 110, R = width - 70, B = 540, T = 110, ymax = 5;
  const xs = (p: number) => L + p * (R - L);
  const ys = (v: number) => B - (Math.min(v, ymax) / ymax) * (B - T);
  const n = Math.max(2, Math.floor(logLoss.p.length * clamp01(curveT)));
  const path = logLoss.p.slice(0, n).map((p, i) => `${i ? "L" : "M"}${xs(p)} ${ys(logLoss.loss[i])}`).join(" ");
  const marks = [
    { p: 0.99, l: labels.right, c: LIME, dx: -16, anchor: "end" as const, dy: -54 },
    { p: 0.4, l: labels.wrong60, c: PEACH, dx: 16, anchor: "start" as const, dy: -20 },
    { p: 0.01, l: labels.wrong99, c: CORAL, dx: 20, anchor: "start" as const, dy: 10 },
  ];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {[0, 1, 2, 3, 4, 5].map((v) => (
        <g key={v}>
          <line x1={L} x2={R} y1={ys(v)} y2={ys(v)} stroke={GRID} />
          <text x={L - 12} y={ys(v) + 8} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{int(v, lang)}</text>
        </g>
      ))}
      {[0, 0.25, 0.5, 0.75, 1].map((p) => (
        <text key={p} x={xs(p)} y={B + 32} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{formatNumber(p, "percent0", lang)}</text>
      ))}
      <line x1={L} x2={R} y1={B} y2={B} stroke={FRAME} />
      <text x={(L + R) / 2} y={B + 70} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted}>{labels.x}</text>
      <text x={L - 60} y={(T + B) / 2} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted} transform={`rotate(-90 ${L - 60} ${(T + B) / 2})`}>{labels.y}</text>
      <path d={path} stroke={AQUA} strokeWidth={5} fill="none" />
      {marks.map((m, i) => {
        const v = -Math.log(m.p);
        return (
          <g key={i} opacity={clamp01(marksT * 3 - i)}>
            <circle cx={xs(m.p)} cy={ys(v)} r={10} fill={m.c} />
            <text x={xs(m.p) + m.dx} y={ys(v) + m.dy} textAnchor={m.anchor} {...mono} fill={m.c}>{fill(m.l, { v: formatNumber(v, "fixed2", lang) })}</text>
          </g>
        );
      })}
    </svg>
  );
};

/** S7: the training loss and the business cost don't always agree. */
export const LossVsCost: React.FC<{
  width: number;
  score: Record<string, { forecast: number; mse: number; cost: number }>;
  lang: string;
  labels: { title: string; loss: string; forecast: string; mse: string; cost: string; rows: string[]; note: string };
  reveal?: number;
  noteT?: number;
}> = ({ width, score, lang, labels, reveal = 3, noteT = 0 }) => {
  const keys = ["sq", "abs", "asym"];
  const bestMse = keys.reduce((a, k) => (score[k].mse < score[a].mse ? k : a), keys[0]);
  const bestCost = keys.reduce((a, k) => (score[k].cost < score[a].cost ? k : a), keys[0]);
  const cols = [300, 520, 740];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {[labels.forecast, labels.mse, labels.cost].map((h, i) => (
        <text key={h} x={cols[i] + 60} y={110} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{h}</text>
      ))}
      {keys.map((k, i) => {
        const y = 140 + i * 100;
        const s = score[k];
        return (
          <g key={k} opacity={clamp01(reveal - i)}>
            <rect x={40} y={y} width={width - 80} height={80} rx={12} fill="rgba(230,246,245,0.06)" stroke={GRID} />
            <text x={64} y={y + 50} {...plain} fill={colours.text.primary}>{labels.rows[i]}</text>
            <text x={cols[0] + 60} y={y + 50} textAnchor="middle" {...mono} fill={colours.text.primary}>{int(s.forecast, lang)}</text>
            <g>
              {k === bestMse && <rect x={cols[1]} y={y + 14} width={120} height={52} rx={10} fill={withAlpha(AQUA, 0.2)} stroke={AQUA} />}
              <text x={cols[1] + 60} y={y + 50} textAnchor="middle" {...mono} fill={k === bestMse ? AQUA : colours.text.muted}>{int(s.mse, lang)}</text>
            </g>
            <g>
              {k === bestCost && <rect x={cols[2]} y={y + 14} width={120} height={52} rx={10} fill={withAlpha(LIME, 0.2)} stroke={LIME} />}
              <text x={cols[2] + 60} y={y + 50} textAnchor="middle" {...mono} fill={k === bestCost ? LIME : colours.text.muted}>{money(s.cost, lang)}</text>
            </g>
          </g>
        );
      })}
      <text x={width / 2} y={480} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted} opacity={clamp01(reveal - 2)}>{labels.loss}</text>
      <text x={width / 2} y={570} textAnchor="middle" {...mono} fill={PEACH} opacity={clamp01(noteT * 2)}>{labels.note}</text>
    </svg>
  );
};
