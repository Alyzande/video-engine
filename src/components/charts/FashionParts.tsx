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
const REGION = [AQUA, CORAL, DUSK, PEACH, LIME, "#E6F6F5"];

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
const int = (v: number, lang: string) => formatNumber(v, "int", lang);
const pct0 = (v: number, lang: string) => formatNumber(v, "percent0", lang);
const f1 = (v: number, lang: string) => formatNumber(v, "fixed1", lang);
const thousands = (v: number, lang: string) => formatNumber(v / 1000, "fixed1", lang) + "K";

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

/** S1: a chain's stores, a new item in five sizes, and the two ways to get it wrong. */
export const ChainStores: React.FC<{
  width: number;
  lang: string;
  nStores: number;
  labels: { title: string; stores: string; sizes: string; few: string; fewBody: string; many: string; manyBody: string };
  storesT?: number;
  sizesT?: number;
  wrongT?: number;
}> = ({ width, lang, nStores, labels, storesT = 1, sizesT = 0, wrongT = 0 }) => {
  const cols = 15, gap = (width - 120) / (cols - 1);
  const sizes = ["XS", "S", "M", "L", "XL"];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {Array.from({ length: nStores }, (_, i) => {
        const r = Math.floor(i / cols), col = i % cols;
        return (
          <rect key={i} x={60 + col * gap - 11} y={90 + r * 40} width={22} height={22} rx={4}
            fill={withAlpha(REGION[(col >> 1) % 6], 0.75)} opacity={clamp01(storesT * nStores / 8 - i / 8)} />
        );
      })}
      <text x={width / 2} y={276} textAnchor="middle" {...mono} fill={AQUA} opacity={clamp01(storesT * 2 - 1)}>
        {fill(labels.stores, { n: int(nStores, lang) })}
      </text>
      <g opacity={clamp01(sizesT * 2)}>
        <text x={width / 2} y={330} textAnchor="middle" {...plain} fontSize={fs - 2} fill={MUTED}>{labels.sizes}</text>
        {sizes.map((s, i) => (
          <g key={s}>
            <rect x={width / 2 - 240 + i * 96} y={350} width={84} height={46} rx={8} fill={withAlpha(PEACH, 0.12)} stroke={PEACH} />
            <text x={width / 2 - 198 + i * 96} y={382} textAnchor="middle" {...mono} fill={PEACH}>{s}</text>
          </g>
        ))}
      </g>
      {[[labels.few, labels.fewBody, CORAL], [labels.many, labels.manyBody, DUSK]].map(([h, b, c], i) => (
        <g key={h} opacity={clamp01(wrongT * 2 - i)}>
          <rect x={40 + i * ((width - 100) / 2 + 20)} y={440} width={(width - 100) / 2} height={150} rx={10} fill={withAlpha(c, 0.08)} stroke={c} />
          <text x={60 + i * ((width - 100) / 2 + 20)} y={484} {...mono} fill={c}>{h}</text>
          {wrap(b, 20).map((l, j) => (
            <text key={j} x={60 + i * ((width - 100) / 2 + 20)} y={524 + j * 32} {...plain} fontSize={fs - 2} fill={colours.text.primary}>{l}</text>
          ))}
        </g>
      ))}
    </svg>
  );
};

/** S2: daily sales stop at the sell-out day; demand carries on. */
export const SoldOut: React.FC<{
  width: number;
  lang: string;
  example: { sales: number[]; demand: number[]; outDay: number; stock: number };
  underCount: number;
  labels: { title: string; axis: string; sales: string; demand: string; out: string; under: string };
  barsT?: number;
  demandT?: number;
  underT?: number;
}> = ({ width, lang, example, underCount, labels, barsT = 1, demandT = 0, underT = 0 }) => {
  const { sales, demand, outDay } = example;
  const n = sales.length, L = 70, R = width - 40, B = 420, T = 130;
  const maxY = 5;
  const bw = (R - L) / n;
  const sy = (v: number) => B - (v / maxY) * (B - T);
  const shown = Math.ceil(clamp01(barsT) * n);
  const lost = demand.map((v, i) => (i > outDay ? v : 0));
  const k = Math.ceil(clamp01(demandT) * (n - outDay - 1));
  const ox = L + bw * (outDay + 1);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {[0, 1, 2, 3, 4, 5].map((v) => (
        <g key={v}>
          <line x1={L} x2={R} y1={sy(v)} y2={sy(v)} stroke={GRID} />
          <text x={L - 12} y={sy(v) + 8} textAnchor="end" {...plain} fontSize={fs - 4} fill={MUTED}>{v}</text>
        </g>
      ))}
      {sales.slice(0, shown).map((v, i) => (
        <rect key={i} x={L + bw * i + 2} y={sy(v)} width={bw - 4} height={B - sy(v)} fill={i > outDay ? CORAL : AQUA} />
      ))}
      {Array.from({ length: Math.max(0, shown - outDay - 1) }, (_, j) => (
        <circle key={j} cx={L + bw * (outDay + 1 + j + 0.5)} cy={B} r={4} fill={CORAL} />
      ))}
      <line x1={L} x2={R} y1={B} y2={B} stroke={FRAME} />
      <text x={(L + R) / 2} y={B + 40} textAnchor="middle" {...plain} fontSize={fs - 3} fill={MUTED}>{labels.axis}</text>
      <g opacity={clamp01(barsT * 3 - 2)}>
        <line x1={ox} x2={ox} y1={T - 10} y2={B} stroke={CORAL} strokeWidth={2} strokeDasharray="6 6" />
        <text x={ox - 10} y={T - 18} textAnchor="end" {...mono} fontSize={fs - 2} fill={CORAL}>{labels.out}</text>
      </g>
      <g opacity={clamp01(demandT * 3)}>
        {lost.map((v, i) => (i > outDay && i <= outDay + k && v > 0 ? (
          <rect key={i} x={L + bw * i + 3} y={sy(v)} width={bw - 6} height={B - sy(v)} fill={withAlpha(PEACH, 0.12)} stroke={PEACH} strokeWidth={2} strokeDasharray="5 4" />
        ) : null))}
        <text x={R} y={sy(4.6)} textAnchor="end" {...mono} fontSize={fs - 2} fill={PEACH}>{labels.demand}</text>
      </g>
      <text x={L} y={T - 18} {...plain} fontSize={fs - 3} fill={AQUA}>{labels.sales}</text>
      <g opacity={clamp01(underT * 2)}>
        <rect x={40} y={520} width={width - 80} height={90} rx={10} fill={withAlpha(PEACH, 0.08)} stroke={PEACH} />
        <text x={width / 2} y={575} textAnchor="middle" {...mono} fill={PEACH}>{fill(labels.under, { v: pct0(underCount, lang) })}</text>
      </g>
    </svg>
  );
};

/** S3: a new item described by its features; similar past items; store features. */
export const NewItem: React.FC<{
  width: number;
  lang: string;
  similar: { price: number; pastPrices: number[]; pastUnits: number[] };
  labels: { title: string; item: string; cat: string; price: string; colour: string; weight: string; past: string; unitsSold: string; store: string; s1: string; s2: string; s3: string };
  cardT?: number;
  pastT?: number;
  storeT?: number;
}> = ({ width, lang, similar, labels, cardT = 1, pastT = 0, storeT = 0 }) => {
  const feats = [labels.cat, fill(labels.price, { v: int(similar.price, lang) }), labels.colour, labels.weight];
  const cw = (width - 120) / 3;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <g opacity={clamp01(cardT * 2)}>
        <rect x={40} y={76} width={width - 80} height={170} rx={10} fill={withAlpha(AQUA, 0.08)} stroke={AQUA} />
        <text x={64} y={116} {...mono} fill={AQUA}>{labels.item}</text>
        {feats.map((f, i) => (
          <text key={i} x={64 + (i % 2) * ((width - 120) / 2)} y={164 + Math.floor(i / 2) * 50} {...plain} fill={colours.text.primary}>{f}</text>
        ))}
      </g>
      <g opacity={clamp01(pastT * 2)}>
        <text x={40} y={292} {...plain} fontSize={fs - 2} fill={MUTED}>{labels.past}</text>
        {similar.pastPrices.map((p, i) => (
          <g key={i} opacity={clamp01(pastT * 4 - i)}>
            <rect x={40 + i * (cw + 20)} y={308} width={cw} height={110} rx={8} fill={withAlpha(DUSK, 0.1)} stroke={withAlpha(DUSK, 0.6)} />
            <text x={40 + i * (cw + 20) + cw / 2} y={348} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.primary}>{"£" + int(p, lang)}</text>
            <text x={40 + i * (cw + 20) + cw / 2} y={392} textAnchor="middle" {...mono} fill={DUSK}>{fill(labels.unitsSold, { v: int(similar.pastUnits[i], lang) })}</text>
          </g>
        ))}
      </g>
      <g opacity={clamp01(storeT * 2)}>
        <text x={40} y={468} {...plain} fontSize={fs - 2} fill={MUTED}>{labels.store}</text>
        {[labels.s1, labels.s2, labels.s3].map((s, i) => (
          <g key={s} opacity={clamp01(storeT * 4 - i)}>
            <rect x={40} y={484 + i * 56} width={width - 80} height={46} rx={8} fill={withAlpha(PEACH, 0.08)} stroke={withAlpha(PEACH, 0.5)} />
            <text x={64} y={516 + i * 56} {...plain} fontSize={fs - 2} fill={colours.text.primary}>{s}</text>
          </g>
        ))}
      </g>
    </svg>
  );
};

/** S4: average error per store, simple rule against the model. */
export const ForecastError: React.FC<{
  width: number;
  lang: string;
  maeBase: number;
  maeModel: number;
  labels: { title: string; sub: string; base: string; baseBody: string; model: string; modelBody: string; units: string };
  barsT?: number;
}> = ({ width, lang, maeBase, maeModel, labels, barsT = 1 }) => {
  const L = 60, R = width - 60, maxV = 15;
  const rows: [string, string, number, string][] = [[labels.base, labels.baseBody, maeBase, MUTED], [labels.model, labels.modelBody, maeModel, LIME]];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <text x={width / 2} y={96} textAnchor="middle" {...plain} fontSize={fs - 2} fill={MUTED}>{labels.sub}</text>
      {rows.map(([h, b, v, c], i) => {
        const w = (R - L - 120) * (v / maxV) * clamp01(barsT * 2 - i * 0.8);
        return (
          <g key={h} opacity={clamp01(barsT * 3 - i * 1.2)}>
            <text x={L} y={170 + i * 200} {...mono} fill={c}>{h}</text>
            <text x={L} y={206 + i * 200} {...plain} fontSize={fs - 3} fill={MUTED}>{b}</text>
            <rect x={L} y={226 + i * 200} width={Math.max(4, w)} height={56} rx={6} fill={c} />
            <text x={L + w + 16} y={264 + i * 200} {...mono} fill={c}>{fill(labels.units, { v: f1(v, lang) })}</text>
          </g>
        );
      })}
    </svg>
  );
};

/** S5: costs aren't equal; send above the middle of the range. */
export const SendRange: React.FC<{
  width: number;
  lang: string;
  lostMargin: number;
  markdownCost: number;
  rangeExample: { forecast: number; send: number; quantiles: number[]; levels: number[] };
  serviceLevel: number;
  saving: number;
  labels: { title: string; lost: string; left: string; axis: string; forecast: string; send: string; covers: string; saving: string };
  costsT?: number;
  rangeT?: number;
  sendT?: number;
  saveT?: number;
}> = ({ width, lang, lostMargin, markdownCost, rangeExample, serviceLevel, saving, labels, costsT = 1, rangeT = 0, sendT = 0, saveT = 0 }) => {
  const L = 60, R = width - 60, maxV = 55;
  const sx = (v: number) => L + (Math.min(v, maxV) / maxV) * (R - L);
  const q = rangeExample.quantiles;
  const y0 = 330;
  // shade the range: 5–95% light, 25–75% darker
  const at = (lv: number) => q[rangeExample.levels.findIndex((l) => Math.abs(l - lv) < 1e-6)];
  const cw = (width - 100) / 2;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {[[fill(labels.lost, { v: int(lostMargin, lang) }), CORAL], [fill(labels.left, { v: int(markdownCost, lang) }), DUSK]].map(([t, c], i) => (
        <g key={i} opacity={clamp01(costsT * 2 - i)}>
          <rect x={40 + i * (cw + 20)} y={74} width={cw} height={110} rx={10} fill={withAlpha(c, 0.08)} stroke={c} />
          {wrap(t, 20).map((l, j, a) => (
            <text key={j} x={40 + i * (cw + 20) + cw / 2} y={129 - ((a.length - 1) * 32) / 2 + 9 + j * 32} textAnchor="middle" {...mono} fontSize={fs - 2} fill={c}>{l}</text>
          ))}
        </g>
      ))}
      <g opacity={clamp01(rangeT * 2)}>
        <rect x={sx(at(0.05))} y={y0 - 30} width={(sx(at(0.95)) - sx(at(0.05))) * clamp01(rangeT * 1.5)} height={60} rx={6} fill={withAlpha(AQUA, 0.2)} />
        <rect x={sx(at(0.25))} y={y0 - 30} width={(sx(at(0.75)) - sx(at(0.25))) * clamp01(rangeT * 1.5)} height={60} fill={withAlpha(AQUA, 0.35)} />
        <line x1={sx(rangeExample.forecast)} x2={sx(rangeExample.forecast)} y1={y0 - 44} y2={y0 + 44} stroke={AQUA} strokeWidth={4} />
        <text x={sx(rangeExample.forecast)} y={y0 - 56} textAnchor="middle" {...mono} fontSize={fs - 2} fill={AQUA}>{fill(labels.forecast, { v: int(rangeExample.forecast, lang) })}</text>
        {[0, 10, 20, 30, 40, 50].map((v) => (
          <text key={v} x={sx(v)} y={y0 + 80} textAnchor="middle" {...plain} fontSize={fs - 4} fill={MUTED}>{v}</text>
        ))}
        <line x1={L} x2={R} y1={y0 + 52} y2={y0 + 52} stroke={FRAME} />
        <text x={(L + R) / 2} y={y0 + 114} textAnchor="middle" {...plain} fontSize={fs - 3} fill={MUTED}>{labels.axis}</text>
      </g>
      <g opacity={clamp01(sendT * 2)}>
        <line x1={sx(rangeExample.send)} x2={sx(rangeExample.send)} y1={y0 - 44} y2={y0 + 44} stroke={LIME} strokeWidth={4} />
        <text x={sx(rangeExample.send) + 12} y={y0 + 34} {...mono} fontSize={fs - 2} fill={LIME}>{fill(labels.send, { v: int(rangeExample.send, lang) })}</text>
        <text x={width / 2} y={y0 + 160} textAnchor="middle" {...mono} fontSize={fs - 2} fill={LIME}>{fill(labels.covers, { v: pct0(serviceLevel, lang) })}</text>
      </g>
      <g opacity={clamp01(saveT * 2)}>
        <rect x={40} y={540} width={width - 80} height={76} rx={10} fill={withAlpha(LIME, 0.1)} stroke={LIME} />
        <text x={width / 2} y={588} textAnchor="middle" {...mono} fill={LIME}>{fill(labels.saving, { v: pct0(saving, lang) })}</text>
      </g>
    </svg>
  );
};

/** S6: send everything at launch, or hold some back and follow early sales. */
export const HoldStock: React.FC<{
  width: number;
  lang: string;
  holdBack: number;
  lostFull: number;
  lostHold: number;
  leftFull: number;
  leftHold: number;
  lostCut: number;
  leftoverCut: number;
  labels: { title: string; flow: string; all: string; hold: string; lost: string; left: string; cut: string };
  flowT?: number;
  barsT?: number;
}> = ({ width, lang, holdBack, lostFull, lostHold, leftFull, leftHold, lostCut, leftoverCut, labels, flowT = 1, barsT = 0 }) => {
  const L = 60, R = width - 200;
  const groups: [string, number, number, number, string][] = [
    [labels.lost, lostFull, lostHold, lostCut, CORAL],
    [labels.left, leftFull, leftHold, leftoverCut, DUSK],
  ];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <g opacity={clamp01(flowT * 2)}>
        <rect x={40} y={70} width={width - 80} height={90} rx={10} fill={withAlpha(PEACH, 0.08)} stroke={PEACH} />
        {wrap(fill(labels.flow, { v: pct0(holdBack, lang) }), 42).map((l, j, a) => (
          <text key={j} x={width / 2} y={115 - ((a.length - 1) * 30) / 2 + 9 + j * 30} textAnchor="middle" {...mono} fontSize={fs - 2} fill={PEACH}>{l}</text>
        ))}
      </g>
      {groups.map(([h, a, b, cut, c], g) => {
        const maxV = Math.max(a, b);
        const y = 200 + g * 200;
        const t = clamp01(barsT * 2 - g * 0.6);
        return (
          <g key={h} opacity={clamp01(barsT * 3 - g * 1.2)}>
            <text x={L} y={y} {...mono} fill={c}>{h}</text>
            {[[labels.all, a, withAlpha(c, 0.45)], [labels.hold, b, c]].map(([lab, v, col], i) => (
              <g key={String(lab)}>
                <text x={L} y={y + 44 + i * 58} {...plain} fontSize={fs - 3} fill={MUTED}>{String(lab)}</text>
                <rect x={L + 230} y={y + 22 + i * 58} width={Math.max(4, (R - L - 230) * (Number(v) / maxV) * t)} height={34} rx={4} fill={String(col)} />
                <text x={L + 246 + (R - L - 230) * (Number(v) / maxV) * t} y={y + 48 + i * 58} {...mono} fontSize={fs - 2} fill={c}>{thousands(Number(v), lang)}</text>
              </g>
            ))}
            <text x={width - 40} y={y} textAnchor="end" {...mono} fill={c} opacity={clamp01(barsT * 2 - 1 - g * 0.3)}>{fill(labels.cut, { v: pct0(cut, lang) })}</text>
          </g>
        );
      })}
    </svg>
  );
};

/** S7: three traps. */
export const FashionTraps: React.FC<{
  width: number;
  lang: string;
  storeErr: number;
  regionErr: number;
  labels: { title: string; t1: string; b1: string; t2: string; b2: string; t3: string; b3: string };
  t1?: number;
  t2?: number;
  t3?: number;
}> = ({ width, lang, storeErr, regionErr, labels, t1 = 1, t2 = 0, t3 = 0 }) => {
  const items: [string, string, string, number][] = [
    [labels.t1, labels.b1, CORAL, t1],
    [labels.t2, labels.b2, PEACH, t2],
    [labels.t3, fill(labels.b3, { s: pct0(storeErr, lang), r: pct0(regionErr, lang) }), DUSK, t3],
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
