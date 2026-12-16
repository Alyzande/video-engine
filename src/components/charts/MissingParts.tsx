import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01, lerp } from "./scale";

const fs = type.minimum;
const BLANK = series[1].colour; // coral
const MEANC = series[3].colour; // peach
const IMPC = series[0].colour; // aqua
const TRUEC = series[2].colour; // dusk

type Row = { age: number; car: number; area: string; income: number; missing: boolean; mean: number; imputed: number };

const money = (v: number, lang: string) => `£${formatNumber(v, "int", lang)}`;

/**
 * Insurance applications as a table. `blankT` highlights the blank income cells; `dropT` fades the
 * rows that have one; `fill` ("mean" | "imputed") with `fillT` writes values into the blanks;
 * `flagT` adds an "income missing" column of 1s and 0s.
 */
export const AppTable: React.FC<{
  width: number;
  height: number;
  rows: readonly Row[];
  headers: { age: string; car: string; area: string; income: string; flag: string };
  reveal?: number;
  blankT?: number;
  dropT?: number;
  fill?: "mean" | "imputed" | null;
  fillT?: number;
  flagT?: number;
  lang?: string;
}> = ({ width, rows, headers, reveal = 1, blankT = 0, dropT = 0, fill = null, fillT = 0, flagT = 0, lang = "en" }) => {
  const ft = clamp01(flagT);
  const cols = [
    { key: "age", x: 40, w: 110 },
    { key: "car", x: 150, w: 210 },
    { key: "area", x: 360, w: 150 },
    { key: "income", x: 510, w: lerp(386, 220, ft) },
  ];
  const flagX = 510 + lerp(386, 220, ft);
  const top = 150, rowH = 50;
  return (
    <svg width={width} height={rows.length * rowH + top + 20} style={{ position: "absolute", inset: 0 }}>
      <g fontFamily={fonts.mono} fontSize={fs}>
        {cols.map((c) => (
          <text key={c.key} x={c.x + 12} y={top - 18} fill={colours.text.muted} opacity={clamp01(reveal * 3)}>{(headers as any)[c.key]}</text>
        ))}
        {ft > 0 && <text x={flagX + 12} y={top - 18} fill={series[4].colour} opacity={ft}>{headers.flag}</text>}
        <line x1={40} x2={width - 40} y1={top} y2={top} stroke={colours.text.muted} strokeWidth={2} opacity={clamp01(reveal * 3)} />
        {rows.map((r, i) => {
          const t = clamp01(reveal * rows.length * 1.2 - i);
          const y = top + i * rowH;
          const gone = r.missing ? clamp01(dropT) : 0;
          const fillV = fill === "mean" ? r.mean : r.imputed;
          const fc = fill === "mean" ? MEANC : IMPC;
          return (
            <g key={i} opacity={t * (1 - 0.8 * gone)}>
              <rect x={40} y={y + 4} width={width - 80} height={rowH - 8} rx={8} fill={i % 2 ? "transparent" : withAlpha(colours.text.primary, 0.03)} />
              <text x={cols[0].x + 12} y={y + 34} fill={colours.text.primary}>{formatNumber(r.age, "int", lang)}</text>
              <text x={cols[1].x + 12} y={y + 34} fill={colours.text.primary}>{money(r.car, lang)}</text>
              <text x={cols[2].x + 12} y={y + 34} fill={colours.text.primary}>{r.area}</text>
              {r.missing ? (
                <>
                  <rect x={cols[3].x + 6} y={y + 8} width={cols[3].w - 12} height={rowH - 16} rx={8} fill={withAlpha(BLANK, 0.18 * clamp01(blankT) * (1 - clamp01(fillT)))} stroke={BLANK} strokeWidth={2.5} strokeOpacity={clamp01(blankT) * (1 - clamp01(fillT))} />
                  {fill && fillT > 0 && <text x={cols[3].x + 12} y={y + 34} fill={fc} fontWeight={700} opacity={clamp01(fillT)}>{money(fillV, lang)}</text>}
                </>
              ) : (
                <text x={cols[3].x + 12} y={y + 34} fill={colours.text.primary}>{money(r.income, lang)}</text>
              )}
              {ft > 0 && <text x={flagX + 12} y={y + 34} fill={r.missing ? series[4].colour : colours.text.muted} fontWeight={r.missing ? 700 : 400} opacity={ft}>{r.missing ? "1" : "0"}</text>}
              {gone > 0 && <line x1={40} x2={lerp(40, width - 40, gone)} y1={y + rowH / 2} y2={y + rowH / 2} stroke={BLANK} strokeWidth={3} />}
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/**
 * Income histograms on shared bins. `trueT` draws everyone's true incomes as an outline; `answeredT`,
 * `filledT`, `imputedT` draw filled bars (cross-fading between them); `yMax` sets the scale (tween
 * it to make room for a spike). `markers` are vertical lines with labels, shown by `markersT`.
 */
export const IncomeHist: React.FC<{
  width: number;
  height: number;
  edges: readonly number[];
  histTrue: readonly number[];
  histAnswered: readonly number[];
  histFilled: readonly number[];
  histImputed: readonly number[];
  labels: { x: string; y: string; true: string; answered: string; filled: string; imputed: string };
  yMax?: number;
  trueT?: number;
  answeredT?: number;
  filledT?: number;
  imputedT?: number;
  markers?: readonly { value: number; label: string; colour: string; level?: number }[];
  markersT?: number;
  lang?: string;
}> = ({ width, height, edges, histTrue, histAnswered, histFilled, histImputed, labels, yMax = 170, trueT = 0, answeredT = 0, filledT = 0, imputedT = 0, markers = [], markersT = 0, lang = "en" }) => {
  const L = 100, R = width - 40, T = 190, B = height - 110;
  const x = (v: number) => L + ((v - edges[0]) / (edges[edges.length - 1] - edges[0])) * (R - L);
  const y = (c: number) => B - (Math.min(c, yMax * 1.05) / yMax) * (B - T);
  const nb = edges.length - 1;
  const bars = (h: readonly number[], c: string, o: number, key: string) =>
    o > 0 ? h.map((v, i) => <rect key={`${key}${i}`} x={x(edges[i]) + 2} y={y(v)} width={x(edges[i + 1]) - x(edges[i]) - 4} height={B - y(v)} fill={withAlpha(c, 0.75)} opacity={o} />) : null;
  // Cross-fade: later layers take over.
  const fT = clamp01(filledT), iT = clamp01(imputedT);
  const aO = clamp01(answeredT) * (1 - fT) * (1 - iT);
  const fO = fT * (1 - iT);
  const outline = histTrue.map((v, i) => `${i ? "L" : "M"} ${x(edges[i])} ${y(v)} L ${x(edges[i + 1])} ${y(v)}`).join(" ");
  const legend = [
    { c: TRUEC, t: clamp01(trueT), label: labels.true, outline: true },
    { c: MEANC, t: fO, label: labels.filled },
    { c: IMPC, t: Math.max(aO, iT), label: iT > aO ? labels.imputed : labels.answered },
  ].filter((l) => l.t > 0.01);
  const ticks = [0, 20000, 40000, 60000, 80000, 100000];
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      <g fontFamily={fonts.mono} fontSize={fs}>
        <line x1={L} x2={R} y1={B} y2={B} stroke={colours.text.muted} strokeWidth={2} />
        {ticks.map((v) => <text key={v} x={x(v)} y={B + 34} textAnchor="middle" fill={colours.text.muted}>{v === 0 ? "£0" : `£${v / 1000}k`}</text>)}
        <text x={(L + R) / 2} y={B + 76} textAnchor="middle" fill={colours.text.warm}>{labels.x}</text>
        <text x={L - 60} y={T - 20} fill={colours.text.warm}>{labels.y}</text>
        {bars(histAnswered, IMPC, aO, "a")}
        {bars(histFilled, MEANC, fO, "f")}
        {bars(histImputed, IMPC, iT, "i")}
        {trueT > 0 && <path d={outline} fill="none" stroke={TRUEC} strokeWidth={4} opacity={clamp01(trueT)} />}
        {histFilled.length === nb && fO > 0.5 && (() => {
          const k = histFilled.indexOf(Math.max(...histFilled));
          return histFilled[k] > yMax * 1.05 ? <text x={x(edges[k + 1]) + 8} y={T + 24} fill={MEANC} fontWeight={700}>{`▲ ${formatNumber(histFilled[k], "int", lang)}`}</text> : null;
        })()}
        {markers.map((m, i) => (
          <g key={i} opacity={clamp01(markersT * markers.length - i)}>
            <line x1={x(m.value)} x2={x(m.value)} y1={T - 10 + (m.level ?? 0) * 40} y2={B} stroke={m.colour} strokeWidth={3} strokeDasharray="8 6" />
            <text x={x(m.value) + 10} y={T + 12 + (m.level ?? 0) * 40} fill={m.colour} fontWeight={700}>{m.label}</text>
          </g>
        ))}
        <g transform={`translate(${L}, 122)`}>
          {legend.map((l, i) => (
            <g key={l.label} transform={`translate(${i * 280}, 0)`} opacity={l.t}>
              {l.outline ? <line x1={0} x2={28} y1={-8} y2={-8} stroke={l.c} strokeWidth={4} /> : <rect x={0} y={-20} width={28} height={24} fill={withAlpha(l.c, 0.75)} />}
              <text x={40} y={0} fill={colours.text.primary}>{l.label}</text>
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
};

/**
 * Training rows teach the imputer its fill-in values, which are then applied to the test rows.
 * `trainT`, `learnT`, `applyT` reveal each step; `crossT` shows the forbidden test → imputer arrow,
 * crossed out.
 */
export const ImputeFlow: React.FC<{
  width: number;
  height: number;
  labels: { train: string; test: string; imputer: string; learn: string; apply: string; value: string };
  nTrain: number;
  nTest: number;
  trainT?: number;
  learnT?: number;
  applyT?: number;
  crossT?: number;
  lang?: string;
}> = ({ width, labels, nTrain, nTest, trainT = 0, learnT = 0, applyT = 0, crossT = 0, lang = "en" }) => {
  const trainC = series[0].colour, testC = series[3].colour, impC = series[4].colour;
  const box = (x: number, y: number, w: number, h: number, c: string, title: string, sub: string, o: number) => (
    <g opacity={o}>
      <rect x={x} y={y} width={w} height={h} rx={18} fill={withAlpha(c, 0.1)} stroke={c} strokeWidth={3} />
      <text x={x + w / 2} y={y + h / 2 - 6} textAnchor="middle" fill={c} fontWeight={700} fontSize={fs + 6}>{title}</text>
      <text x={x + w / 2} y={y + h / 2 + 32} textAnchor="middle" fill={colours.text.muted}>{sub}</text>
    </g>
  );
  const arrow = (x1: number, y1: number, x2: number, y2: number, c: string, t: number, label: string, dash?: string) => {
    if (t <= 0) return null;
    const xe = lerp(x1, x2, clamp01(t)), ye = lerp(y1, y2, clamp01(t));
    const a = Math.atan2(y2 - y1, x2 - x1);
    return (
      <g>
        <line x1={x1} y1={y1} x2={xe} y2={ye} stroke={c} strokeWidth={4} strokeDasharray={dash} />
        {t >= 1 && <path d={`M ${x2} ${y2} l ${-16 * Math.cos(a) + 9 * Math.sin(a)} ${-16 * Math.sin(a) - 9 * Math.cos(a)} l ${-18 * Math.sin(a)} ${18 * Math.cos(a)} Z`} fill={c} />}
        <text x={(x1 + x2) / 2 + (y1 === y2 ? 0 : 14)} y={(y1 + y2) / 2 + (y1 === y2 ? -16 : 8)} textAnchor={y1 === y2 ? "middle" : "start"} fill={c} opacity={clamp01(t * 2 - 1)}>{label}</text>
      </g>
    );
  };
  const bw = 300, bh = 170;
  const tx = 60, ty = 200;
  const ix = width - 60 - bw, iy = 200;
  const sx = 60, sy = 480;
  return (
    <svg width={width} height={700} style={{ position: "absolute", inset: 0 }}>
      <g fontFamily={fonts.mono} fontSize={fs}>
        {box(tx, ty, bw, bh, trainC, labels.train, `${formatNumber(nTrain, "int", lang)}`, clamp01(trainT * 2))}
        {box(sx, sy, bw, bh, testC, labels.test, `${formatNumber(nTest, "int", lang)}`, clamp01(trainT * 2))}
        {box(ix, iy, bw, bh, impC, labels.imputer, labels.value, clamp01(learnT * 2))}
        {arrow(tx + bw + 10, ty + bh / 2, ix - 10, iy + bh / 2, trainC, learnT, labels.learn)}
        {arrow(ix + 30, iy + bh + 10, sx + bw + 10, sy + 30, impC, applyT, labels.apply)}
        {crossT > 0 && (
          <g opacity={clamp01(crossT)}>
            <line x1={sx + bw + 10} y1={sy + bh - 30} x2={ix + bw / 2 + 40} y2={iy + bh + 10} stroke={BLANK} strokeWidth={4} strokeDasharray="10 8" />
            <g transform={`translate(${(sx + bw + 10 + ix + bw / 2 + 40) / 2}, ${(sy + bh - 30 + iy + bh + 10) / 2})`}>
              <circle r={30} fill={colours.bg.base} stroke={BLANK} strokeWidth={4} />
              <path d="M -14 -14 L 14 14 M 14 -14 L -14 14" stroke={BLANK} strokeWidth={5} strokeLinecap="round" />
            </g>
          </g>
        )}
      </g>
    </svg>
  );
};
