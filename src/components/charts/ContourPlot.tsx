import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, stroke, type } from "../../design/tokens";
import { clamp01, lerp, makeScale, Pad } from "./scale";

export type Ellipse = { rx: number; ry: number; angle: number };

/**
 * A loss bowl seen from above: exact elliptical contours around `centre` (equal scale, so a round
 * bowl looks round), and a descent path revealed step by step with `pathT` (fractional = mid-step).
 */
export const ContourPlot: React.FC<{
  width: number;
  height: number;
  domain: { x: readonly number[]; y: readonly number[] };
  centre: readonly number[];
  ellipses: readonly Ellipse[];
  path?: readonly (readonly number[])[];
  pathT?: number;
  /** A second path drawn faintly in full (e.g. the smooth full-batch path). */
  ghostPath?: readonly (readonly number[])[] | null;
  ghostT?: number;
  contoursT?: number;
  axes?: { x?: string; y?: string } | null;
  padding?: Pad;
  colour?: string;
  dotRadius?: number;
  idPrefix?: string;
}> = ({ width, height, domain, centre, ellipses, path = [], pathT = 0, ghostPath = null, ghostT = 0, contoursT = 1, axes = null,
  padding = { top: 30, right: 30, bottom: 60, left: 60 }, colour = "peach", dotRadius = 12, idPrefix = "cp" }) => {
  const s = makeScale(width, height, padding, domain, true);
  const c = series.find((x) => x.name === colour)?.colour ?? colour;
  const r = s.rect;
  const n = ellipses.length;
  const pts = path.map((p) => [s.x(p[0]), s.y(p[1])]);
  const k = Math.min(Math.max(pathT, 0), Math.max(pts.length - 1, 0));
  const i = Math.floor(k);
  const f = k - i;
  const head = pts.length ? (i + 1 < pts.length ? [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)] : pts[i]) : null;
  const shown = pts.length ? [...pts.slice(0, i + 1), head!] : [];
  const poly = (p: number[][]) => p.map((q, j) => `${j ? "L" : "M"} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(" ");
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <defs>
        <clipPath id={`${idPrefix}-clip`}>
          <rect x={r.x} y={r.y} width={r.w} height={r.h} />
        </clipPath>
      </defs>
      {axes && (
        <g>
          <line x1={r.x} y1={r.y + r.h} x2={r.x + r.w} y2={r.y + r.h} stroke="rgba(230,246,245,0.5)" strokeWidth={stroke.axis} />
          <line x1={r.x} y1={r.y + r.h} x2={r.x} y2={r.y} stroke="rgba(230,246,245,0.5)" strokeWidth={stroke.axis} />
          {axes.x && <text x={r.x + r.w / 2} y={r.y + r.h + 44} textAnchor="middle" fill={colours.text.muted} fontFamily={fonts.sans} fontWeight={600} fontSize={type.axis - 2}>{axes.x}</text>}
          {axes.y && (
            <text transform={`translate(${r.x - 22} ${r.y + r.h / 2}) rotate(-90)`} textAnchor="middle" fill={colours.text.muted} fontFamily={fonts.sans} fontWeight={600} fontSize={type.axis - 2}>{axes.y}</text>
          )}
        </g>
      )}
      <g clipPath={`url(#${idPrefix}-clip)`}>
        {ellipses.map((e, j) => {
          const t = clamp01(contoursT * n - (n - 1 - j) * 0.6);
          return (
            <ellipse key={j} cx={s.x(centre[0])} cy={s.y(centre[1])} rx={e.rx * s.kx} ry={e.ry * s.ky}
              transform={`rotate(${-e.angle} ${s.x(centre[0])} ${s.y(centre[1])})`}
              fill={withAlpha(series[0].colour, 0.035 * (n - j) / n)} stroke={withAlpha(series[0].colour, 0.2 + 0.5 * (1 - j / n))} strokeWidth={2.5} opacity={t} />
          );
        })}
        <g opacity={contoursT}>
          <path d={`M ${s.x(centre[0]) - 12} ${s.y(centre[1])} L ${s.x(centre[0])} ${s.y(centre[1]) - 12} L ${s.x(centre[0]) + 12} ${s.y(centre[1])} L ${s.x(centre[0])} ${s.y(centre[1]) + 12} Z`} fill={series[0].colour} />
        </g>
        {ghostPath && ghostT > 0 && (
          <path d={poly(ghostPath.map((p) => [s.x(p[0]), s.y(p[1])]))} fill="none" stroke={withAlpha(colours.text.primary, 0.45 * ghostT)} strokeWidth={3} strokeDasharray="6 8" />
        )}
        {pts.length > 0 && pathT >= 0 && (
          <g>
            <path d={poly(shown)} fill="none" stroke={c} strokeWidth={4} strokeLinejoin="round" />
            {pts.slice(0, i + 1).map((p, j) => <circle key={j} cx={p[0]} cy={p[1]} r={Math.max(4, dotRadius * 0.45)} fill={c} />)}
            <circle cx={head![0]} cy={head![1]} r={dotRadius} fill={c} stroke="#061A1C" strokeWidth={4} />
          </g>
        )}
      </g>
    </svg>
  );
};
