import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";

export type Bar = { label: string; value: number; colour?: string };

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const colourOf = (c?: string) => series.find((s) => s.name === c)?.colour ?? c ?? series[0].colour;

/**
 * Horizontal bars on a common scale (the first bar, or `max`, is full width).
 * `show: "share"` labels each bar as a percentage of the first; "value" shows the number.
 * `reveal` grows bars one after another.
 */
export const BarCompare: React.FC<{
  bars: readonly Bar[];
  width: number;
  height: number;
  reveal?: number;
  max?: number;
  show?: "share" | "value" | "percent";
  lang?: string;
  /** Number format for show "value". */
  format?: string;
}> = ({ bars, width, height, reveal = 1, max, show = "share", lang = "en", format = "int" }) => {
  const side = 64;
  const full = max ?? bars[0]?.value ?? 1;
  const n = bars.length;
  const rowH = Math.min(220, (height - 80) / n);
  const barH = 78;
  const top = (height - rowH * n) / 2;
  const trackW = width - side * 2;
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      {bars.map((b, i) => {
        const t = n <= 1 ? clamp01(reveal) : clamp01((reveal - (0.5 * i) / (n - 1)) / 0.5);
        const c = colourOf(b.colour);
        const y = top + i * rowH;
        const w = (trackW * b.value) / full;
        const label = show === "share" ? formatNumber(b.value / bars[0].value, "percent0", lang) : show === "percent" ? formatNumber(b.value, "percent0", lang) : formatNumber(b.value, format, lang);
        return (
          <g key={i} opacity={0.25 + 0.75 * Math.min(1, t * 3)}>
            <text x={side} y={y + 40} fill={colours.text.warm} fontFamily={fonts.sans} fontWeight={700} fontSize={type.body - 6}>
              {b.label}
            </text>
            <rect x={side} y={y + 64} width={trackW} height={barH} rx={12} fill="rgba(230,246,245,0.05)" stroke="rgba(230,246,245,0.18)" strokeWidth={2} />
            <rect x={side} y={y + 64} width={w * t} height={barH} rx={12} fill={withAlpha(c, 0.85)} />
            <text x={side + Math.max(w * t - 20, 120)} y={y + 64 + barH / 2 + 13} textAnchor="end" fill="#061A1C" fontFamily={fonts.mono} fontWeight={700} fontSize={type.hud} opacity={t >= 1 ? 1 : 0}>
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
