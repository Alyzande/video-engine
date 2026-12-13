import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, stroke, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01, makeScale, Pad } from "./scale";

/**
 * Precision against recall, one point per cut-off ([recall, precision, threshold], ordered from high
 * cut-off to low). `drawT` traces the curve; `markers` pin named cut-offs (the point used is the first
 * row whose threshold is at or below the marker's, i.e. exactly what that cut-off flags).
 */
export const PRCurve: React.FC<{
  width: number;
  height: number;
  points: readonly (readonly number[])[];
  drawT?: number;
  markers?: readonly { threshold: number; label: string; colour?: string }[];
  markersT?: number;
  axes?: { x: string; y: string };
  lang?: string;
  padding?: Pad;
}> = ({ width, height, points, drawT = 1, markers = [], markersT = 0, axes, lang = "en", padding = { top: 40, right: 50, bottom: 96, left: 110 } }) => {
  const s = makeScale(width, height, padding, { x: [0, 1.02], y: [0, 1.05] });
  const r = s.rect;
  const k = Math.max(1, Math.round(points.length * clamp01(drawT)));
  // Step-shaped: precision holds until recall changes.
  const d = points.slice(0, k).map((p, i) => `${i ? "L" : "M"} ${s.x(p[0]).toFixed(1)} ${s.y(p[1]).toFixed(1)}`).join(" ");
  const at = (t: number) => points.find((p) => p[2] <= t + 1e-12) ?? points[points.length - 1];
  const ticks = [0, 0.5, 1];
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <line x1={r.x} y1={r.y + r.h} x2={r.x + r.w} y2={r.y + r.h} stroke="rgba(230,246,245,0.5)" strokeWidth={stroke.axis} />
      <line x1={r.x} y1={r.y + r.h} x2={r.x} y2={r.y} stroke="rgba(230,246,245,0.5)" strokeWidth={stroke.axis} />
      {ticks.map((v) => (
        <g key={v} fontFamily={fonts.mono} fontSize={type.axis - 4} fill={colours.text.muted}>
          <text x={s.x(v)} y={r.y + r.h + 36} textAnchor="middle">{formatNumber(v, "percent0", lang)}</text>
          <text x={r.x - 16} y={s.y(v) + 9} textAnchor="end">{formatNumber(v, "percent0", lang)}</text>
          <line x1={r.x} y1={s.y(v)} x2={r.x + r.w} y2={s.y(v)} stroke="rgba(230,246,245,0.06)" strokeWidth={1.5} />
        </g>
      ))}
      {axes && (
        <g fontFamily={fonts.sans} fontWeight={600} fontSize={type.axis} fill={colours.text.muted}>
          <text x={r.x + r.w / 2} y={r.y + r.h + 80} textAnchor="middle">{axes.x}</text>
          <text transform={`translate(${r.x - 84} ${r.y + r.h / 2}) rotate(-90)`} textAnchor="middle">{axes.y}</text>
        </g>
      )}
      <path d={d} fill="none" stroke={series[0].colour} strokeWidth={5} strokeLinejoin="round" />
      {markersT > 0 &&
        markers.map((m, i) => {
          const p = at(m.threshold);
          const c = series.find((x) => x.name === m.colour)?.colour ?? colours.accent.signal;
          const right = p[0] < 0.6;
          return (
            <g key={i} opacity={clamp01(markersT * markers.length - i)}>
              <circle cx={s.x(p[0])} cy={s.y(p[1])} r={13} fill={c} stroke="#061A1C" strokeWidth={4} />
              <text x={s.x(p[0]) + (right ? 24 : -24)} y={s.y(p[1]) + (p[1] > 0.9 ? 36 : -18)} textAnchor={right ? "start" : "end"} fill={c}
                fontFamily={fonts.mono} fontWeight={700} fontSize={type.hud - 6}>{m.label} {formatNumber(m.threshold, "fixed2", lang)}</text>
            </g>
          );
        })}
      <rect x={r.x} y={r.y} width={r.w} height={r.h} fill="none" stroke={withAlpha(colours.text.primary, 0)} />
    </svg>
  );
};
