import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01, makeScale } from "./scale";

const sig = (z: number) => 1 / (1 + Math.exp(-z));

/**
 * The model's two stages. Top: the straight line z = w·x + b. Bottom: the sigmoid p = σ(z).
 * A marker at input `x` travels through both: (x, z) on the line, then (z, σ(z)) on the curve.
 */
export const LogitPanels: React.FC<{
  width: number;
  height: number;
  fit: { w: number; b: number };
  xDomain: readonly number[];
  x?: number;
  markerT?: number;
  topT?: number;
  bottomT?: number;
  labels: { x: string; z: string; p: string };
  xUnit?: string;
  lang?: string;
}> = ({ width, height, fit, xDomain, x = 8, markerT = 0, topT = 1, bottomT = 1, labels, xUnit = "", lang = "en" }) => {
  const z0 = fit.b + fit.w * xDomain[0], z1 = fit.b + fit.w * xDomain[1];
  const zDom = [Math.min(z0, z1) - 0.5, Math.max(z0, z1) + 0.5];
  const half = (height - 20) / 2;
  const top = makeScale(width, half, { top: 70, right: 40, bottom: 56, left: 100 }, { x: xDomain, y: zDom });
  const bot = makeScale(width, half, { top: 64, right: 40, bottom: 66, left: 100 }, { x: zDom, y: [0, 1] });
  const off = half + 20;
  const fs = type.minimum;
  const lineC = series[3].colour, curveC = series[4].colour, mk = colours.text.primary;
  const z = fit.b + fit.w * x;
  const p = sig(z);
  const m = clamp01(markerT);
  const curve = Array.from({ length: 121 }, (_, i) => {
    const zz = zDom[0] + ((zDom[1] - zDom[0]) * i) / 120;
    return `${bot.x(zz)},${off + bot.y(sig(zz))}`;
  }).join(" ");
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      <g opacity={clamp01(topT)} fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>
        <rect x={top.rect.x} y={top.rect.y} width={top.rect.w} height={top.rect.h} fill="none" stroke={withAlpha(colours.text.muted, 0.25)} />
        <line x1={top.rect.x} x2={top.rect.x + top.rect.w} y1={top.y(0)} y2={top.y(0)} stroke={withAlpha(colours.text.muted, 0.5)} strokeDasharray="4 8" />
        <text x={top.rect.x - 12} y={top.y(0) + 9} textAnchor="end">0</text>
        <line x1={top.x(xDomain[0])} y1={top.y(z0)} x2={top.x(xDomain[1])} y2={top.y(z1)} stroke={lineC} strokeWidth={6} strokeLinecap="round" />
        <text x={top.rect.x + top.rect.w / 2} y={top.rect.y + top.rect.h + 40} textAnchor="middle" fill={colours.text.warm}>{labels.x}</text>
        <text x={top.rect.x - 84} y={top.rect.y - 20} fill={lineC} fontWeight={700}>{labels.z}</text>
      </g>
      <g opacity={clamp01(bottomT)} fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>
        <rect x={bot.rect.x} y={off + bot.rect.y} width={bot.rect.w} height={bot.rect.h} fill="none" stroke={withAlpha(colours.text.muted, 0.25)} />
        {[0, 0.5, 1].map((v) => (
          <text key={v} x={bot.rect.x - 12} y={off + bot.y(v) + 9} textAnchor="end">{formatNumber(v, "percent0", lang)}</text>
        ))}
        <polyline points={curve} fill="none" stroke={curveC} strokeWidth={6} strokeLinejoin="round" />
        <text x={bot.rect.x + bot.rect.w / 2} y={off + bot.rect.y + bot.rect.h + 44} textAnchor="middle" fill={lineC}>{labels.z}</text>
        <text x={bot.rect.x - 84} y={off + bot.rect.y - 28} fill={curveC} fontWeight={700}>{labels.p}</text>
      </g>
      {m > 0 && (
        <g opacity={m} fontFamily={fonts.mono} fontWeight={700} fontSize={fs}>
          <line x1={top.x(x)} x2={top.x(x)} y1={top.rect.y + top.rect.h} y2={top.y(z)} stroke={mk} strokeWidth={3} strokeDasharray="6 8" />
          <circle cx={top.x(x)} cy={top.y(z)} r={10} fill={mk} />
          <text x={top.x(x) + 16} y={top.y(z) - 14} fill={mk}>{formatNumber(x, "int", lang)}{xUnit} → z = {formatNumber(z, "fixed2", lang)}</text>
          <line x1={bot.x(z)} x2={bot.x(z)} y1={off + bot.rect.y + bot.rect.h} y2={off + bot.y(p)} stroke={mk} strokeWidth={3} strokeDasharray="6 8" />
          <circle cx={bot.x(z)} cy={off + bot.y(p)} r={10} fill={mk} />
          <text x={bot.x(z) + 16} y={off + bot.y(p) + 36} fill={mk}>p = {formatNumber(p, "percent0", lang)}</text>
        </g>
      )}
    </svg>
  );
};
