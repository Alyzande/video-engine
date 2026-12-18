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
const LINE_W = "rgba(230,246,245,0.85)";

const path = (vals: readonly number[], sx: (i: number) => number, sy: (v: number) => number, k = vals.length) =>
  vals.slice(0, Math.max(0, k)).map((v, i) => `${i ? "L" : "M"}${sx(i).toFixed(1)},${sy(v).toFixed(1)}`).join("");

const fmt1 = (v: number, lang: string) => formatNumber(v, "fixed1", lang);
const fmt2 = (v: number, lang: string) => formatNumber(v, "fixed2", lang);

/**
 * The app's estimate on a card, then the model's average error week by week since launch.
 * `reveal` draws the weeks; `retrainT` adds the weeks after the monitored period: the old model
 * (dashed) and the retrained one.
 */
export const ErrorTrend: React.FC<{
  width: number;
  mae: readonly number[];
  maeOld: readonly number[];
  maeNew: readonly number[];
  eta: number;
  maeLaunch: number;
  maeNow: number;
  maeRetrained: number;
  labels: { eta: string; min: string; y: string; week: string; launch: string; now: string; old: string; retrained: string; retrain: string };
  reveal?: number;
  marksT?: number;
  retrainT?: number;
  lang?: string;
}> = ({ width, mae, maeOld, maeNew, eta, maeLaunch, maeNow, maeRetrained, labels, reveal = 1, marksT = 0, retrainT = 0, lang = "en" }) => {
  const M = mae.length, W = M + maeOld.length;
  const px0 = 100, px1 = width - 40, py0 = 250, py1 = 600;
  const sx = (w: number) => px0 + ((w - 1) / (W - 1)) * (px1 - px0);
  const sy = (v: number) => py1 - (v / 10) * (py1 - py0);
  const rv = clamp01(reveal), mt = clamp01(marksT), rt = clamp01(retrainT);
  const k = Math.round(rv * M);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {/* the estimate */}
      <rect x={width / 2 - 230} y={30} width={460} height={130} rx={28} fill="rgba(230,246,245,0.06)" stroke={FRAME} strokeWidth={2} />
      <text x={width / 2} y={82} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.eta}</text>
      <text x={width / 2} y={136} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={48} fill={AQUA}>
        {eta} {labels.min}
      </text>
      <text x={px0} y={py0 - 36} {...mono} fill={colours.text.primary}>{labels.y}</text>
      {[0, 2, 4, 6, 8, 10].map((v) => (
        <g key={v}>
          <line x1={px0} x2={px1} y1={sy(v)} y2={sy(v)} stroke={GRID} strokeWidth={1.5} />
          <text x={px0 - 14} y={sy(v) + 9} textAnchor="end" {...plain} fill={colours.text.muted}>{v}</text>
        </g>
      ))}
      <text x={px0} y={py1 + 42} {...plain} fill={colours.text.muted}>{labels.week} 1</text>
      <text x={sx(M)} y={py1 + 42} textAnchor="middle" {...plain} fill={colours.text.muted}>{M}</text>
      <path d={path(mae, (i) => sx(i + 1), sy, k)} fill="none" stroke={CORAL} strokeWidth={4} strokeLinejoin="round" />
      {k > 0 && <circle cx={sx(k)} cy={sy(mae[k - 1])} r={7} fill={CORAL} />}
      <g opacity={mt}>
        <text x={sx(1) + 4} y={sy(maeLaunch) - 26} {...mono} fill={colours.text.primary}>{labels.launch} {fmt1(maeLaunch, lang)}</text>
        <text x={sx(M - 1.5)} y={sy(maeNow) - 26} textAnchor="end" {...mono} fill={CORAL}>{labels.now} {fmt1(maeNow, lang)}</text>
      </g>
      <g opacity={rt}>
        <line x1={sx(M + 0.5)} x2={sx(M + 0.5)} y1={py0 - 10} y2={py1} stroke={LIME} strokeWidth={2.5} strokeDasharray="8 8" />
        <text x={sx(M + 0.5) - 10} y={py0 + 4} textAnchor="end" {...mono} fill={LIME}>{labels.retrain}</text>
        <path d={path([mae[M - 1], ...maeOld], (i) => sx(M + i), sy)} fill="none" stroke={CORAL} strokeWidth={3} strokeDasharray="10 8" opacity={0.7} />
        <path d={path([mae[M - 1], ...maeNew], (i) => sx(M + i), sy)} fill="none" stroke={AQUA} strokeWidth={4} />
        <text x={px1} y={sy(maeOld[maeOld.length - 1]) - 18} textAnchor="end" {...plain} fill={CORAL}>{labels.old}</text>
        <text x={px1} y={sy(maeRetrained) + 40} textAnchor="end" {...mono} fill={AQUA}>{labels.retrained} {fmt1(maeRetrained, lang)}</text>
      </g>
    </svg>
  );
};

/** Distance per order: training (aqua) against this month (coral), in 1 km bins. */
export const DistanceHist: React.FC<{
  width: number;
  train: readonly number[];
  now: readonly number[];
  maxTrainKm: number;
  labels: { title: string; train: string; now: string; km: string; longest: string; suburb: string };
  reveal?: number;
  nowT?: number;
}> = ({ width, train, now, maxTrainKm, labels, reveal = 1, nowT = 0 }) => {
  const px0 = 60, px1 = width - 40, py0 = 130, py1 = 520;
  const n = train.length;
  const bw = (px1 - px0) / n;
  const sy = (v: number) => (v / 0.4) * (py1 - py0);
  const rv = clamp01(reveal), nt = clamp01(nowT);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={px0} y={50} {...mono} fill={colours.text.primary}>{labels.title}</text>
      <g transform={`translate(${px0}, 82)`}>
        <rect x={0} y={-18} width={22} height={22} rx={4} fill={withAlpha(AQUA, 0.75)} />
        <text x={34} y={2} {...plain} fill={AQUA}>{labels.train}</text>
        <g opacity={nt}>
          <rect x={380} y={-18} width={22} height={22} rx={4} fill={withAlpha(CORAL, 0.75)} />
          <text x={414} y={2} {...plain} fill={CORAL}>{labels.now}</text>
        </g>
      </g>
      <line x1={px0} x2={px1} y1={py1} y2={py1} stroke={FRAME} strokeWidth={2} />
      {train.map((v, i) => (
        <rect key={`t${i}`} x={px0 + i * bw + 4} y={py1 - sy(v) * rv} width={bw / 2 - 4} height={sy(v) * rv} fill={withAlpha(AQUA, 0.75)} />
      ))}
      {now.map((v, i) => (
        <rect key={`n${i}`} x={px0 + i * bw + bw / 2} y={py1 - sy(v) * nt} width={bw / 2 - 4} height={sy(v) * nt} fill={withAlpha(CORAL, 0.75)} />
      ))}
      {[0, 2, 4, 6, 8, 10, 12, 14].map((k) => (
        <text key={k} x={px0 + k * bw} y={py1 + 36} textAnchor="middle" {...plain} fill={colours.text.muted}>{k}</text>
      ))}
      <text x={px1} y={py1 + 76} textAnchor="end" {...plain} fill={colours.text.muted}>{labels.km}</text>
      <g opacity={nt}>
        <line x1={px0 + maxTrainKm * bw} x2={px0 + maxTrainKm * bw} y1={py0 + 60} y2={py1} stroke={LINE_W} strokeWidth={2.5} strokeDasharray="8 8" />
        <text x={px0 + maxTrainKm * bw + 14} y={py0 + 84} {...plain} fill={colours.text.primary}>{labels.longest}</text>
        <text x={px0 + 10.5 * bw} y={py1 - sy(0.06) - 26} textAnchor="middle" {...mono} fill={CORAL}>{labels.suburb}</text>
      </g>
    </svg>
  );
};
/** A drift score (PSI) per input, with the usual 0.1 and 0.25 lines. */
export const PsiBars: React.FC<{
  width: number;
  drift: readonly { feature: string; psi: number }[];
  labels: { title: string; names: Record<string, string>; stable: string; look: string; shifted: string };
  reveal?: number;
  lang?: string;
}> = ({ width, drift, labels, reveal = 1, lang = "en" }) => {
  const x0 = 260, x1 = width - 120, top = 150, row = 100;
  const max = 0.8;
  const sx = (v: number) => x0 + (Math.min(v, max) / max) * (x1 - x0);
  const rv = clamp01(reveal);
  const bottom = top + drift.length * row;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={40} y={50} {...mono} fill={colours.text.primary}>{labels.title}</text>
      <rect x={sx(0.25)} y={top - 30} width={x1 - sx(0.25)} height={bottom - top + 10} fill={withAlpha(CORAL, 0.1)} />
      {[0.1, 0.25].map((v) => (
        <line key={v} x1={sx(v)} x2={sx(v)} y1={top - 30} y2={bottom - 20} stroke={FRAME} strokeWidth={2} strokeDasharray="6 8" />
      ))}
      <text x={sx(0.05)} y={bottom + 24} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.stable}</text>
      <text x={sx(0.175)} y={bottom + 24} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.look}</text>
      <text x={sx(0.5)} y={bottom + 24} textAnchor="middle" {...plain} fontSize={fs - 4} fill={CORAL}>{labels.shifted}</text>
      {[0.1, 0.25].map((v) => (
        <text key={v} x={sx(v)} y={bottom + 60} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{fmt2(v, lang)}</text>
      ))}
      {drift.map((d, i) => {
        const y = top + i * row;
        const t = clamp01(rv * drift.length - i);
        const hot = d.psi > 0.25;
        return (
          <g key={d.feature} opacity={t}>
            <text x={x0 - 20} y={y + 14} textAnchor="end" {...mono} fill={hot ? CORAL : colours.text.primary}>{labels.names[d.feature]}</text>
            <rect x={x0} y={y - 12} width={Math.max(4, (sx(d.psi) - x0) * t)} height={36} rx={6} fill={hot ? CORAL : withAlpha(AQUA, 0.8)} />
            <text x={sx(d.psi) + 14} y={y + 14} {...mono} fill={hot ? CORAL : colours.text.muted}>{fmt2(d.psi, lang)}</text>
          </g>
        );
      })}
    </svg>
  );
};

/** Centre trips only: minutes against distance before (aqua) and after (coral) the traffic scheme. */
export const ConceptView: React.FC<{
  width: number;
  concept: {
    before: { d: readonly number[]; y: readonly number[]; fit: readonly number[] };
    after: { d: readonly number[]; y: readonly number[]; fit: readonly number[] };
    distPsi: number;
  };
  labels: { title: string; x: string; before: string; after: string; same: string };
  reveal?: number;
  afterT?: number;
  lang?: string;
}> = ({ width, concept, labels, reveal = 1, afterT = 0, lang = "en" }) => {
  const px0 = 100, px1 = width - 40, py0 = 130, py1 = 540;
  const sx = (d: number) => px0 + (d / 4) * (px1 - px0);
  const sy = (v: number) => py1 - ((v - 10) / 40) * (py1 - py0);
  const rv = clamp01(reveal), at = clamp01(afterT);
  const fitLine = (f: readonly number[]) => `M${sx(0.3)},${sy(f[0] * 0.3 + f[1])}L${sx(4)},${sy(f[0] * 4 + f[1])}`;
  const dots = (s: { d: readonly number[]; y: readonly number[] }, col: string, t: number) =>
    s.d.map((d, i) => <circle key={i} cx={sx(d)} cy={sy(Math.min(50, Math.max(10, s.y[i])))} r={6} fill={withAlpha(col, 0.55)} opacity={t} />);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={px0} y={50} {...mono} fill={colours.text.primary}>{labels.title}</text>
      {[10, 20, 30, 40, 50].map((v) => (
        <g key={v}>
          <line x1={px0} x2={px1} y1={sy(v)} y2={sy(v)} stroke={GRID} strokeWidth={1.5} />
          <text x={px0 - 14} y={sy(v) + 9} textAnchor="end" {...plain} fill={colours.text.muted}>{v}</text>
        </g>
      ))}
      {[0, 1, 2, 3, 4].map((k) => (
        <text key={k} x={sx(k)} y={py1 + 36} textAnchor="middle" {...plain} fill={colours.text.muted}>{k}</text>
      ))}
      <text x={px1} y={py1 + 76} textAnchor="end" {...plain} fill={colours.text.muted}>{labels.x}</text>
      {dots(concept.before, AQUA, rv * (1 - 0.6 * at))}
      <path d={fitLine(concept.before.fit)} stroke={AQUA} strokeWidth={5} opacity={rv} />
      <text x={px0 + 20} y={96} {...mono} fill={AQUA} opacity={rv}>{labels.before}</text>
      {dots(concept.after, CORAL, at)}
      <path d={fitLine(concept.after.fit)} stroke={CORAL} strokeWidth={5} opacity={at} />
      <text x={px0 + 220} y={96} {...mono} fill={CORAL} opacity={at}>{labels.after}</text>
      <text x={px0} y={py1 + 130} {...plain} fill={colours.text.muted} opacity={at}>{labels.same} {fmt2(concept.distPsi, lang)}</text>
    </svg>
  );
};

/** Four monitoring panels: inputs (distance PSI), predictions, errors, late deliveries. `reveal` 0..4. */
export const MonitorBoard: React.FC<{
  width: number;
  psi: readonly number[];
  pred: readonly number[];
  mae: readonly number[];
  late: readonly number[];
  labels: { inputs: string; preds: string; errors: string; business: string; inputsSub: string; predsSub: string; errorsSub: string; businessSub: string };
  reveal?: number;
  lang?: string;
}> = ({ width, psi, pred, mae, late, labels, reveal = 4, lang = "en" }) => {
  const last4 = (v: readonly number[]) => v.slice(-4).reduce((a, b) => a + b, 0) / Math.min(4, v.length);
  const pw = (width - 60) / 2, ph = 300, gx = 20, gy = 30, top = 20;
  const panels: { title: string; sub: string; vals: readonly number[]; lo: number; hi: number; col: string; value: string }[] = [
    { title: labels.inputs, sub: labels.inputsSub, vals: psi, lo: 0, hi: 0.9, col: CORAL, value: fmt2(last4(psi), lang) },
    { title: labels.preds, sub: labels.predsSub, vals: pred, lo: 18, hi: 34, col: PEACH, value: fmt1(last4(pred), lang) },
    { title: labels.errors, sub: labels.errorsSub, vals: mae, lo: 0, hi: 9, col: DUSK, value: fmt1(last4(mae), lang) },
    { title: labels.business, sub: labels.businessSub, vals: late.map((v) => v * 100), lo: 0, hi: 30, col: LIME, value: `${Math.round(last4(late) * 100)}%` },
  ];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {panels.map((p, k) => {
        const x = gx + (k % 2) * (pw + gx), y = top + Math.floor(k / 2) * (ph + gy);
        const t = clamp01(reveal - k);
        const cx0 = x + 24, cx1 = x + pw - 24, cy0 = y + 120, cy1 = y + ph - 30;
        const sx = (i: number) => cx0 + (i / (p.vals.length - 1)) * (cx1 - cx0);
        const sy = (v: number) => cy1 - ((v - p.lo) / (p.hi - p.lo)) * (cy1 - cy0);
        return (
          <g key={k} opacity={t} transform={`translate(0, ${(1 - t) * 14})`}>
            <rect x={x} y={y} width={pw} height={ph} rx={18} fill="rgba(230,246,245,0.05)" stroke={FRAME} strokeWidth={1.5} />
            <text x={x + 24} y={y + 46} {...mono} fill={p.col}>{p.title}</text>
            <text x={x + 24} y={y + 82} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{p.sub}</text>
            <text x={x + pw - 24} y={y + 46} textAnchor="end" {...mono} fill={colours.text.primary}>{p.value}</text>
            <line x1={cx0} x2={cx1} y1={cy1} y2={cy1} stroke={GRID} strokeWidth={1.5} />
            <path d={path(p.vals, sx, sy, Math.round(t * p.vals.length))} fill="none" stroke={p.col} strokeWidth={3.5} strokeLinejoin="round" />
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Two warnings. Top: a drift alert on promo codes during a campaign, though the model barely uses them.
 * Bottom: when outcomes arrive late, the error line stops short while input drift is already visible.
 */
export const WatchOut: React.FC<{
  width: number;
  promoPsi: readonly number[];
  promoUse: number;
  distPsi: readonly number[];
  mae: readonly number[];
  lagWeeks: number;
  labels: { promoTitle: string; alert: string; use: string; min: string; lateTitle: string; drift: string; error: string; waiting: string };
  aT?: number;
  bT?: number;
  lang?: string;
}> = ({ width, promoPsi, promoUse, distPsi, mae, lagWeeks, labels, aT = 0, bT = 0, lang = "en" }) => {
  const x0 = 60, x1 = width - 40;
  const n = promoPsi.length;
  const sx = (i: number) => x0 + (i / (n - 1)) * (x1 - x0);
  const at = clamp01(aT), bt = clamp01(bT);
  // top panel
  const ay0 = 90, ay1 = 250;
  const syA = (v: number) => ay1 - (Math.min(v, 1.3) / 1.3) * (ay1 - ay0);
  const peak = promoPsi.indexOf(Math.max(...promoPsi));
  // bottom panel
  const by0 = 430, by1 = 620;
  const syD = (v: number) => by1 - (v / 0.9) * (by1 - by0);
  const syE = (v: number) => by1 - (v / 9) * (by1 - by0);
  const known = n - lagWeeks;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <g opacity={at}>
        <text x={x0} y={40} {...mono} fill={colours.text.primary}>{labels.promoTitle}</text>
        <line x1={x0} x2={x1} y1={ay1} y2={ay1} stroke={GRID} strokeWidth={1.5} />
        <line x1={x0} x2={x1} y1={syA(0.25)} y2={syA(0.25)} stroke={FRAME} strokeWidth={1.5} strokeDasharray="6 8" />
        <path d={path(promoPsi, sx, syA)} fill="none" stroke={PEACH} strokeWidth={3.5} strokeLinejoin="round" />
        <circle cx={sx(peak)} cy={syA(promoPsi[peak])} r={9} fill={PEACH} />
        <text x={sx(peak) - 18} y={syA(promoPsi[peak]) + 8} textAnchor="end" {...mono} fill={PEACH}>{labels.alert}</text>
        <text x={x0} y={ay1 + 46} {...plain} fill={colours.text.muted}>
          {labels.use} <tspan fill={colours.text.primary} fontWeight={700}>{fmt2(promoUse, lang)} {labels.min}</tspan>
        </text>
      </g>
      <g opacity={bt}>
        <text x={x0} y={by0 - 70} {...mono} fill={colours.text.primary}>{labels.lateTitle}</text>
        <line x1={x0} x2={x1} y1={by1} y2={by1} stroke={GRID} strokeWidth={1.5} />
        <rect x={sx(known - 0.5)} y={by0 - 20} width={x1 - sx(known - 0.5)} height={by1 - by0 + 20} fill="rgba(230,246,245,0.07)" />
        <text x={(sx(known - 0.5) + x1) / 2} y={by0 + 10} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.waiting}</text>
        <path d={path(distPsi, sx, syD)} fill="none" stroke={CORAL} strokeWidth={3.5} strokeLinejoin="round" />
        <path d={path(mae, sx, syE, known)} fill="none" stroke={DUSK} strokeWidth={3.5} strokeLinejoin="round" />
        <text x={x0} y={by1 + 44} {...mono} fill={CORAL}>{labels.drift}</text>
        <text x={x0 + 360} y={by1 + 44} {...mono} fill={DUSK}>{labels.error}</text>
      </g>
    </svg>
  );
};
