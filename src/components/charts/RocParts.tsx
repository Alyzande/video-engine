import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01, lerp } from "./scale";

const fs = type.minimum;
const AQUA = series[0].colour;
const CORAL = series[1].colour;
const DUSK = series[2].colour;
const PEACH = series[3].colour;
const LIME = series[4].colour;

type GridPt = { q: number; thr: number; tpr: number; fpr: number };
type Curve = { fpr: readonly number[]; tpr: readonly number[] };

/** Cut-off, share of givers reached and share of non-givers written to, when writing to the top q of the list. */
const at = (grid: readonly GridPt[], q: number) => {
  const n = grid.length - 1;
  const x = clamp01(q) * n;
  const i = Math.min(n - 1, Math.floor(x));
  const f = x - i;
  const a = grid[i], b = grid[i + 1];
  return { thr: lerp(a.thr, b.thr, f), tpr: lerp(a.tpr, b.tpr, f), fpr: lerp(a.fpr, b.fpr, f) };
};

const pct = (v: number, lang: string) => formatNumber(v, "percent0", lang);
const lines = (s: string) => s.split("\n");

/**
 * Model scores for this year's list: givers above the axis, non-givers below, each bar the share of its own group.
 * `q` is the share of the list written to; the cut-off line sits at the matching score and the bars to its right
 * (letters sent) are bright. `reveal` grows the bars; `cutT` shows the cut-off.
 */
export const ScoreHist: React.FC<{
  width: number;
  hist: { edges: readonly number[]; posShare: readonly number[]; negShare: readonly number[] };
  grid: readonly GridPt[];
  nPos: number;
  nNeg: number;
  labels: { x: string; givers: string; nonGivers: string; sent: string; cut: string };
  q?: number;
  /** Exact cut-off to draw (overrides the one looked up from `q`). */
  thr?: number;
  reveal?: number;
  cutT?: number;
  lang?: string;
}> = ({ width, hist, grid, nPos, nNeg, labels, q = 0, thr: thrFixed, reveal = 1, cutT = 0, lang = "en" }) => {
  const px0 = 76, px1 = width - 56, yA = 370, hUp = 250, hDown = 250;
  const sx = (v: number) => px0 + v * (px1 - px0);
  const maxP = Math.max(...hist.posShare), maxN = Math.max(...hist.negShare);
  const r = clamp01(reveal);
  const ct = clamp01(cutT);
  const thr = thrFixed ?? at(grid, q).thr;
  const xc = sx(thr);
  const bw = hist.edges[1] - hist.edges[0];
  const sent = (k: number) => ct > 0 && hist.edges[k] + bw / 2 >= thr;
  const flip = xc > px1 - 300;
  const ticks = [0, 0.2, 0.4, 0.6, 0.8, 1];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {ct > 0 && <rect x={xc} y={90} width={Math.max(0, px1 - xc)} height={560} fill={withAlpha(PEACH, 0.1 * ct)} />}
      {hist.posShare.map((v, k) => {
        const h = (v / maxP) * hUp * r;
        const on = sent(k);
        return <rect key={`p${k}`} x={sx(hist.edges[k]) + 2} y={yA - 4 - h} width={sx(bw) - px0 - 4} height={h} fill={withAlpha(AQUA, on ? 0.95 : 0.45)} />;
      })}
      {hist.negShare.map((v, k) => {
        const h = (v / maxN) * hDown * r;
        const on = sent(k);
        return <rect key={`n${k}`} x={sx(hist.edges[k]) + 2} y={yA + 4} width={sx(bw) - px0 - 4} height={h} fill={withAlpha(CORAL, on ? 0.95 : 0.45)} />;
      })}
      <line x1={px0} x2={px1} y1={yA} y2={yA} stroke={colours.text.muted} strokeWidth={2} />
      <text x={px1} y={118} textAnchor="end" fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={AQUA} opacity={r}>
        {`${labels.givers} (${formatNumber(nPos, "int", lang)})`}
      </text>
      <text x={px1} y={yA + hDown - 6} textAnchor="end" fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={CORAL} opacity={r}>
        {`${labels.nonGivers} (${formatNumber(nNeg, "int", lang)})`}
      </text>
      {ct > 0 && (
        <g opacity={ct}>
          <line x1={xc} x2={xc} y1={150} y2={650} stroke={PEACH} strokeWidth={4} />
          <text x={flip ? xc - 14 : xc + 14} y={540} textAnchor={flip ? "end" : "start"} fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={PEACH}>
            {`${labels.cut} ${formatNumber(thr, "fixed2", lang)}`}
          </text>
          <text x={flip ? xc - 14 : xc + 14} y={576} textAnchor={flip ? "end" : "start"} fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={PEACH}>
            {labels.sent}
          </text>
        </g>
      )}
      {ticks.map((v) => (
        <text key={v} x={sx(v)} y={686} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{formatNumber(v, "fixed1", lang)}</text>
      ))}
      <text x={(px0 + px1) / 2} y={716} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{labels.x}</text>
    </svg>
  );
};

/**
 * The ROC square: share of givers reached (up) against share of non-givers written to (across).
 * `traceT` draws the curve up to `q` with a moving point (`dotT`); `diagT` and `perfectT` add the random and perfect
 * references; `aucT` shades the area; `bestT` marks the best cut-off with the money readout; `modelsT` swaps the main
 * curve (`mainO`) for the two smaller models and shades where each is ahead; `precT` adds the precision note.
 */
export const RocPlot: React.FC<{
  width: number;
  grid: readonly GridPt[];
  roc: Curve;
  auc: number;
  best?: { fpr: number; tpr: number; shareSent: number; net: number; netAll: number };
  cost?: number;
  gift?: number;
  models?: { aucA: number; aucB: number; A: Curve; B: Curve };
  labels: {
    x: string; y: string; random: string; perfect: string; auc: string; cut: string;
    cost: string; gift: string; top: string; net: string; all: string;
    a: string; b: string; aAhead: string; bAhead: string; prec: string;
  };
  q?: number;
  traceT?: number;
  dotT?: number;
  diagT?: number;
  perfectT?: number;
  aucT?: number;
  bestT?: number;
  mainO?: number;
  modelsT?: number;
  aheadT?: number;
  precT?: number;
  lang?: string;
}> = ({ width, grid, roc, auc, best, cost = 0, gift = 0, models, labels, q = 1, traceT = 1, dotT = 0, diagT = 0, perfectT = 0, aucT = 0,
  bestT = 0, mainO = 1, modelsT = 0, aheadT = 0, precT = 0, lang = "en" }) => {
  const px0 = 120, side = 520, py0 = 96;
  const px1 = px0 + side, py1 = py0 + side;
  const sx = (v: number) => px0 + v * side;
  const sy = (v: number) => py1 - v * side;
  const mono = { fontFamily: fonts.mono, fontWeight: 700, fontSize: fs } as const;
  const tt = clamp01(traceT);
  const qq = clamp01(q);
  const cur = at(grid, qq);
  const nShown = Math.floor(qq * (grid.length - 1));
  const tracePts = grid.slice(0, nShown + 1).map((p) => `${sx(p.fpr).toFixed(1)},${sy(p.tpr).toFixed(1)}`);
  tracePts.push(`${sx(cur.fpr).toFixed(1)},${sy(cur.tpr).toFixed(1)}`);
  const curvePts = (c: Curve) => c.fpr.map((f, i) => `${sx(f).toFixed(1)},${sy(c.tpr[i]).toFixed(1)}`).join(" ");
  const ticks = [0, 0.5, 1];
  const rx = px1 + 30;
  // Where each smaller model is ahead: shade between the curves on a common grid.
  const ahead = (() => {
    if (!models) return { a: "", b: "" };
    const interp = (c: Curve, x: number) => {
      let i = 1;
      while (i < c.fpr.length - 1 && c.fpr[i] < x) i++;
      const x0 = c.fpr[i - 1], x1 = c.fpr[i];
      const f = x1 > x0 ? (x - x0) / (x1 - x0) : 1;
      return lerp(c.tpr[i - 1], c.tpr[i], clamp01(f));
    };
    const xs = Array.from({ length: 201 }, (_, i) => i / 200);
    const ya = xs.map((x) => interp(models.A, x)), yb = xs.map((x) => interp(models.B, x));
    const band = (win: (i: number) => boolean) => {
      const polys: string[] = [];
      let i = 0;
      while (i < xs.length) {
        if (!win(i)) { i++; continue; }
        const s0 = i;
        while (i < xs.length && win(i)) i++;
        const top: string[] = [], bot: string[] = [];
        for (let k = s0; k < i; k++) {
          top.push(`${sx(xs[k]).toFixed(1)},${sy(Math.max(ya[k], yb[k])).toFixed(1)}`);
          bot.unshift(`${sx(xs[k]).toFixed(1)},${sy(Math.min(ya[k], yb[k])).toFixed(1)}`);
        }
        polys.push([...top, ...bot].join(" "));
      }
      return polys.join("|");
    };
    return { a: band((i) => ya[i] > yb[i] + 0.003), b: band((i) => yb[i] > ya[i] + 0.003) };
  })();
  const mt = clamp01(modelsT), at_ = clamp01(aheadT);
  const readout = (y: number, label: string, value: string, colour: string, o: number) => (
    <g opacity={o}>
      {lines(label).map((l, i) => <text key={i} x={rx} y={y + i * 30} fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{l}</text>)}
      <text x={rx} y={y + lines(label).length * 30 + 8} {...mono} fontSize={fs + 8} fill={colour}>{value}</text>
    </g>
  );
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {/* frame and grid */}
      <rect x={px0} y={py0} width={side} height={side} fill="none" stroke={withAlpha(colours.text.muted, 0.5)} strokeWidth={2} />
      {[0.25, 0.5, 0.75].map((v) => (
        <g key={v} stroke={withAlpha(colours.text.muted, 0.14)} strokeWidth={1.5}>
          <line x1={sx(v)} x2={sx(v)} y1={py0} y2={py1} />
          <line x1={px0} x2={px1} y1={sy(v)} y2={sy(v)} />
        </g>
      ))}
      {ticks.map((v) => (
        <g key={v}>
          <text x={sx(v)} y={py1 + 34} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{pct(v, lang)}</text>
          <text x={px0 - 12} y={sy(v) + 9} textAnchor="end" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{pct(v, lang)}</text>
        </g>
      ))}
      <text x={px0 + side / 2} y={py1 + 72} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={CORAL}>{labels.x}</text>
      <text x={0} y={0} transform={`translate(${px0 - 84}, ${py0 + side / 2}) rotate(-90)`} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={AQUA}>{labels.y}</text>

      {/* AUC shading */}
      {aucT > 0 && (
        <g opacity={clamp01(aucT) * mainO}>
          <polygon points={`${sx(0)},${sy(0)} ${curvePts(roc)} ${sx(1)},${sy(0)}`} fill={withAlpha(AQUA, 0.22)} />
          <text x={sx(0.7)} y={sy(0.14)} textAnchor="middle" {...mono} fontSize={fs + 14} fill={AQUA}>{`${labels.auc} ${formatNumber(auc, "fixed2", lang)}`}</text>
        </g>
      )}
      {/* references */}
      <g opacity={clamp01(diagT)}>
        <line x1={sx(0)} y1={sy(0)} x2={sx(1)} y2={sy(1)} stroke={colours.text.muted} strokeWidth={3} strokeDasharray="12 10" />
        <text x={sx(0.56)} y={sy(0.5) + 42} transform={`rotate(-45, ${sx(0.56)}, ${sy(0.5) + 42})`} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{labels.random}</text>
      </g>
      <g opacity={clamp01(perfectT)}>
        <polyline points={`${sx(0)},${sy(0)} ${sx(0)},${sy(1)} ${sx(1)},${sy(1)}`} fill="none" stroke={LIME} strokeWidth={5} strokeDasharray="14 8" />
        <circle cx={sx(0)} cy={sy(1)} r={10} fill={LIME} />
        <text x={sx(0) + 20} y={sy(1) - 18} {...mono} fill={LIME}>{labels.perfect}</text>
      </g>
      {/* main curve */}
      {tt > 0 && (
        <g opacity={tt * mainO}>
          <polyline points={tracePts.join(" ")} fill="none" stroke={AQUA} strokeWidth={6} strokeLinejoin="round" />
        </g>
      )}
      {dotT > 0 && (
        <g opacity={clamp01(dotT) * mainO}>
          <circle cx={sx(cur.fpr)} cy={sy(cur.tpr)} r={13} fill={PEACH} stroke={colours.bg.base} strokeWidth={3} />
          <text x={sx(cur.fpr) + 22} y={sy(cur.tpr) + 40} {...mono} fill={PEACH}>{`${labels.cut} ${formatNumber(cur.thr, "fixed2", lang)}`}</text>
        </g>
      )}
      {/* best cut-off and the money: bestT steps 0–5 reveal cost, gift, the best point, net raised, writing to everyone */}
      {best && bestT > 0 && (
        <g opacity={mainO}>
          <g opacity={clamp01(bestT - 2)}>
            <circle cx={sx(best.fpr)} cy={sy(best.tpr)} r={15} fill={LIME} stroke={colours.bg.base} strokeWidth={3} />
            {lines(`${labels.top} ${pct(best.shareSent, lang)}`).map((l, i, a) => (
              <text key={i} x={sx(best.fpr) - 24} y={sy(best.tpr) - 14 - (a.length - 1 - i) * 32} textAnchor="end" {...mono} fill={LIME}>{l}</text>
            ))}
          </g>
          {readout(py0 + 10, labels.cost, `£${formatNumber(cost, "int", lang)}`, CORAL, clamp01(bestT))}
          {readout(py0 + 130, labels.gift, `£${formatNumber(gift, "int", lang)}`, AQUA, clamp01(bestT - 1))}
          {readout(py0 + 250, labels.net, `£${formatNumber(best.net, "int", lang)}`, LIME, clamp01(bestT - 3))}
          {readout(py0 + 390, labels.all, `£${formatNumber(best.netAll, "int", lang)}`, colours.text.muted, clamp01(bestT - 4))}
        </g>
      )}
      {/* two smaller models */}
      {models && mt > 0 && (
        <g opacity={mt}>
          {at_ > 0 && (
            <g opacity={at_}>
              {ahead.b.split("|").filter(Boolean).map((p, i) => <polygon key={`b${i}`} points={p} fill={withAlpha(DUSK, 0.45)} />)}
              {ahead.a.split("|").filter(Boolean).map((p, i) => <polygon key={`a${i}`} points={p} fill={withAlpha(PEACH, 0.35)} />)}
            </g>
          )}
          <polyline points={curvePts(models.A)} fill="none" stroke={PEACH} strokeWidth={5} strokeLinejoin="round" />
          <polyline points={curvePts(models.B)} fill="none" stroke={DUSK} strokeWidth={5} strokeLinejoin="round" />
          {readout(py0 + 10, labels.a, `${labels.auc} ${formatNumber(models.aucA, "fixed2", lang)}`, PEACH, 1)}
          {readout(py0 + 150, labels.b, `${labels.auc} ${formatNumber(models.aucB, "fixed2", lang)}`, DUSK, 1)}
          <g opacity={at_}>
            <text x={sx(0.12)} y={sy(0.03)} {...mono} fill={DUSK}>{labels.bAhead}</text>
            <text x={sx(0.55)} y={sy(0.03)} {...mono} fill={PEACH}>{labels.aAhead}</text>
          </g>
          {readout(py0 + 330, labels.prec, "", PEACH, clamp01(precT))}
        </g>
      )}
    </svg>
  );
};

/**
 * Random giver / non-giver pairs on a score line: the giver (aqua) and non-giver (coral) dots, and a tick when the
 * giver scored higher. `reveal` counts the pairs shown; `tallyT` shows the share over all drawn pairs.
 */
export const PairsView: React.FC<{
  width: number;
  pairs: readonly { giver: number; nonGiver: number; win: boolean }[];
  share: number;
  total: number;
  labels: { giver: string; nonGiver: string; higher: string; of: string; x: string };
  reveal?: number;
  tallyT?: number;
  lang?: string;
}> = ({ width, pairs, share, total, labels, reveal = 0, tallyT = 0, lang = "en" }) => {
  const px0 = 60, px1 = width - 130;
  const sx = (v: number) => px0 + v * (px1 - px0);
  const mono = { fontFamily: fonts.mono, fontWeight: 700, fontSize: fs } as const;
  const y0 = 150, dy = 48;
  const wins = Math.round(share * total);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <circle cx={px0 + 10} cy={96} r={11} fill={AQUA} />
      <text x={px0 + 32} y={105} {...mono} fill={AQUA}>{labels.giver}</text>
      <circle cx={px0 + 250} cy={96} r={11} fill={CORAL} />
      <text x={px0 + 272} y={105} {...mono} fill={CORAL}>{labels.nonGiver}</text>
      {pairs.map((p, i) => {
        const o = clamp01(reveal - i);
        if (o <= 0) return null;
        const y = y0 + i * dy;
        return (
          <g key={i} opacity={o}>
            <line x1={px0} x2={px1} y1={y} y2={y} stroke={withAlpha(colours.text.muted, 0.35)} strokeWidth={2} />
            <line x1={sx(p.nonGiver)} x2={sx(p.giver)} y1={y} y2={y} stroke={p.win ? withAlpha(LIME, 0.6) : withAlpha(CORAL, 0.6)} strokeWidth={5} />
            <circle cx={sx(p.nonGiver)} cy={y} r={12} fill={CORAL} />
            <circle cx={sx(p.giver)} cy={y} r={12} fill={AQUA} />
            {p.win ? (
              <path d={`M ${px1 + 40} ${y} l 10 11 l 20 -22`} fill="none" stroke={LIME} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <path d={`M ${px1 + 42} ${y - 11} l 22 22 M ${px1 + 64} ${y - 11} l -22 22`} fill="none" stroke={CORAL} strokeWidth={5} strokeLinecap="round" />
            )}
          </g>
        );
      })}
      {[0, 0.5, 1].map((v) => (
        <text key={v} x={sx(v)} y={y0 + pairs.length * dy + 4} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{formatNumber(v, "fixed1", lang)}</text>
      ))}
      <text x={(px0 + px1) / 2} y={y0 + pairs.length * dy + 38} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{labels.x}</text>
      <g opacity={clamp01(tallyT)}>
        <text x={width / 2} y={y0 + pairs.length * dy + 96} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{labels.higher}</text>
        <text x={width / 2} y={y0 + pairs.length * dy + 140} textAnchor="middle" {...mono} fontSize={fs + 10} fill={LIME}>
          {`${formatNumber(wins, "int", lang)} ${labels.of} ${formatNumber(total, "int", lang)} · ${pct(share, lang)}`}
        </text>
      </g>
    </svg>
  );
};
