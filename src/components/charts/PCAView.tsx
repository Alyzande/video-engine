import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { clamp01, lerp, makeScale } from "./scale";

type Vec = readonly [number, number] | readonly number[];

/**
 * Two-column PCA, equal scale on both axes (so angles and distances are true). A line turns about the
 * mean (`angle`, degrees); `shadowT` marks where each point projects onto it; `projT` moves the points
 * onto the line; `pc2T` draws the second component at right angles.
 */
export const PCAView: React.FC<{
  width: number;
  height: number;
  points: readonly Vec[];
  mean: Vec;
  domain: { x: readonly number[]; y: readonly number[] };
  angle?: number;
  reveal?: number;
  lineT?: number;
  shadowT?: number;
  projT?: number;
  pc2T?: number;
  labelT?: number;
  labels?: { pc1: string; pc2: string };
  axes?: { x: string; y: string };
  ticks?: readonly number[];
  idPrefix?: string;
}> = ({ width, height, points, mean, domain, angle = 0, reveal = 1, lineT = 0, shadowT = 0, projT = 0, pc2T = 0, labelT = 0, labels, axes, ticks = [], idPrefix = "pca" }) => {
  const pad = { top: 112, right: 40, bottom: 84, left: 92 };
  const s = makeScale(width, height, pad, domain, true);
  const { rect } = s;
  const rad = (angle * Math.PI) / 180;
  const u = [Math.cos(rad), Math.sin(rad)];
  const v = [-u[1], u[0]];
  const span = (s.dx[1] - s.dx[0]) * 1.5;
  const m = [mean[0], mean[1]];
  const at = (k: number, dir: number[]) => [m[0] + dir[0] * k, m[1] + dir[1] * k];
  const proj = (p: Vec) => {
    const k = (p[0] - m[0]) * u[0] + (p[1] - m[1]) * u[1];
    return at(k, u);
  };
  const pc1Col = series[4].colour;
  const pc2Col = series[2].colour;
  const ptCol = series[0].colour;
  const fs = type.minimum;
  const lt = clamp01(lineT);
  const a = at(-span * lt, u), b = at(span * lt, u);
  const c2 = clamp01(pc2T);
  const a2 = at(-span * c2, v), b2 = at(span * c2, v);
  // Label positions: just inside the plot, along each line.
  const edge = (dir: number[], k0: number) => {
    let k = k0;
    while (k > 0) {
      const q = at(k, dir);
      const x = s.x(q[0]), y = s.y(q[1]);
      if (x > rect.x + 30 && x < rect.x + rect.w - 60 && y > rect.y + 30 && y < rect.y + rect.h - 30) return [x, y];
      k -= 0.5;
    }
    return [s.x(m[0]), s.y(m[1])];
  };
  const [l1x, l1y] = edge(u, span);
  const [l2x, l2y] = edge(v, span);
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <clipPath id={`${idPrefix}-clip`}>
          <rect x={rect.x} y={rect.y} width={rect.w} height={rect.h} />
        </clipPath>
      </defs>
      {/* Axes */}
      <g stroke={colours.text.muted} strokeWidth={2} opacity={clamp01(reveal * 3)}>
        <line x1={rect.x} y1={rect.y + rect.h} x2={rect.x + rect.w} y2={rect.y + rect.h} />
        <line x1={rect.x} y1={rect.y} x2={rect.x} y2={rect.y + rect.h} />
      </g>
      <g fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted} opacity={clamp01(reveal * 3)}>
        {ticks.filter((t) => t >= s.dx[0] && t <= s.dx[1]).map((t) => (
          <text key={`x${t}`} x={s.x(t)} y={rect.y + rect.h + 34} textAnchor="middle">{t}</text>
        ))}
        {ticks.filter((t) => t >= s.dy[0] && t <= s.dy[1]).map((t) => (
          <text key={`y${t}`} x={rect.x - 12} y={s.y(t) + 9} textAnchor="end">{t}</text>
        ))}
        {axes && (
          <>
            <text x={rect.x + rect.w / 2} y={rect.y + rect.h + 68} textAnchor="middle" fill={colours.text.warm}>{axes.x}</text>
            <text x={rect.x - 70} y={rect.y - 18} fill={colours.text.warm}>{axes.y}</text>
          </>
        )}
      </g>
      <g clipPath={`url(#${idPrefix}-clip)`}>
        {c2 > 0 && (
          <line x1={s.x(a2[0])} y1={s.y(a2[1])} x2={s.x(b2[0])} y2={s.y(b2[1])} stroke={pc2Col} strokeWidth={5} strokeDasharray="14 12" strokeLinecap="round" />
        )}
        {lt > 0 && <line x1={s.x(a[0])} y1={s.y(a[1])} x2={s.x(b[0])} y2={s.y(b[1])} stroke={pc1Col} strokeWidth={6} strokeLinecap="round" />}
        {/* Drop lines from the original positions while projecting */}
        {projT > 0 &&
          points.map((p, i) => {
            const q = proj(p);
            return <line key={`d${i}`} x1={s.x(p[0])} y1={s.y(p[1])} x2={s.x(q[0])} y2={s.y(q[1])} stroke={withAlpha(ptCol, 0.35 * (1 - 0.6 * clamp01(projT)))} strokeWidth={2} strokeDasharray="3 6" />;
          })}
        {/* Shadows on the line */}
        {shadowT > 0 &&
          points.map((p, i) => {
            const q = proj(p);
            const x = s.x(q[0]), y = s.y(q[1]);
            const k = 9;
            return (
              <line key={`s${i}`} x1={x - v[0] * k} y1={y + v[1] * k} x2={x + v[0] * k} y2={y - v[1] * k} stroke={pc1Col} strokeWidth={3} opacity={clamp01(shadowT) * 0.9} />
            );
          })}
        {points.map((p, i) => {
          const t = clamp01(reveal * 1.5 - (i / points.length) * 0.5);
          if (t <= 0) return null;
          const q = proj(p);
          const pt = clamp01((projT - (i / points.length) * 0.3) / 0.7);
          const x = s.x(lerp(p[0], q[0], pt)), y = s.y(lerp(p[1], q[1], pt));
          return (
            <g key={i} opacity={t}>
              {projT > 0 && <circle cx={s.x(p[0])} cy={s.y(p[1])} r={8} fill="none" stroke={withAlpha(ptCol, 0.25)} strokeWidth={2} />}
              <circle cx={x} cy={y} r={10 * (0.5 + 0.5 * t)} fill={ptCol} opacity={0.9} />
            </g>
          );
        })}
        {lt > 0 && <circle cx={s.x(m[0])} cy={s.y(m[1])} r={9} fill={colours.text.primary} opacity={lt} />}
      </g>
      {labels && labelT > 0 && (
        <g fontFamily={fonts.mono} fontWeight={700} fontSize={fs + 2}>
          <text x={l1x - 10} y={l1y - 18} textAnchor="end" fill={pc1Col} opacity={clamp01(labelT) * lt}>{labels.pc1}</text>
          {c2 > 0 && <text x={l2x + 14} y={l2y + 8} fill={pc2Col} opacity={c2}>{labels.pc2}</text>}
        </g>
      )}
    </svg>
  );
};
