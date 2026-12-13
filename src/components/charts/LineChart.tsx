import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, glow, stroke, type } from "../../design/tokens";

type Vec = readonly number[];

export type LineChartProps = {
  width: number;
  height: number;
  /** One or more series of [x, y] points. */
  series: readonly { points: readonly Vec[]; colour?: string; label?: string }[];
  xDomain: readonly number[];
  yDomain: readonly number[];
  xTicks?: readonly number[];
  xLabel?: string;
  yLabel?: string;
  padding?: { top: number; right: number; bottom: number; left: number };
  /** 0..1 progressive line drawing (by path length). Markers appear as the line reaches them. */
  draw?: number;
  axesT?: number;
  /** Highlight the point whose x equals `highlightX`. */
  highlightX?: number | null;
  highlightT?: number;
  highlightLabel?: string;
  /** Restrict the highlight to one series (default: all). */
  highlightSeries?: number | null;
  /** Shade the region between two x values (e.g. "diminishing returns"). */
  band?: { from: number; to: number; label?: string } | null;
  bandT?: number;
};

const PAD = { top: 110, right: 60, bottom: 120, left: 96 };

export const LineChart: React.FC<LineChartProps> = ({
  width,
  height,
  series,
  xDomain,
  yDomain,
  xTicks = [],
  xLabel,
  yLabel,
  padding = PAD,
  draw = 1,
  axesT = 1,
  highlightX = null,
  highlightT = 0,
  highlightLabel,
  highlightSeries = null,
  band = null,
  bandT = 0,
}) => {
  const x0 = padding.left;
  const x1 = width - padding.right;
  const y0 = padding.top;
  const y1 = height - padding.bottom;
  const sx = (v: number) => x0 + ((v - xDomain[0]) / (xDomain[1] - xDomain[0])) * (x1 - x0);
  const sy = (v: number) => y1 - ((v - yDomain[0]) / (yDomain[1] - yDomain[0])) * (y1 - y0);
  const axis = "rgba(230,246,245,0.5)";

  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <defs>
        <radialGradient id="lc-halo">
          <stop offset="0%" stopColor={colours.accent.signal} stopOpacity={0.8 * glow.intensity} />
          <stop offset="100%" stopColor={colours.accent.signal} stopOpacity={0} />
        </radialGradient>
      </defs>

      {band && bandT > 0 && (
        <g opacity={bandT}>
          <rect x={sx(band.from)} y={y0} width={sx(band.to) - sx(band.from)} height={y1 - y0} fill="rgba(230,246,245,0.05)" stroke="rgba(230,246,245,0.18)" strokeDasharray="8 8" />
          {band.label && (
            <text x={(sx(band.from) + sx(band.to)) / 2} y={y0 + 40} textAnchor="middle" fill={colours.text.muted} fontFamily={fonts.sans} fontWeight={600} fontSize={type.axis}>
              {band.label}
            </text>
          )}
        </g>
      )}

      <g opacity={axesT}>
        <line x1={x0} y1={y1} x2={x1 + 20} y2={y1} stroke={axis} strokeWidth={stroke.axis} />
        <line x1={x0} y1={y1} x2={x0} y2={y0 - 20} stroke={axis} strokeWidth={stroke.axis} />
        {xTicks.map((t) => (
          <text key={t} x={sx(t)} y={y1 + 42} textAnchor="middle" fill={colours.text.muted} fontFamily={fonts.mono} fontSize={type.axis}>
            {t}
          </text>
        ))}
        {xLabel && (
          <text x={(x0 + x1) / 2} y={y1 + 92} textAnchor="middle" fill={colours.text.muted} fontFamily={fonts.sans} fontWeight={600} fontSize={type.axis}>
            {xLabel}
          </text>
        )}
        {yLabel && (
          <text x={x0 - 10} y={y0 - 36} fill={colours.text.muted} fontFamily={fonts.sans} fontWeight={600} fontSize={type.axis}>
            {yLabel}
          </text>
        )}
      </g>

      {series.map((s, si) => {
        const colour = s.colour ?? colours.accent.signal;
        const pts = s.points.map((p) => [sx(p[0]), sy(p[1])] as const);
        const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
        const total = seg.reduce((a, b) => a + b, 0);
        let remaining = total * Math.min(1, Math.max(0, draw));
        const drawn: (readonly [number, number])[] = [pts[0]];
        const reached: boolean[] = [draw > 0];
        seg.forEach((len, i) => {
          if (remaining <= 0) {
            reached.push(false);
            return;
          }
          const f = Math.min(1, remaining / len);
          drawn.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]);
          reached.push(f >= 1);
          remaining -= len;
        });
        return (
          <g key={si}>
            {drawn.length > 1 && (
              <>
                <polyline points={drawn.map((p) => p.join(",")).join(" ")} fill="none" stroke={withAlpha(colour, 0.25)} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
                <polyline points={drawn.map((p) => p.join(",")).join(" ")} fill="none" stroke={colour} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
              </>
            )}
            {pts.map(([x, y], i) =>
              reached[i] ? (
                <g key={i}>
                  <circle cx={x} cy={y} r={26} fill="url(#lc-halo)" opacity={0.6} />
                  <circle cx={x} cy={y} r={11} fill={colours.bg.base} stroke={colour} strokeWidth={5} />
                </g>
              ) : null
            )}
            {s.label && draw >= 0.999 && (
              <text x={pts[pts.length - 1][0] - 4} y={pts[pts.length - 1][1] + (si % 2 ? 46 : -26)} textAnchor="end" fill={colour}
                fontFamily={fonts.sans} fontWeight={700} fontSize={type.axis}>{s.label}</text>
            )}
            {highlightX !== null && highlightT > 0 && (highlightSeries === null || highlightSeries === si) && (() => {
              const p = s.points.find((q) => q[0] === highlightX);
              if (!p) return null;
              const [hx, hy] = [sx(p[0]), sy(p[1])];
              return (
                <g opacity={highlightT}>
                  <circle cx={hx} cy={hy} r={22 + 10 * highlightT} fill="none" stroke={colours.text.warm} strokeWidth={4} />
                  {highlightLabel && (
                    <g>
                      <line x1={hx + 24} y1={hy - 24} x2={hx + 80} y2={hy - 110} stroke={colours.text.warm} strokeWidth={3} />
                      <text x={hx + 90} y={hy - 116} fill={colours.text.warm} fontFamily={fonts.sans} fontWeight={800} fontSize={type.body}>
                        {highlightLabel}
                      </text>
                    </g>
                  )}
                </g>
              );
            })()}
          </g>
        );
      })}
    </svg>
  );
};
