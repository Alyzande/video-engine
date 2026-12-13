import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01 } from "./scale";

/**
 * Variance explained per component (bars) and the running total (line), on one 0–100% axis.
 * `keepT` highlights the first `keep` components and marks the running total there.
 */
export const ScreeChart: React.FC<{
  width: number;
  height: number;
  share: readonly number[];
  cumulative: readonly number[];
  keep: number;
  reveal?: number;
  cumT?: number;
  keepT?: number;
  axes?: { x: string; y: string };
  keepLabel?: string;
  lang?: string;
}> = ({ width, height, share, cumulative, keep, reveal = 1, cumT = 0, keepT = 0, axes, keepLabel = "", lang = "en" }) => {
  const pad = { top: 110, right: 40, bottom: 92, left: 104 };
  const w = width - pad.left - pad.right;
  const h = height - pad.top - pad.bottom;
  const n = share.length;
  const bw = w / n;
  const X = (i: number) => pad.left + (i + 0.5) * bw; // centre of component i (0-based)
  const Y = (v: number) => pad.top + h * (1 - v);
  const fs = type.minimum;
  const bar = series[0].colour;
  const cum = series[3].colour;
  const kt = clamp01(keepT);
  const ct = clamp01(cumT);
  const shown = ct * (n - 1);
  const linePts = cumulative.slice(0, Math.floor(shown) + 1).map((c, i) => `${X(i)},${Y(c)}`);
  if (ct > 0 && Math.floor(shown) < n - 1) {
    const i = Math.floor(shown), f = shown - i;
    linePts.push(`${X(i + f)},${Y(cumulative[i] + (cumulative[i + 1] - cumulative[i]) * f)}`);
  }
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      <g fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>
        {[0, 0.25, 0.5, 0.75, 1].map((v) => (
          <g key={v}>
            <line x1={pad.left} x2={pad.left + w} y1={Y(v)} y2={Y(v)} stroke={withAlpha(colours.text.muted, v === 0 ? 0.8 : 0.18)} strokeWidth={v === 0 ? 2 : 1.5} />
            <text x={pad.left - 12} y={Y(v) + 9} textAnchor="end">{formatNumber(v, "percent0", lang)}</text>
          </g>
        ))}
        {[1, 5, 10, 15, 20].filter((k) => k <= n).map((k) => (
          <text key={k} x={X(k - 1)} y={pad.top + h + 36} textAnchor="middle">{k}</text>
        ))}
        {axes && (
          <>
            <text x={pad.left + w / 2} y={pad.top + h + 76} textAnchor="middle" fill={colours.text.warm}>{axes.x}</text>
            <text x={pad.left} y={pad.top - 26} fill={colours.text.warm}>{axes.y}</text>
          </>
        )}
      </g>
      {share.map((v, i) => {
        const t = clamp01(reveal * 1.6 - (i / n) * 0.6);
        if (t <= 0) return null;
        const inKeep = i < keep;
        const op = inKeep ? 1 : 1 - 0.65 * kt;
        return <rect key={i} x={X(i) - bw * 0.36} y={Y(v * t)} width={bw * 0.72} height={Y(0) - Y(v * t)} rx={4} fill={bar} opacity={0.85 * op} />;
      })}
      {ct > 0 && <polyline points={linePts.join(" ")} fill="none" stroke={cum} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />}
      {kt > 0 && (
        <g opacity={kt}>
          <line x1={X(keep - 1) + bw / 2} x2={X(keep - 1) + bw / 2} y1={Y(0)} y2={Y(1)} stroke={withAlpha(colours.text.primary, 0.6)} strokeWidth={3} strokeDasharray="10 10" />
          <circle cx={X(keep - 1)} cy={Y(cumulative[keep - 1])} r={11} fill={cum} />
          <text x={X(keep - 1) + bw / 2 + 16} y={Y(cumulative[keep - 1]) + 46} fontFamily={fonts.mono} fontWeight={700} fontSize={fs + 2} fill={cum}>
            {keep} {keepLabel} {formatNumber(cumulative[keep - 1], "percent0", lang)}
          </text>
        </g>
      )}
    </svg>
  );
};
