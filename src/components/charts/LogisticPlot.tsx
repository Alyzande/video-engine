import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01, lerp, makeScale } from "./scale";

type Vec = readonly number[];
const sig = (z: number) => 1 / (1 + Math.exp(-z));

/**
 * Yes/no outcomes (0 or 1) against one input, with:
 * - a least-squares straight line (`lineT`) and shaded impossible bands below 0% and above 100% (`impossibleT`);
 * - the logistic curve p = σ(b + w·x), drawn with `curveT`; `bendT` morphs the straight line into it;
 *   `fitT` scales (w, b) from 0 (flat 50%) to the fitted values;
 * - a read-off at `guideX` (`guideT`), per-point penalties −log(p of what happened) (`penaltyT`),
 *   and the 50% cut-off with its boundary (`cutT`).
 */
export const LogisticPlot: React.FC<{
  width: number;
  height: number;
  points: readonly Vec[];
  domain: { x: readonly number[]; y: readonly number[] };
  fit: { w: number; b: number };
  line?: { slope: number; intercept: number };
  reveal?: number;
  lineT?: number;
  impossibleT?: number;
  curveT?: number;
  bendT?: number;
  fitT?: number;
  guideX?: number;
  guideT?: number;
  penaltyT?: number;
  cutT?: number;
  labels?: { goal: string; miss: string; impossible: string; x: string; y: string; predictYes?: string };
  xUnit?: string;
  lang?: string;
  idPrefix?: string;
}> = ({
  width, height, points, domain, fit, line, reveal = 1, lineT = 0, impossibleT = 0, curveT = 0, bendT = 1, fitT = 1,
  guideX, guideT = 0, penaltyT = 0, cutT = 0, labels, xUnit = "", lang = "en", idPrefix = "lp",
}) => {
  const pad = { top: 110, right: 48, bottom: 84, left: 100 };
  const s = makeScale(width, height, pad, domain);
  const { rect } = s;
  const fs = type.minimum;
  const goalC = series[0].colour, missC = series[2].colour, curveC = series[4].colour, lineC = series[3].colour, badC = series[1].colour;
  const w = fit.w * fitT, b = fit.b * fitT;
  const lineY = (x: number) => (line ? line.intercept + line.slope * x : 0.5);
  const curveY = (x: number) => (line ? lerp(lineY(x), sig(b + w * x), bendT) : sig(b + w * x));
  const N = 160;
  const ct = clamp01(curveT);
  const curvePts = Array.from({ length: Math.max(2, Math.round(N * ct)) }, (_, i) => {
    const x = domain.x[0] + ((domain.x[1] - domain.x[0]) * i) / N;
    return `${s.x(x)},${s.y(curveY(x))}`;
  });
  const lt = clamp01(lineT);
  const it = clamp01(impossibleT);
  const boundary = -fit.b / fit.w;
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <clipPath id={`${idPrefix}-clip`}><rect x={rect.x} y={rect.y} width={rect.w} height={rect.h} /></clipPath>
      </defs>
      {/* Impossible bands */}
      {it > 0 && (
        <g opacity={it}>
          <rect x={rect.x} y={s.y(0)} width={rect.w} height={rect.y + rect.h - s.y(0)} fill={withAlpha(badC, 0.14)} />
          <rect x={rect.x} y={rect.y} width={rect.w} height={s.y(1) - rect.y} fill={withAlpha(badC, 0.14)} />
          {labels && (
            <text x={rect.x + 14} y={rect.y + rect.h - 14} fontFamily={fonts.mono} fontSize={fs} fill={badC}>{labels.impossible}</text>
          )}
        </g>
      )}
      {/* Cut-off and boundary */}
      {cutT > 0 && (
        <g opacity={clamp01(cutT)}>
          <rect x={s.x(domain.x[0])} y={rect.y} width={s.x(boundary) - s.x(domain.x[0])} height={rect.h} fill={withAlpha(goalC, 0.08)} />
          <line x1={rect.x} x2={rect.x + rect.w} y1={s.y(0.5)} y2={s.y(0.5)} stroke={colours.text.warm} strokeWidth={3} strokeDasharray="12 10" />
          <line x1={s.x(boundary)} x2={s.x(boundary)} y1={rect.y} y2={rect.y + rect.h} stroke={goalC} strokeWidth={4} />
          {labels?.predictYes && (
            <text x={s.x(boundary) - 14} y={s.y(0.2)} textAnchor="end" fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={goalC}>{labels.predictYes}</text>
          )}
          <text x={s.x(boundary) + 12} y={s.y(0.5) - 14} fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={goalC}>
            {formatNumber(boundary, "fixed1", lang)}{xUnit}
          </text>
        </g>
      )}
      {/* Axes */}
      <g opacity={clamp01(reveal * 3)} fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>
        <line x1={rect.x} x2={rect.x + rect.w} y1={s.y(0)} y2={s.y(0)} stroke={withAlpha(colours.text.muted, 0.7)} strokeWidth={2} />
        <line x1={rect.x} x2={rect.x + rect.w} y1={s.y(1)} y2={s.y(1)} stroke={withAlpha(colours.text.muted, 0.3)} strokeWidth={1.5} strokeDasharray="4 8" />
        <line x1={rect.x} x2={rect.x} y1={rect.y} y2={rect.y + rect.h} stroke={colours.text.muted} strokeWidth={2} />
        {[0, 0.5, 1].map((v) => (
          <text key={v} x={rect.x - 12} y={s.y(v) + 9} textAnchor="end">{formatNumber(v, "percent0", lang)}</text>
        ))}
        {[0, 10, 20, 30, 40].filter((v) => v >= domain.x[0] && v <= domain.x[1]).map((v) => (
          <text key={v} x={s.x(v)} y={rect.y + rect.h + 34} textAnchor="middle">{v}</text>
        ))}
        {labels && (
          <>
            <text x={rect.x + rect.w / 2} y={rect.y + rect.h + 72} textAnchor="middle" fill={colours.text.warm}>{labels.x}</text>
            <text x={rect.x - 84} y={rect.y - 24} fill={colours.text.warm}>{labels.y}</text>
          </>
        )}
      </g>
      <g clipPath={`url(#${idPrefix}-clip)`}>
        {/* Penalties: from each point to the curve, thicker for bigger −log(p) */}
        {penaltyT > 0 &&
          points.map((p, i) => {
            const q = sig(b + w * p[0]);
            const pr = p[1] === 1 ? q : 1 - q;
            const pen = -Math.log(Math.max(pr, 1e-9));
            const t = clamp01(penaltyT * 1.5 - (i / points.length) * 0.5);
            const y0 = s.y(p[1]), y1 = s.y(q);
            return (
              <line key={`pen${i}`} x1={s.x(p[0])} x2={s.x(p[0])} y1={y0} y2={lerp(y0, y1, t)} stroke={badC}
                strokeOpacity={0.25 + 0.6 * Math.min(1, pen / 2)} strokeWidth={2 + 5 * Math.min(1, pen / 2)} strokeLinecap="round" />
            );
          })}
        {line && lt > 0 && bendT < 1 && (
          <line x1={s.x(domain.x[0])} y1={s.y(lineY(domain.x[0]))} x2={s.x(lerp(domain.x[0], domain.x[1], lt))} y2={s.y(lineY(lerp(domain.x[0], domain.x[1], lt)))}
            stroke={lineC} strokeWidth={6} strokeLinecap="round" opacity={ct > 0 ? 1 - clamp01(bendT * 2) : 1} />
        )}
        {ct > 0 && <polyline points={curvePts.join(" ")} fill="none" stroke={curveC} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />}
        {points.map((p, i) => {
          const t = clamp01(reveal * 1.5 - (i / points.length) * 0.5);
          if (t <= 0) return null;
          return <circle key={i} cx={s.x(p[0])} cy={s.y(p[1])} r={11 * t} fill={p[1] === 1 ? goalC : missC} opacity={p[1] === 1 ? 0.8 : 0.55} />;
        })}
      </g>
      {/* Row labels */}
      {labels && (
        <g fontFamily={fonts.mono} fontWeight={700} fontSize={fs} opacity={clamp01(reveal * 2)}>
          <text x={rect.x + rect.w - 8} y={s.y(1) - 22} textAnchor="end" fill={goalC}>{labels.goal}</text>
          <text x={rect.x + rect.w - 8} y={s.y(0) + 40} textAnchor="end" fill={missC}>{labels.miss}</text>
        </g>
      )}
      {/* Read-off */}
      {guideX !== undefined && guideT > 0 && (() => {
        const g = clamp01(guideT);
        const q = sig(b + w * guideX);
        const up = clamp01(g * 2), across = clamp01(g * 2 - 1);
        const yTop = lerp(s.y(0), s.y(q), up);
        return (
          <g>
            <line x1={s.x(guideX)} x2={s.x(guideX)} y1={s.y(0)} y2={yTop} stroke={colours.text.primary} strokeWidth={3} strokeDasharray="8 8" />
            {across > 0 && <line x1={s.x(guideX)} x2={lerp(s.x(guideX), rect.x, across)} y1={s.y(q)} y2={s.y(q)} stroke={colours.text.primary} strokeWidth={3} strokeDasharray="8 8" />}
            <circle cx={s.x(guideX)} cy={yTop} r={9} fill={colours.text.primary} />
            <text x={s.x(guideX)} y={s.y(0) + 70} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={colours.text.primary}>
              {formatNumber(guideX, "int", lang)}{xUnit}
            </text>
            {across >= 1 && (
              <text x={rect.x + 12} y={s.y(q) - 14} fontFamily={fonts.mono} fontWeight={700} fontSize={fs + 2} fill={colours.text.primary}>
                {formatNumber(q, "percent0", lang)}
              </text>
            )}
          </g>
        );
      })()}
    </svg>
  );
};
