import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, stroke, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01, makeScale, Pad } from "./scale";

/**
 * Score distributions of two classes (density curves on a shared scale) with a movable cut-off.
 * The area to the right of the cut-off (flagged) is filled. Positives are also marked one by one
 * on the axis, since a rare class is easy to lose in a density.
 */
export const ScoreCurves: React.FC<{
  width: number;
  height: number;
  grid: readonly number[];
  negative: readonly number[];
  positive: readonly number[];
  positiveScores?: readonly number[];
  threshold?: number;
  thresholdT?: number;
  reveal?: number;
  labels?: { negative: string; positive: string; cutoff: string; axis: string };
  lang?: string;
  padding?: Pad;
}> = ({ width, height, grid, negative, positive, positiveScores = [], threshold = 0.5, thresholdT = 1, reveal = 1, labels, lang = "en",
  padding = { top: 150, right: 40, bottom: 120, left: 40 } }) => {
  const ymax = Math.max(...negative, ...positive) * 1.08;
  const s = makeScale(width, height, padding, { x: [0, 1], y: [0, ymax] });
  const r = s.rect;
  const fraud = series[1].colour;
  const good = "#C9DCDB";
  const n = grid.length;
  const upto = Math.max(1, Math.round((n - 1) * clamp01(reveal)));
  const line = (d: readonly number[]) => grid.slice(0, upto + 1).map((g, i) => `${i ? "L" : "M"} ${s.x(g).toFixed(1)} ${s.y(d[i]).toFixed(1)}`).join(" ");
  const area = (d: readonly number[]) => {
    const pts = grid.map((g, i) => [g, d[i]] as const).filter(([g]) => g >= threshold);
    if (!pts.length) return "";
    const t0 = threshold;
    const i0 = grid.findIndex((g) => g >= t0);
    const y0 = i0 > 0 ? d[i0 - 1] + ((d[i0] - d[i0 - 1]) * (t0 - grid[i0 - 1])) / (grid[i0] - grid[i0 - 1]) : d[0];
    return `M ${s.x(t0)} ${s.y(0)} L ${s.x(t0)} ${s.y(y0)} ` + pts.map(([g, v]) => `L ${s.x(g).toFixed(1)} ${s.y(v).toFixed(1)}`).join(" ") + ` L ${s.x(1)} ${s.y(0)} Z`;
  };
  const tx = s.x(threshold);
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <line x1={r.x} y1={r.y + r.h} x2={r.x + r.w} y2={r.y + r.h} stroke="rgba(230,246,245,0.5)" strokeWidth={stroke.axis} />
      {[0, 0.25, 0.5, 0.75, 1].map((v) => (
        <text key={v} x={s.x(v)} y={r.y + r.h + 36} textAnchor="middle" fill={colours.text.muted} fontFamily={fonts.mono} fontSize={type.axis - 4}>
          {formatNumber(v, "fixed2", lang)}
        </text>
      ))}
      {labels && (
        <text x={r.x + r.w / 2} y={r.y + r.h + 80} textAnchor="middle" fill={colours.text.muted} fontFamily={fonts.sans} fontWeight={600} fontSize={type.axis}>{labels.axis}</text>
      )}
      {thresholdT > 0 && (
        <g opacity={thresholdT}>
          <path d={area(negative)} fill={withAlpha(good, 0.22)} />
          <path d={area(positive)} fill={withAlpha(fraud, 0.28)} />
        </g>
      )}
      <path d={line(negative)} fill="none" stroke={good} strokeWidth={4.5} />
      <path d={line(positive)} fill="none" stroke={fraud} strokeWidth={4.5} strokeDasharray="14 8" />
      {positiveScores.map((v, i) => {
        if (v > (grid[upto] ?? 1)) return null;
        const k = 11;
        const x = s.x(v);
        const y = r.y + r.h - 14;
        return <path key={i} d={`M ${x} ${y - k} L ${x + k * 0.9} ${y + k * 0.6} L ${x - k * 0.9} ${y + k * 0.6} Z`} fill={fraud} opacity={v >= threshold ? 1 : 0.45} />;
      })}
      {labels && reveal > 0.9 && (
        <g fontFamily={fonts.sans} fontWeight={700} fontSize={type.axis}>
          <text x={s.x(0.2)} y={s.y(Math.max(...negative)) - 14} textAnchor="middle" fill={good}>{labels.negative}</text>
          <text x={s.x(0.78)} y={s.y(Math.max(...positive)) - 14} textAnchor="middle" fill={fraud}>{labels.positive}</text>
        </g>
      )}
      {thresholdT > 0 && labels && (
        <g opacity={thresholdT}>
          <line x1={tx} y1={r.y - 30} x2={tx} y2={r.y + r.h + 6} stroke={colours.accent.signal} strokeWidth={4} />
          <circle cx={tx} cy={r.y - 30} r={9} fill={colours.accent.signal} />
          <text x={tx} y={r.y - 50} textAnchor="middle" fill={colours.accent.signal} fontFamily={fonts.mono} fontWeight={700} fontSize={type.hud - 4}>
            {labels.cutoff} {formatNumber(threshold, "fixed2", lang)}
          </text>
        </g>
      )}
    </svg>
  );
};
