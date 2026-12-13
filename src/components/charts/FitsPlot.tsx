import React from "react";
import { colours, fonts, series, type } from "../../design/tokens";
import { clamp01, makeScale } from "./scale";

type Vec = readonly number[];
export type FitCurve = { points: readonly Vec[]; colour?: string; width?: number; dashed?: boolean; opacity?: number };

/**
 * Data points with one or more fitted curves (each a polyline in data space, clipped to the plot).
 * `curvesT` draws the curves left to right, one after another; `newT` reveals a second set of points
 * (e.g. new days the model never saw). Set `axes: false` to layer it over another plot.
 */
export const FitsPlot: React.FC<{
  width: number;
  height: number;
  domain: { x: readonly number[]; y: readonly number[] };
  points?: readonly Vec[];
  newPoints?: readonly Vec[];
  curves?: readonly FitCurve[];
  reveal?: number;
  newT?: number;
  curvesT?: number;
  dimPoints?: number;
  showAxes?: boolean;
  labels?: { x: string; y: string; train?: string; fresh?: string };
  xTicks?: readonly number[];
  yTicks?: readonly number[];
  pointRadius?: number;
  idPrefix?: string;
}> = ({ width, height, domain, points = [], newPoints = [], curves = [], reveal = 1, newT = 0, curvesT = 1, dimPoints = 0, showAxes = true, labels, xTicks = [], yTicks = [], pointRadius = 11, idPrefix = "fp" }) => {
  const pad = { top: 112, right: 48, bottom: 96, left: 100 };
  const s = makeScale(width, height, pad, domain);
  const { rect } = s;
  const fs = type.minimum;
  const colOf = (c?: string) => series.find((x) => x.name === c)?.colour ?? c ?? series[4].colour;
  const trainC = series[0].colour, newC = series[1].colour;
  const n = curves.length;
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <clipPath id={`${idPrefix}-clip`}><rect x={rect.x} y={rect.y} width={rect.w} height={rect.h} /></clipPath>
      </defs>
      {showAxes && (
        <g opacity={clamp01(reveal * 3)} fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>
          <line x1={rect.x} x2={rect.x + rect.w} y1={rect.y + rect.h} y2={rect.y + rect.h} stroke={colours.text.muted} strokeWidth={2} />
          <line x1={rect.x} x2={rect.x} y1={rect.y} y2={rect.y + rect.h} stroke={colours.text.muted} strokeWidth={2} />
          {xTicks.map((v) => <text key={`x${v}`} x={s.x(v)} y={rect.y + rect.h + 34} textAnchor="middle">{v}</text>)}
          {yTicks.map((v) => <text key={`y${v}`} x={rect.x - 12} y={s.y(v) + 9} textAnchor="end">{v}</text>)}
          {labels && (
            <>
              <text x={rect.x + rect.w / 2} y={rect.y + rect.h + 74} textAnchor="middle" fill={colours.text.warm}>{labels.x}</text>
              <text x={rect.x - 84} y={rect.y - 24} fill={colours.text.warm}>{labels.y}</text>
            </>
          )}
        </g>
      )}
      <g clipPath={`url(#${idPrefix}-clip)`}>
        {curves.map((c, k) => {
          const t = clamp01(curvesT * n - k);
          if (t <= 0) return null;
          const m = Math.max(2, Math.round(c.points.length * t));
          return (
            <polyline key={k} points={c.points.slice(0, m).map((p) => `${s.x(p[0])},${s.y(p[1])}`).join(" ")} fill="none" stroke={colOf(c.colour)}
              strokeWidth={c.width ?? 6} strokeOpacity={c.opacity ?? 1} strokeDasharray={c.dashed ? "14 10" : undefined} strokeLinecap="round" strokeLinejoin="round" />
          );
        })}
        {points.map((p, i) => {
          const t = clamp01(reveal * 1.5 - (i / Math.max(1, points.length)) * 0.5);
          return t > 0 ? <circle key={`p${i}`} cx={s.x(p[0])} cy={s.y(p[1])} r={pointRadius * t} fill={trainC} opacity={0.9 * (1 - 0.6 * dimPoints)} /> : null;
        })}
        {newPoints.map((p, i) => {
          const t = clamp01(newT * 1.5 - (i / Math.max(1, newPoints.length)) * 0.5);
          if (t <= 0) return null;
          const k = pointRadius * 0.9 * t;
          return <path key={`n${i}`} d={`M ${s.x(p[0])} ${s.y(p[1]) - k} L ${s.x(p[0]) + k} ${s.y(p[1]) + k * 0.7} L ${s.x(p[0]) - k} ${s.y(p[1]) + k * 0.7} Z`} fill={newC} opacity={0.85} />;
        })}
      </g>
      {labels?.train && points.length > 0 && (
        <g fontFamily={fonts.mono} fontWeight={700} fontSize={fs}>
          <text x={rect.x + 16} y={rect.y + 30} fill={trainC} opacity={clamp01(reveal * 2)}>● {labels.train}</text>
          {labels.fresh && <text x={rect.x + 16} y={rect.y + 68} fill={newC} opacity={clamp01(newT * 2)}>▲ {labels.fresh}</text>}
        </g>
      )}
    </svg>
  );
};
