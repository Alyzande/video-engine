import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, stroke, type } from "../../design/tokens";
import { clamp01, lerp, makeScale, Pad } from "./scale";

export type Parabola = { min: number; centre: number; k: number };

export type LossCurveProps = {
  width: number;
  height: number;
  parabola: Parabola;
  domain: { x: readonly number[]; y: readonly number[] };
  padding?: Pad;
  axes?: { x?: string; y?: string } | null;
  /** 0..1 draws the curve from left to right. */
  curveT?: number;
  /** Parameter values visited, step by step (steps[0] = start). */
  steps?: readonly number[];
  /** Fractional step: 0 = at the start, 1.5 = halfway through the second jump. < 0 hides the dot. */
  step?: number;
  /** 0..1 tangent at the dot, with an arrow pointing downhill. */
  tangentT?: number;
  /** 0..1 marks the minimum. */
  minT?: number;
  colour?: string;
  idPrefix?: string;
};

const colourOf = (c?: string) => series.find((s) => s.name === c)?.colour ?? c ?? series[0].colour;
const PAD: Pad = { top: 40, right: 40, bottom: 70, left: 60 };

/**
 * Error against one parameter: an exact parabola L(x) = min + k·(x − centre)². A dot jumps from step to
 * step along small arcs; finished jumps leave a dashed trail. Anything outside the domain is clipped.
 */
export const LossCurve: React.FC<LossCurveProps> = ({
  width, height, parabola, domain, padding = PAD, axes = null, curveT = 1, steps = [], step = -1,
  tangentT = 0, minT = 0, colour = "peach", idPrefix = "lc",
}) => {
  const s = makeScale(width, height, padding, domain);
  const L = (x: number) => parabola.min + parabola.k * (x - parabola.centre) ** 2;
  const c = colourOf(colour);
  const N = 120;
  const x0 = domain.x[0];
  const x1 = lerp(domain.x[0], domain.x[1], clamp01(curveT));
  const curve = Array.from({ length: N + 1 }, (_, i) => {
    const x = lerp(x0, x1, i / N);
    return `${i ? "L" : "M"} ${s.x(x).toFixed(1)} ${s.y(L(x)).toFixed(1)}`;
  }).join(" ");
  const arc = Math.min(70, s.rect.h * 0.12);
  // Dot position at a fractional step: jump along an arc between consecutive steps.
  const at = (t: number) => {
    const i = Math.min(Math.floor(t), steps.length - 1);
    const f = i >= steps.length - 1 ? 0 : t - i;
    const a = steps[i];
    const b = steps[Math.min(i + 1, steps.length - 1)];
    const px = lerp(s.x(a), s.x(b), f);
    const py = lerp(s.y(L(a)), s.y(L(b)), f) - arc * 4 * f * (1 - f);
    return { px, py, x: lerp(a, b, f), moving: f > 0 };
  };
  const done = Math.max(0, Math.min(Math.floor(step), steps.length - 1));
  const dot = steps.length && step >= 0 ? at(Math.min(step, steps.length - 1)) : null;
  const jumpPath = (i: number) => {
    const pts = Array.from({ length: 21 }, (_, j) => at(i + j / 20));
    return pts.map((p, j) => `${j ? "L" : "M"} ${p.px.toFixed(1)} ${p.py.toFixed(1)}`).join(" ");
  };
  let tangent: React.ReactNode = null;
  if (dot && tangentT > 0 && !dot.moving) {
    const g = 2 * parabola.k * (dot.x - parabola.centre); // dL/dx
    const dirPx = [s.kx, -g * s.ky]; // pixel direction of +1 in x along the tangent
    const len = Math.hypot(dirPx[0], dirPx[1]);
    const u = [dirPx[0] / len, dirPx[1] / len];
    const half = 120 * tangentT;
    const down = g > 0 ? -1 : 1; // downhill = against the gradient
    const tip = [dot.px + u[0] * down * (half + 40), dot.py + u[1] * down * (half + 40)];
    const ang = Math.atan2(u[1] * down, u[0] * down);
    const head = (a: number) => `${tip[0] - 22 * Math.cos(ang - a)} ${tip[1] - 22 * Math.sin(ang - a)}`;
    tangent = (
      <g opacity={clamp01(tangentT * 2)}>
        <line x1={dot.px - u[0] * half} y1={dot.py - u[1] * half} x2={dot.px + u[0] * half} y2={dot.py + u[1] * half} stroke={colours.text.primary} strokeWidth={3} strokeDasharray="8 8" />
        <line x1={dot.px} y1={dot.py} x2={tip[0]} y2={tip[1]} stroke={colours.accent.signal} strokeWidth={5} strokeLinecap="round" />
        <path d={`M ${head(0.45)} L ${tip[0]} ${tip[1]} L ${head(-0.45)}`} fill="none" stroke={colours.accent.signal} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    );
  }
  const r = s.rect;
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <defs>
        <clipPath id={`${idPrefix}-clip`}>
          <rect x={r.x} y={r.y - 4} width={r.w} height={r.h + 8} />
        </clipPath>
      </defs>
      {axes && (
        <g>
          <line x1={r.x} y1={r.y + r.h} x2={r.x + r.w} y2={r.y + r.h} stroke="rgba(230,246,245,0.5)" strokeWidth={stroke.axis} />
          <line x1={r.x} y1={r.y + r.h} x2={r.x} y2={r.y} stroke="rgba(230,246,245,0.5)" strokeWidth={stroke.axis} />
          {axes.x && (
            <text x={r.x + r.w / 2} y={r.y + r.h + 46} textAnchor="middle" fill={colours.text.muted} fontFamily={fonts.sans} fontWeight={600} fontSize={type.axis}>{axes.x}</text>
          )}
          {axes.y && (
            <text x={r.x + 16} y={r.y + 6} fill={colours.text.muted} fontFamily={fonts.sans} fontWeight={600} fontSize={type.axis}>{axes.y}</text>
          )}
        </g>
      )}
      <g clipPath={`url(#${idPrefix}-clip)`}>
        <path d={curve} fill="none" stroke={withAlpha(colours.text.primary, 0.85)} strokeWidth={5} strokeLinecap="round" />
        {minT > 0 && (
          <g opacity={minT}>
            <line x1={s.x(parabola.centre)} y1={s.y(parabola.min)} x2={s.x(parabola.centre)} y2={r.y + r.h} stroke={series[0].colour} strokeWidth={2.5} strokeDasharray="6 8" />
            <circle cx={s.x(parabola.centre)} cy={s.y(parabola.min)} r={11} fill="none" stroke={series[0].colour} strokeWidth={4} />
          </g>
        )}
        {dot && Array.from({ length: done }, (_, i) => (
          <g key={i}>
            <path d={jumpPath(i)} fill="none" stroke={withAlpha(c, 0.55)} strokeWidth={3} strokeDasharray="4 8" strokeLinecap="round" />
            <circle cx={at(i).px} cy={at(i).py} r={7} fill={withAlpha(c, 0.6)} />
          </g>
        ))}
        {tangent}
        {dot && <circle cx={dot.px} cy={dot.py} r={15} fill={c} stroke="#061A1C" strokeWidth={4} />}
      </g>
    </svg>
  );
};
