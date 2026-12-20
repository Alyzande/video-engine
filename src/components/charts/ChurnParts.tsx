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

/** A row of order weeks: filled dots for orders, faint dots for quiet weeks. */
const OrderRow: React.FC<{ x: number; y: number; w: number; orders: number[]; c: string; t?: number }> = ({ x, y, w, orders, c, t = 1 }) => {
  const step = w / orders.length;
  const shown = Math.ceil(clamp01(t) * orders.length);
  return (
    <g>
      {orders.slice(0, shown).map((o, i) => (
        <circle key={i} cx={x + step * (i + 0.5)} cy={y} r={o ? 9 : 4} fill={o ? c : "rgba(230,246,245,0.2)"} />
      ))}
    </g>
  );
};

/** S1: three kinds of trade customer, each on its own rhythm; one quietly stops. */
export const TradeCustomers: React.FC<{
  width: number;
  lang: string;
  nCustomers: number;
  callsPerWeek: number;
  labels: { title: string; cafe: string; restaurant: string; shop: string; stopped: string; customers: string; calls: string };
  rowsT?: number;
  numsT?: number;
}> = ({ width, lang, nCustomers, callsPerWeek, labels, rowsT = 1, numsT = 0 }) => {
  const rows: [string, number[], string][] = [
    [labels.cafe, Array.from({ length: 24 }, () => 1), AQUA],
    [labels.restaurant, Array.from({ length: 24 }, (_, i) => (i % 2 === 0 ? 1 : 0)), DUSK],
    [labels.shop, Array.from({ length: 24 }, (_, i) => (i % 4 === 1 ? 1 : 0)), PEACH],
    [labels.stopped, Array.from({ length: 24 }, (_, i) => (i < 14 && i !== 9 && i !== 12 ? 1 : 0)), CORAL],
  ];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {rows.map(([lab, o, c], i) => (
        <g key={lab} opacity={clamp01(rowsT * 4 - i)}>
          <text x={40} y={110 + i * 100} {...plain} fontSize={fs - 2} fill={c}>{lab}</text>
          <OrderRow x={40} y={140 + i * 100} w={width - 80} orders={o} c={c} t={rowsT * 1.3} />
        </g>
      ))}
      <g opacity={clamp01(numsT * 2)}>
        <rect x={40} y={540} width={width - 80} height={90} rx={10} fill={withAlpha(LIME, 0.08)} stroke={LIME} />
        <text x={70} y={596} {...mono} fill={AQUA}>{fill(labels.customers, { n: int(nCustomers, lang) })}</text>
        <text x={width - 70} y={596} textAnchor="end" {...mono} fill={LIME}>{fill(labels.calls, { n: int(callsPerWeek, lang) })}</text>
      </g>
    </svg>
  );
};

/** S2: the rule for "stopped", and what the model predicts. */
export const StopRule: React.FC<{
  width: number;
  lang: string;
  gapWeeks: number;
  labels: { title: string; rule: string; lost: string; today: string; predict: string };
  ruleT?: number;
  predictT?: number;
}> = ({ width, lang, gapWeeks, labels, ruleT = 1, predictT = 0 }) => {
  const orders = Array.from({ length: 26 }, (_, i) => (i < 14 ? 1 : 0));
  const x0 = 40, w = width - 80, step = w / orders.length;
  const gx0 = x0 + step * 14, gx1 = x0 + step * (14 + gapWeeks);
  const g = clamp01(ruleT * 1.5 - 0.5);
  const tx = x0 + step * 15.5;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <text x={width / 2} y={110} textAnchor="middle" {...mono} fill={PEACH}>{fill(labels.rule, { g: int(gapWeeks, lang) })}</text>
      <OrderRow x={x0} y={200} w={w} orders={orders} c={AQUA} t={ruleT * 1.5} />
      <g opacity={g}>
        <line x1={gx0} x2={gx0 + (gx1 - gx0) * g} y1={240} y2={240} stroke={CORAL} strokeWidth={5} />
        <line x1={gx0} x2={gx0} y1={226} y2={254} stroke={CORAL} strokeWidth={3} />
        <line x1={gx1} x2={gx1} y1={226} y2={254} stroke={CORAL} strokeWidth={3} opacity={g >= 1 ? 1 : 0} />
        <text x={(gx0 + gx1) / 2} y={290} textAnchor="middle" {...mono} fontSize={fs - 2} fill={CORAL}>{fill(labels.lost, { g: int(gapWeeks, lang) })}</text>
      </g>
      <g opacity={clamp01(predictT * 2)}>
        <line x1={tx} x2={tx} y1={172} y2={226} stroke={LIME} strokeWidth={3} strokeDasharray="8 6" />
        <text x={tx} y={160} textAnchor="middle" {...mono} fontSize={fs - 2} fill={LIME}>{labels.today}</text>
        <rect x={40} y={420} width={width - 80} height={150} rx={10} fill={withAlpha(LIME, 0.08)} stroke={LIME} />
        {wrap(fill(labels.predict, { g: int(gapWeeks, lang) }), 44).map((l, j, a) => (
          <text key={j} x={width / 2} y={495 - ((a.length - 1) * 36) / 2 + 9 + j * 36} textAnchor="middle" {...mono} fill={colours.text.primary}>{l}</text>
        ))}
      </g>
    </svg>
  );
};

/** S3: quiet for three weeks means different things; signs in the order history. */
export const OrderSigns: React.FC<{
  width: number;
  lang: string;
  examples: { weekly: { orders: number[] }; monthly: { orders: number[] } };
  labels: { title: string; weekly: string; weeklyNote: string; monthly: string; monthlyNote: string; f1: string; f2: string; f3: string; f4: string };
  rowsT?: number;
  featsT?: number;
}> = ({ width, examples, labels, rowsT = 1, featsT = 0 }) => {
  const feats = [labels.f1, labels.f2, labels.f3, labels.f4];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {[[labels.weekly, labels.weeklyNote, examples.weekly.orders, CORAL], [labels.monthly, labels.monthlyNote, examples.monthly.orders, AQUA]].map(
        ([h, note, o, c], i) => (
          <g key={String(h)} opacity={clamp01(rowsT * 2 - i)}>
            <text x={40} y={100 + i * 130} {...plain} fontSize={fs - 2} fill={String(c)}>{String(h)}</text>
            <OrderRow x={40} y={136 + i * 130} w={width - 80} orders={o as number[]} c={String(c)} />
            <text x={width - 40} y={180 + i * 130} textAnchor="end" {...mono} fontSize={fs - 2} fill={String(c)}>{String(note)}</text>
          </g>
        ),
      )}
      {feats.map((f, i) => (
        <g key={f} opacity={clamp01(featsT * feats.length - i)}>
          <rect x={40} y={340 + i * 72} width={width - 80} height={60} rx={8} fill={withAlpha(PEACH, 0.08)} stroke={withAlpha(PEACH, 0.5)} />
          <text x={70} y={379 + i * 72} {...plain} fill={colours.text.primary}>{f}</text>
        </g>
      ))}
    </svg>
  );
};

/** S4: the weekly call list, and how it did on a past week. */
export const CallList: React.FC<{
  width: number;
  lang: string;
  topRisk: number[];
  callsPerWeek: number;
  expectedLost: number;
  randomLost: number;
  gapWeeks: number;
  labels: { title: string; rank: string; risk: string; more: string; test: string; model: string; random: string };
  listT?: number;
  testT?: number;
}> = ({ width, lang, topRisk, callsPerWeek, expectedLost, randomLost, gapWeeks, labels, listT = 1, testT = 0 }) => {
  const L = 140, R = width - 150;
  const bars: [string, number, string][] = [[fill(labels.model, { n: int(callsPerWeek, lang) }), expectedLost, LIME], [labels.random, randomLost, MUTED]];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <text x={40} y={94} {...plain} fontSize={fs - 4} fill={MUTED}>{labels.rank}</text>
      <text x={width - 40} y={94} textAnchor="end" {...plain} fontSize={fs - 4} fill={MUTED}>{labels.risk}</text>
      {topRisk.slice(0, 6).map((r, i) => (
        <g key={i} opacity={clamp01(listT * 6 - i)}>
          <text x={40} y={132 + i * 42} {...plain} fill={colours.text.primary}>{`#${i + 1}`}</text>
          <rect x={L} y={112 + i * 42} width={(R - L) * r} height={26} rx={4} fill={withAlpha(CORAL, 0.8)} />
          <text x={width - 40} y={132 + i * 42} textAnchor="end" {...mono} fill={CORAL}>{pct0(r, lang)}</text>
        </g>
      ))}
      <text x={width / 2} y={392} textAnchor="middle" {...plain} fontSize={fs - 2} fill={MUTED} opacity={clamp01(listT * 2 - 1)}>
        {fill(labels.more, { n: int(callsPerWeek, lang) })}
      </text>
      <g opacity={clamp01(testT * 2)}>
        <text x={40} y={446} {...plain} fontSize={fs - 3} fill={MUTED}>{fill(labels.test, { n: int(callsPerWeek, lang), g: int(gapWeeks, lang) })}</text>
        {bars.map(([lab, v, c], i) => {
          const w = (R - L - 60) * (v / expectedLost) * clamp01(testT * 1.5 - i * 0.3);
          return (
            <g key={lab}>
              <text x={40} y={500 + i * 66} {...plain} fontSize={fs - 2} fill={c}>{lab}</text>
              <rect x={L + 120} y={478 + i * 66} width={Math.max(4, w)} height={34} rx={4} fill={c} />
              <text x={L + 136 + w} y={505 + i * 66} {...mono} fill={c}>{int(v, lang)}</text>
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/** S5: risk against yearly spend; who's worth a call. */
export const RiskValue: React.FC<{
  width: number;
  lang: string;
  riskValue: { risk: number[]; spend: number[] };
  valueShare: number;
  callsPerWeek: number;
  labels: { title: string; x: string; y: string; share: string };
  dotsT?: number;
  shareT?: number;
}> = ({ width, lang, riskValue, valueShare, callsPerWeek, labels, dotsT = 1, shareT = 0 }) => {
  const L = 120, R = width - 60, T = 90, B = 430;
  const maxS = 45000;
  const sx = (r: number) => L + r * (R - L);
  const sy = (s: number) => B - (s / maxS) * (B - T);
  const pts = riskValue.risk.map((r, i) => [r, riskValue.spend[i]]);
  const seen = new Set<string>();
  const uniq = pts.filter(([r, s]) => { const k = `${r}-${s}`; if (seen.has(k)) return false; seen.add(k); return true; });
  const bestI = uniq.reduce((b, p, i) => (p[0] * p[1] > uniq[b][0] * uniq[b][1] ? i : b), 0);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {[0, 20000, 40000].map((v) => (
        <g key={v}>
          <line x1={L} x2={R} y1={sy(v)} y2={sy(v)} stroke={GRID} />
          <text x={L - 12} y={sy(v) + 8} textAnchor="end" {...plain} fontSize={fs - 4} fill={MUTED}>{"£" + int(v / 1000, lang) + "K"}</text>
        </g>
      ))}
      {[0, 0.5, 1].map((v) => (
        <text key={v} x={sx(v)} y={B + 32} textAnchor="middle" {...plain} fontSize={fs - 4} fill={MUTED}>{pct0(v, lang)}</text>
      ))}
      <text x={(L + R) / 2} y={B + 64} textAnchor="middle" {...plain} fontSize={fs - 3} fill={MUTED}>{labels.x}</text>
      <text x={L} y={T - 20} {...plain} fontSize={fs - 3} fill={MUTED}>{labels.y}</text>
      {uniq.map(([r, s], i) => (
        <circle key={i} cx={sx(r)} cy={sy(s)} r={10 + 30 * Math.sqrt((r * s) / 25000) * clamp01(dotsT * 2 - 1)}
          fill={withAlpha(i === bestI ? LIME : CORAL, 0.55)} stroke={i === bestI ? LIME : CORAL} strokeWidth={2} opacity={clamp01(dotsT * 3)} />
      ))}
      <g opacity={clamp01(shareT * 2)}>
        <rect x={40} y={530} width={width - 80} height={100} rx={10} fill={withAlpha(LIME, 0.08)} stroke={LIME} />
        {wrap(fill(labels.share, { v: pct0(valueShare, lang), n: int(callsPerWeek, lang) }), 46).map((l, j, a) => (
          <text key={j} x={width / 2} y={580 - ((a.length - 1) * 34) / 2 + 9 + j * 34} textAnchor="middle" {...mono} fontSize={fs - 2} fill={LIME}>{l}</text>
        ))}
      </g>
    </svg>
  );
};

/** S6: called against held back. */
export const HoldBack: React.FC<{
  width: number;
  lang: string;
  ratesCalled: number;
  ratesHeld: number;
  nCalled: number;
  nHeld: number;
  saved: number;
  labels: { title: string; split: string; called: string; held: string; stopped: string; saved: string };
  splitT?: number;
  barsT?: number;
  savedT?: number;
}> = ({ width, lang, ratesCalled, ratesHeld, nCalled, nHeld, saved, labels, splitT = 1, barsT = 0, savedT = 0 }) => {
  const B = 470, T = 200, cw = 220;
  const sy = (v: number) => B - (v / 0.2) * (B - T);
  const cols: [string, number, number, string][] = [[labels.called, ratesCalled, nCalled, LIME], [labels.held, ratesHeld, nHeld, CORAL]];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <text x={width / 2} y={100} textAnchor="middle" {...plain} fontSize={fs - 2} fill={MUTED} opacity={clamp01(splitT * 2)}>{labels.split}</text>
      <text x={width / 2} y={150} textAnchor="middle" {...plain} fontSize={fs - 3} fill={MUTED} opacity={clamp01(barsT * 2)}>{labels.stopped}</text>
      {cols.map(([lab, r, n, c], i) => {
        const x = width / 2 - 260 + i * 300;
        const v = r * clamp01(barsT * 1.5 - i * 0.3);
        return (
          <g key={lab} opacity={clamp01(splitT * 2)}>
            <rect x={x} y={sy(v)} width={cw} height={B - sy(v)} rx={6} fill={withAlpha(c, 0.7)} />
            <text x={x + cw / 2} y={sy(r) - 14} textAnchor="middle" {...mono} fill={c} opacity={clamp01(barsT * 2)}>{pct0(r, lang)}</text>
            <text x={x + cw / 2} y={B + 36} textAnchor="middle" {...mono} fontSize={fs - 2} fill={c}>{lab}</text>
            <text x={x + cw / 2} y={B + 68} textAnchor="middle" {...plain} fontSize={fs - 4} fill={MUTED}>{`n = ${int(n, lang)}`}</text>
          </g>
        );
      })}
      <line x1={120} x2={width - 120} y1={B} y2={B} stroke={FRAME} />
      <g opacity={clamp01(savedT * 2)}>
        <rect x={40} y={570} width={width - 80} height={70} rx={10} fill={withAlpha(LIME, 0.1)} stroke={LIME} />
        <text x={width / 2} y={615} textAnchor="middle" {...mono} fill={LIME}>{fill(labels.saved, { v: int(saved, lang) })}</text>
      </g>
    </svg>
  );
};

/** S7: three traps. */
export const ChurnTraps: React.FC<{
  width: number;
  lang: string;
  seasonalFlagged: number;
  labels: { title: string; t1: string; b1: string; t2: string; b2: string; t3: string; b3: string };
  t1?: number;
  t2?: number;
  t3?: number;
}> = ({ width, lang, seasonalFlagged, labels, t1 = 1, t2 = 0, t3 = 0 }) => {
  const items: [string, string, string, number][] = [
    [labels.t1, labels.b1, CORAL, t1],
    [labels.t2, fill(labels.b2, { n: int(seasonalFlagged, lang) }), PEACH, t2],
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
