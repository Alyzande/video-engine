import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01, makeScale, Pad } from "./scale";
import { ScatterPlot } from "./ScatterPlot";

export type Leaf = { x0: number; x1: number; y0: number; y1: number; predict: number; n: number; late: number };

const gini = (k: number, n: number) => (n ? 1 - (k / n) ** 2 - (1 - k / n) ** 2 : 0);

/**
 * Two-class scatter with a decision tree's regions underneath. A vertical `cut` can slide across;
 * each side is tinted by its majority and (with `barsT`) shows its class mix and Gini impurity, all
 * counted live from the points, so every frame is exact.
 */
export const TreePlot: React.FC<{
  width: number;
  height: number;
  points: readonly (readonly number[])[];
  labels: readonly number[];
  domain: { x: readonly number[]; y: readonly number[] };
  axes?: { x?: string; y?: string };
  xTicks?: readonly number[];
  yTicks?: readonly number[];
  padding?: Pad;
  reveal?: number;
  leaves?: readonly Leaf[];
  regionsT?: number;
  highlightLeaf?: number;
  highlightT?: number;
  cut?: number;
  cutT?: number;
  barsT?: number;
  giniLabel?: string;
  pointRadius?: number;
  idPrefix?: string;
  lang?: string;
}> = ({ width, height, points, labels, domain, axes, xTicks = [], yTicks = [], padding = { top: 70, right: 40, bottom: 100, left: 100 },
  reveal = 1, leaves = [], regionsT = 0, highlightLeaf = -1, highlightT = 0, cut = 0, cutT = 0, barsT = 0, giniLabel = "Gini",
  pointRadius = 8, idPrefix = "tp", lang = "en" }) => {
  const s = makeScale(width, height, padding, domain);
  const r = s.rect;
  const late = series[1].colour;
  const ok = series[0].colour;
  const tint = (cls: number) => (cls === 1 ? late : ok);
  // Live split counts for the sliding cut.
  let nl = 0, kl = 0, nr = 0, kr = 0;
  points.forEach((p, i) => {
    if (p[0] <= cut) { nl++; kl += labels[i]; } else { nr++; kr += labels[i]; }
  });
  const sides = [
    { x0: domain.x[0], x1: cut, n: nl, k: kl },
    { x0: cut, x1: domain.x[1], n: nr, k: kr },
  ];
  const barW = 150;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        {regionsT > 0 && leaves.map((l, i) => {
          const hl = i === highlightLeaf ? highlightT : 0;
          const dim = highlightLeaf >= 0 && i !== highlightLeaf ? 1 - 0.6 * highlightT : 1;
          return (
            <rect key={i} x={s.x(l.x0)} y={s.y(l.y1)} width={s.x(l.x1) - s.x(l.x0)} height={s.y(l.y0) - s.y(l.y1)}
              fill={withAlpha(tint(l.predict), (0.1 + 0.12 * hl) * regionsT * dim)}
              stroke={hl > 0 ? colours.accent.signal : withAlpha(colours.text.primary, 0.55 * regionsT * dim)} strokeWidth={hl > 0 ? 4 : 2} />
          );
        })}
        {cutT > 0 && sides.map((sd, i) => (
          sd.n ? <rect key={i} x={s.x(sd.x0)} y={r.y} width={Math.max(0, s.x(sd.x1) - s.x(sd.x0))} height={r.h}
            fill={withAlpha(tint(sd.k / sd.n > 0.5 ? 1 : 0), 0.1 * cutT)} /> : null
        ))}
      </svg>
      <ScatterPlot width={width} height={height} points={points} domain={domain} equalScale={false} axes={axes ?? null} xTicks={xTicks} yTicks={yTicks}
        padding={padding} reveal={reveal} revealStagger={0.5} assignments={labels} pointRadius={pointRadius} idPrefix={idPrefix} lang={lang} glowScale={0.6} />
      {cutT > 0 && (
        <svg width={width} height={height} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <line x1={s.x(cut)} y1={r.y - 8} x2={s.x(cut)} y2={r.y + r.h} stroke={colours.accent.signal} strokeWidth={4} opacity={cutT} />
          {barsT > 0 && sides.map((sd, i) => {
            const cx = i === 0 ? Math.max(r.x + barW / 2 + 6, (s.x(sd.x0) + s.x(sd.x1)) / 2) : Math.min(r.x + r.w - barW / 2 - 6, (s.x(sd.x0) + s.x(sd.x1)) / 2);
            const y = r.y + 6;
            const share = sd.n ? sd.k / sd.n : 0;
            return (
              <g key={i} opacity={clamp01(barsT)}>
                <rect x={cx - barW / 2 - 10} y={y - 6} width={barW + 20} height={64} rx={10} fill="rgba(6,26,28,0.9)" stroke="rgba(230,246,245,0.2)" />
                <rect x={cx - barW / 2} y={y} width={barW * (1 - share)} height={16} fill={ok} />
                <rect x={cx - barW / 2 + barW * (1 - share)} y={y} width={barW * share} height={16} fill={late} />
                <text x={cx} y={y + 46} textAnchor="middle" fill={colours.text.primary} fontFamily={fonts.mono} fontWeight={700} fontSize={type.hud - 6}>
                  {giniLabel} {formatNumber(gini(sd.k, sd.n), "fixed2", lang)}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
};
