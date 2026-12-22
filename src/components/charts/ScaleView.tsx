import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01, lerp, makeScale } from "./scale";

type Vec = readonly number[];

/**
 * Two features in three views, blended smoothly:
 * - chart view: each axis stretched to fit (how charts usually look);
 * - true scale (`flatT`): one mile drawn as long as one year, so age collapses to a thin strip;
 * - standardised (`stdT`): z-scores on equal axes.
 * Marks a target point and two candidates, with links (`linkAT`, `linkBT`) and a ring around the
 * target through its nearest neighbour in the standardised view (`ringT`).
 */
export const ScaleView: React.FC<{
  width: number;
  height: number;
  points: readonly Vec[];
  z: readonly Vec[];
  domain: { x: readonly number[]; y: readonly number[] };
  zDomain: { x: readonly number[]; y: readonly number[] };
  target: number;
  candA: number;
  candB: number;
  reveal?: number;
  markT?: number;
  flatT?: number;
  stdT?: number;
  linkAT?: number;
  linkBT?: number;
  ringT?: number;
  nearestT?: number;
  labels: { x: string; y: string; zx: string; zy: string; a: string; b: string; nearest: string; trueScale: string; thousand?: string; yShort?: string };
  /** Mileage ticks (miles in English, km in other languages); the domain's top should be the last tick. */
  ticks?: number[];
  lang?: string;
}> = ({ width, height, points, z, domain, zDomain, target, candA, candB, reveal = 1, markT = 0, flatT = 0, stdT = 0, linkAT = 0, linkBT = 0, ringT = 0, nearestT = 0, labels, ticks = [0, 25000, 50000, 75000, 100000], lang = "en" }) => {
  const pad = { top: 112, right: 48, bottom: 100, left: 104 };
  const s0 = makeScale(width, height, pad, domain);
  const sz = makeScale(width, height, pad, zDomain, true);
  const { rect } = s0;
  const ft = clamp01(flatT), st = clamp01(stdT);
  const yMid = rect.y + rect.h / 2;
  const ageMean = points.reduce((a, p) => a + p[1], 0) / points.length;
  const pos = (i: number): [number, number] => {
    const p = points[i];
    const bx = s0.x(p[0]);
    const by = lerp(s0.y(p[1]), yMid - (p[1] - ageMean) * s0.kx, ft);
    return [lerp(bx, sz.x(z[i][0]), st), lerp(by, sz.y(z[i][1]), st)];
  };
  const fs = type.minimum;
  const base = series[2].colour, tC = colours.text.primary, aC = series[3].colour, bC = series[4].colour;
  const P = points.map((_, i) => pos(i));
  const [tx, ty] = P[target];
  const nearestStd = (() => {
    let best = -1, bd = Infinity;
    z.forEach((q, i) => {
      if (i === target) return;
      const d = Math.hypot(q[0] - z[target][0], q[1] - z[target][1]);
      if (d < bd) { bd = d; best = i; }
    });
    return { i: best, d: bd };
  })();
  const ringR = nearestStd.d * sz.kx;
  const chartAxes = (1 - st) * (1 - ft);
  const flatAxes = (1 - st) * ft;
  const fmtK = (v: number) => (v === 0 ? "0" : `${formatNumber(v / 1000, "int", lang)}${labels.thousand ?? "k"}`);
  const link = (i: number, t: number, c: string) => {
    if (t <= 0) return null;
    const [x, y] = P[i];
    return <line x1={tx} y1={ty} x2={lerp(tx, x, clamp01(t))} y2={lerp(ty, y, clamp01(t))} stroke={c} strokeWidth={4} strokeDasharray="10 8" strokeLinecap="round" />;
  };
  const nearI = st > 0.5 ? candB : candA;
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      {/* Axes frame */}
      <g opacity={clamp01(reveal * 3)} stroke={colours.text.muted} strokeWidth={2}>
        <line x1={rect.x} x2={rect.x + rect.w} y1={rect.y + rect.h} y2={rect.y + rect.h} />
        <line x1={rect.x} x2={rect.x} y1={rect.y} y2={rect.y + rect.h} />
      </g>
      <g fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted} opacity={clamp01(reveal * 3)}>
        {chartAxes + flatAxes > 0 && (
          <g opacity={chartAxes + flatAxes}>
            {ticks.map((v) => (
              <text key={v} x={s0.x(v)} y={rect.y + rect.h + 34} textAnchor="middle">{fmtK(v)}</text>
            ))}
            <text x={rect.x + rect.w / 2} y={rect.y + rect.h + 76} textAnchor="middle" fill={colours.text.warm}>{labels.x}</text>
          </g>
        )}
        {chartAxes > 0 && (
          <g opacity={chartAxes}>
            {[0, 5, 10].map((v) => (
              <text key={v} x={rect.x - 12} y={s0.y(v) + 9} textAnchor="end">{v}</text>
            ))}
            <text x={rect.x - 88} y={rect.y - 26} fill={colours.text.warm}>{labels.y}</text>
          </g>
        )}
        {flatAxes > 0 && (
          <g opacity={flatAxes}>
            <text x={rect.x + rect.w / 2} y={yMid - 60} textAnchor="middle" fontWeight={700} fill={colours.text.warm}>{labels.trueScale}</text>
            <text x={rect.x - 12} y={yMid + 9} textAnchor="end">{labels.yShort ?? labels.y.split(" ")[0]}</text>
          </g>
        )}
        {st > 0 && (
          <g opacity={st}>
            {[-2, -1, 0, 1, 2].map((v) => (
              <g key={v}>
                <text x={sz.x(v)} y={rect.y + rect.h + 34} textAnchor="middle">{formatNumber(v, "int", lang)}</text>
                <text x={rect.x - 12} y={sz.y(v) + 9} textAnchor="end">{formatNumber(v, "int", lang)}</text>
              </g>
            ))}
            <text x={rect.x + rect.w / 2} y={rect.y + rect.h + 76} textAnchor="middle" fill={colours.text.warm}>{labels.zx}</text>
            <text x={rect.x - 88} y={rect.y - 26} fill={colours.text.warm}>{labels.zy}</text>
          </g>
        )}
      </g>
      {ringT > 0 && <circle cx={tx} cy={ty} r={ringR * clamp01(ringT)} fill={withAlpha(bC, 0.06)} stroke={withAlpha(bC, 0.7)} strokeWidth={3} />}
      {link(candA, linkAT, aC)}
      {link(candB, linkBT, bC)}
      {P.map(([x, y], i) => {
        const t = clamp01(reveal * 1.5 - (i / P.length) * 0.5);
        if (t <= 0 || i === target || i === candA || i === candB) return t > 0 ? null : null;
        return <circle key={i} cx={x} cy={y} r={10 * t} fill={base} opacity={0.6 * (1 - 0.4 * clamp01(markT))} />;
      })}
      {[candA, candB, target].map((i) => {
        const [x, y] = P[i];
        const c = i === target ? tC : i === candA ? aC : bC;
        const m = clamp01(markT);
        const lab = i === candA ? labels.a : i === candB ? labels.b : "";
        return (
          <g key={`m${i}`} opacity={clamp01(reveal * 2)}>
            <circle cx={x} cy={y} r={lerp(10, 14, m)} fill={m > 0 ? c : base} opacity={m > 0 ? 1 : 0.6} />
            {i === target && m > 0 && <circle cx={x} cy={y} r={24} fill="none" stroke={tC} strokeWidth={3} opacity={m} />}
            {lab && m > 0 && (
              <text x={x + (i === candA ? -22 : 22)} y={y - 22} textAnchor={i === candA ? "end" : "start"} fontFamily={fonts.mono} fontWeight={700} fontSize={fs + 2} fill={c} opacity={m}>
                {lab}
              </text>
            )}
          </g>
        );
      })}
      {nearestT > 0 && (() => {
        const [x, y] = P[nearI];
        const c = nearI === candA ? aC : bC;
        return (
          <g opacity={clamp01(nearestT)}>
            <circle cx={x} cy={y} r={26} fill="none" stroke={c} strokeWidth={4} />
            <text x={x} y={y + 64} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={c}>{labels.nearest}</text>
          </g>
        );
      })()}
    </svg>
  );
};
