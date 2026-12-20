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

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
const int = (v: number, lang: string) => formatNumber(v, "int", lang);

type Contours = Record<string, number[][]>;
type MapProps = { contours: Contours; adsRange: number[]; promoRange: number[] };

/** Map geometry: minutes across, promo (£K) up; one minute and £10K share the same length. */
const G = { L: 180, B: 590, u: 50 };
const X = (a: number, r: number[]) => G.L + (a - r[0]) * G.u;
const Y = (p: number, r: number[]) => G.B - ((p - r[0]) / 10) * G.u;

const MapBase: React.FC<MapProps & { lang: string; axisX: string; axisY: string; t?: number }> = ({ contours, adsRange, promoRange, lang, axisX, axisY, t = 1 }) => {
  const levels = Object.keys(contours).sort((a, b) => +a - +b);
  const R = X(adsRange[1], adsRange), T = Y(promoRange[1], promoRange);
  return (
    <g>
      <rect x={G.L} y={T} width={R - G.L} height={G.B - T} fill="none" stroke={FRAME} />
      {levels.map((lv, i) => (
        <g key={lv} opacity={clamp01(t * levels.length - i)}>
          {contours[lv].map((s, k) => (
            <line key={k} x1={X(s[0], adsRange)} y1={Y(s[1], promoRange)} x2={X(s[2], adsRange)} y2={Y(s[3], promoRange)}
              stroke={withAlpha(AQUA, 0.25 + (0.6 * i) / levels.length)} strokeWidth={2} />
          ))}
        </g>
      ))}
      {[4, 8, 12, 16].map((v) => (
        <text key={v} x={X(v, adsRange)} y={G.B + 30} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{v}</text>
      ))}
      {[0, 50, 100].map((v) => (
        <text key={v} x={G.L - 12} y={Y(v, promoRange) + 8} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{"£" + int(v, lang) + "K"}</text>
      ))}
      <text x={R} y={G.B + 62} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{axisX}</text>
      <text x={G.L} y={T - 14} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{axisY}</text>
    </g>
  );
};

const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; c: string; w?: number }> = ({ x1, y1, x2, y2, c, w = 5 }) => {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const h = (a: number) => `${x2 - 20 * Math.cos(ang + a)},${y2 - 20 * Math.sin(ang + a)}`;
  if (Math.hypot(x2 - x1, y2 - y1) < 2) return null;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2 - 10 * Math.cos(ang)} y2={y2 - 10 * Math.sin(ang)} stroke={c} strokeWidth={w} />
      <polygon points={`${x2},${y2} ${h(0.42)} ${h(-0.42)}`} fill={c} />
    </g>
  );
};

/** S1: two dials and the revenue they bring in. */
export const TvDials: React.FC<{
  width: number;
  ads: number;
  promo: number;
  revenueNow: number;
  lang: string;
  labels: { title: string; ads: string; promo: string; revenue: string; minutes: string };
  dialsT?: number;
  revT?: number;
}> = ({ width, ads, promo, revenueNow, lang, labels, dialsT = 1, revT = 0 }) => {
  const dial = (cx: number, frac: number, c: string, label: string, value: string, i: number) => {
    const r = 120, cy = 270;
    const a0 = Math.PI * 0.75, a1 = Math.PI * 2.25;
    const arc = (from: number, to: number) => {
      const [x1, y1] = [cx + r * Math.cos(from), cy + r * Math.sin(from)];
      const [x2, y2] = [cx + r * Math.cos(to), cy + r * Math.sin(to)];
      return `M${x1} ${y1} A${r} ${r} 0 ${to - from > Math.PI ? 1 : 0} 1 ${x2} ${y2}`;
    };
    const an = a0 + (a1 - a0) * frac;
    return (
      <g opacity={clamp01(dialsT * 2 - i * 0.5)}>
        <path d={arc(a0, a1)} stroke={withAlpha(c, 0.25)} strokeWidth={16} fill="none" strokeLinecap="round" />
        <path d={arc(a0, an)} stroke={c} strokeWidth={16} fill="none" strokeLinecap="round" />
        <line x1={cx} y1={cy} x2={cx + (r - 30) * Math.cos(an)} y2={cy + (r - 30) * Math.sin(an)} stroke={c} strokeWidth={6} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={12} fill={c} />
        <text x={cx} y={cy + 100} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={42} fill={c}>{value}</text>
        <text x={cx} y={cy - r - 26} textAnchor="middle" {...plain} fill={c}>{label}</text>
      </g>
    );
  };
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {dial(width / 4 + 20, (ads - 4) / 12, PEACH, labels.ads, fill(labels.minutes, { n: int(ads, lang) }), 0)}
      {dial((3 * width) / 4 - 20, promo / 100, DUSK, labels.promo, "£" + int(promo, lang) + "K", 1)}
      <g opacity={clamp01(revT * 2)}>
        <rect x={width / 2 - 260} y={500} width={520} height={110} rx={12} fill={withAlpha(LIME, 0.12)} stroke={LIME} strokeWidth={2} />
        <text x={width / 2} y={542} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.revenue}</text>
        <text x={width / 2} y={592} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={40} fill={LIME}>{"£" + int(revenueNow, lang) + "K"}</text>
      </g>
    </svg>
  );
};

/** S2: revenue as a landscape: contour lines on the map of the two dials. */
export const ContourMap: React.FC<MapProps & {
  width: number;
  ads: number;
  promo: number;
  bestAdsExact: number;
  bestPromoExact: number;
  lang: string;
  labels: { title: string; axisX: string; axisY: string; now: string; top: string };
  mapT?: number;
  topT?: number;
}> = ({ width, contours, adsRange, promoRange, ads, promo, bestAdsExact, bestPromoExact, lang, labels, mapT = 1, topT = 0 }) => (
  <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
    <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
    <MapBase contours={contours} adsRange={adsRange} promoRange={promoRange} lang={lang} axisX={labels.axisX} axisY={labels.axisY} t={mapT} />
    <g opacity={clamp01(mapT * 2)}>
      <circle cx={X(ads, adsRange)} cy={Y(promo, promoRange)} r={11} fill={PEACH} />
      <text x={X(ads, adsRange) - 18} y={Y(promo, promoRange) + 8} textAnchor="end" {...plain} fontSize={fs - 2} fill={PEACH}>{labels.now}</text>
    </g>
    <g opacity={clamp01(topT * 2)}>
      <path d={`M${X(bestAdsExact, adsRange)} ${Y(bestPromoExact, promoRange) - 16} l14 24 h-28 Z`} fill={LIME} />
      <text x={X(bestAdsExact, adsRange) + 24} y={Y(bestPromoExact, promoRange) - 16} {...plain} fontSize={fs - 2} fill={LIME}>{labels.top}</text>
    </g>
  </svg>
);

/** S3: nudge one dial at a time: the two slopes. */
export const SlopeNudge: React.FC<MapProps & {
  width: number;
  ads: number;
  promo: number;
  dAds: number;
  dPromo: number;
  lang: string;
  labels: { title: string; axisX: string; axisY: string; nudgeA: string; nudgeP: string };
  aT?: number;
  pT?: number;
}> = ({ width, contours, adsRange, promoRange, ads, promo, dAds, dPromo, lang, labels, aT = 0, pT = 0 }) => {
  const x0 = X(ads, adsRange), y0 = Y(promo, promoRange);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <MapBase contours={contours} adsRange={adsRange} promoRange={promoRange} lang={lang} axisX={labels.axisX} axisY={labels.axisY} />
      <g opacity={clamp01(aT * 2)}>
        <Arrow x1={x0} y1={y0} x2={x0 + G.u * 2 * clamp01(aT * 1.5)} y2={y0} c={PEACH} />
        <text x={x0 + 20} y={y0 + 44} {...mono} fontSize={fs - 2} fill={PEACH}>{fill(labels.nudgeA, { v: int(dAds, lang) })}</text>
      </g>
      <g opacity={clamp01(pT * 2)}>
        <Arrow x1={x0} y1={y0} x2={x0} y2={y0 - G.u * 2 * clamp01(pT * 1.5)} c={DUSK} />
        <text x={x0 + 16} y={y0 - 96} {...mono} fontSize={fs - 2} fill={DUSK}>{fill(labels.nudgeP, { v: int(dPromo, lang) })}</text>
      </g>
      <circle cx={x0} cy={y0} r={11} fill={colours.text.primary} />
    </svg>
  );
};

/** S4: the two slopes combined: the gradient arrow, at right angles to the contour line. */
export const GradArrow: React.FC<MapProps & {
  width: number;
  ads: number;
  promo: number;
  dAdsExact: number;
  dPromoExact: number;
  lang: string;
  labels: { title: string; axisX: string; axisY: string; grad: string; right: string };
  sumT?: number;
  rightT?: number;
}> = ({ width, contours, adsRange, promoRange, ads, promo, dAdsExact, dPromoExact, lang, labels, sumT = 0, rightT = 0 }) => {
  const x0 = X(ads, adsRange), y0 = Y(promo, promoRange);
  const k = 2 * G.u / dAdsExact; // same scale as the nudges: 2 units for the advert slope
  const gx = dAdsExact * k, gy = dPromoExact * k;
  const ux = gx / Math.hypot(gx, gy), uy = gy / Math.hypot(gx, gy);
  const s = 18;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <MapBase contours={contours} adsRange={adsRange} promoRange={promoRange} lang={lang} axisX={labels.axisX} axisY={labels.axisY} />
      <g opacity={0.5}>
        <Arrow x1={x0} y1={y0} x2={x0 + gx} y2={y0} c={PEACH} w={3} />
        <Arrow x1={x0} y1={y0} x2={x0} y2={y0 - gy} c={DUSK} w={3} />
      </g>
      <g opacity={clamp01(sumT * 2)}>
        <line x1={x0 + gx} y1={y0} x2={x0 + gx} y2={y0 - gy} stroke={FRAME} strokeDasharray="6 6" />
        <line x1={x0} y1={y0 - gy} x2={x0 + gx} y2={y0 - gy} stroke={FRAME} strokeDasharray="6 6" />
        <Arrow x1={x0} y1={y0} x2={x0 + gx * clamp01(sumT * 1.5)} y2={y0 - gy * clamp01(sumT * 1.5)} c={LIME} w={7} />
        <text x={x0 + gx + 16} y={y0 - gy - 10} {...mono} fill={LIME}>{labels.grad}</text>
      </g>
      <g opacity={clamp01(rightT * 2)}>
        <line x1={x0 - uy * 120} y1={y0 - ux * 120} x2={x0 + uy * 120} y2={y0 + ux * 120} stroke={CORAL} strokeWidth={3} />
        <path d={`M${x0 + uy * s} ${y0 + ux * s} L${x0 + uy * s + ux * s} ${y0 + ux * s - uy * s} L${x0 + ux * s} ${y0 - uy * s}`} fill="none" stroke={CORAL} strokeWidth={3} />
        <text x={x0 + uy * 120 + 10} y={y0 + ux * 120 + 30} {...plain} fontSize={fs - 2} fill={CORAL}>{labels.right}</text>
      </g>
      <circle cx={x0} cy={y0} r={11} fill={colours.text.primary} />
    </svg>
  );
};

/** S5: small steps along the gradient, up to the hilltop. */
export const ClimbPath: React.FC<MapProps & {
  width: number;
  path: number[][];
  bestAds: number;
  bestPromo: number;
  lang: string;
  labels: { title: string; axisX: string; axisY: string; top: string };
  climbT?: number;
  topT?: number;
}> = ({ width, contours, adsRange, promoRange, path, bestAds, bestPromo, lang, labels, climbT = 0, topT = 0 }) => {
  const n = Math.max(1, Math.round(clamp01(climbT) * (path.length - 1)));
  const pts = path.slice(0, n + 1).map(([a, p]) => `${X(a, adsRange)},${Y(p, promoRange)}`).join(" ");
  const last = path[n];
  const end = path[path.length - 1];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <MapBase contours={contours} adsRange={adsRange} promoRange={promoRange} lang={lang} axisX={labels.axisX} axisY={labels.axisY} />
      <polyline points={pts} fill="none" stroke={LIME} strokeWidth={4} />
      {path.slice(0, n + 1).map(([a, p], i) => (
        <circle key={i} cx={X(a, adsRange)} cy={Y(p, promoRange)} r={5} fill={LIME} />
      ))}
      <circle cx={X(last[0], adsRange)} cy={Y(last[1], promoRange)} r={11} fill={colours.text.primary} />
      <g opacity={clamp01(topT * 2)}>
        <path d={`M${X(end[0], adsRange)} ${Y(end[1], promoRange) - 18} l14 24 h-28 Z`} fill={LIME} />
        <text x={X(end[0], adsRange) + 24} y={Y(end[1], promoRange) - 30} {...mono} fontSize={fs - 2} fill={LIME}>
          {fill(labels.top, { a: int(bestAds, lang), p: int(bestPromo, lang) })}
        </text>
      </g>
    </svg>
  );
};

/** S6: the same idea upside down: step downhill on the model's error. */
export const ErrorValley: React.FC<{
  width: number;
  lang: string;
  labels: { title: string; error: string; weight: string; step: string };
  curveT?: number;
  ballT?: number;
}> = ({ width, labels, curveT = 1, ballT = 0 }) => {
  const L = 100, R = width - 100, B = 560, H = 380;
  const f = (x: number) => 0.15 + 0.85 * x * x; // x in [-1, 1]
  const sx = (x: number) => (L + R) / 2 + x * (R - L) / 2;
  const sy = (y: number) => B - y * H;
  const pts: string[] = [];
  for (let x = -1; x <= 1.0001; x += 0.02) pts.push(`${sx(x)},${sy(f(x))}`);
  const xs = [-0.85, -0.6, -0.42, -0.29, -0.2];
  const k = Math.min(xs.length - 1, Math.floor(clamp01(ballT) * xs.length));
  const bx = xs[k];
  const slope = 1.7 * bx;
  const ax = sx(bx), ay = sy(f(bx));
  const dx = 90, dy = -slope * (H / ((R - L) / 2)) * dx;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <polyline points={pts.join(" ")} fill="none" stroke={CORAL} strokeWidth={4} opacity={clamp01(curveT * 2)} />
      <line x1={L} x2={R} y1={B + 20} y2={B + 20} stroke={FRAME} />
      <text x={R} y={B + 56} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.weight}</text>
      <text x={L} y={150} {...plain} fontSize={fs - 2} fill={CORAL}>{labels.error}</text>
      <g opacity={clamp01(ballT * 3)}>
        {xs.slice(0, k).map((x, i) => (
          <circle key={i} cx={sx(x)} cy={sy(f(x)) - 14} r={6} fill={withAlpha(LIME, 0.5)} />
        ))}
        <Arrow x1={ax} y1={ay - 14} x2={ax + dx} y2={ay - 14 + dy} c={LIME} />
        <circle cx={ax} cy={ay - 14} r={14} fill={LIME} />
        <text x={ax + dx + 16} y={ay - 14 + dy + 8} {...plain} fontSize={fs - 2} fill={LIME}>{labels.step}</text>
      </g>
    </svg>
  );
};

/** S7: two traps: a climb that stops on the smaller hill; the arrow changing with the units. */
export const GradTraps: React.FC<MapProps & {
  width: number;
  otherPath: number[][];
  ads: number;
  promo: number;
  angleMap: number;
  anglePounds: number;
  lang: string;
  labels: { title: string; axisX: string; axisY: string; stuck: string; tenK: string; pounds: string };
  hillT?: number;
  unitsT?: number;
}> = ({ width, contours, adsRange, promoRange, otherPath, ads, promo, angleMap, anglePounds, lang, labels, hillT = 0, unitsT = 0 }) => {
  const n = Math.max(1, Math.round(clamp01(hillT * 1.3) * (otherPath.length - 1)));
  const pts = otherPath.slice(0, n + 1).map(([a, p]) => `${X(a, adsRange)},${Y(p, promoRange)}`).join(" ");
  const end = otherPath[otherPath.length - 1];
  const x0 = X(ads, adsRange), y0 = Y(promo, promoRange), len = 150;
  const tip = (deg: number) => [x0 + len * Math.cos((deg * Math.PI) / 180), y0 - len * Math.sin((deg * Math.PI) / 180)] as const;
  const [k1, k2] = tip(angleMap), [q1, q2] = tip(anglePounds);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <MapBase contours={contours} adsRange={adsRange} promoRange={promoRange} lang={lang} axisX={labels.axisX} axisY={labels.axisY} />
      <g opacity={clamp01(hillT * 3)}>
        <polyline points={pts} fill="none" stroke={CORAL} strokeWidth={4} />
        <circle cx={X(otherPath[0][0], adsRange)} cy={Y(otherPath[0][1], promoRange)} r={8} fill={CORAL} />
        <g opacity={clamp01(hillT * 2 - 1)}>
          <circle cx={X(end[0], adsRange)} cy={Y(end[1], promoRange)} r={11} fill={CORAL} />
          <text x={X(end[0], adsRange) + 20} y={Y(end[1], promoRange) + 8} {...mono} fontSize={fs - 2} fill={CORAL}>{labels.stuck}</text>
        </g>
      </g>
      <g opacity={clamp01(unitsT * 2)}>
        <Arrow x1={x0} y1={y0} x2={k1} y2={k2} c={LIME} w={6} />
        <text x={k1 + 12} y={k2 - 8} {...plain} fontSize={fs - 2} fill={LIME}>{labels.tenK}</text>
        <g opacity={clamp01(unitsT * 2 - 1)}>
          <Arrow x1={x0} y1={y0} x2={q1} y2={q2} c={DUSK} w={6} />
          <text x={q1 + 12} y={q2 + 8} {...plain} fontSize={fs - 2} fill={DUSK}>{labels.pounds}</text>
        </g>
        <circle cx={x0} cy={y0} r={11} fill={colours.text.primary} />
      </g>
    </svg>
  );
};
