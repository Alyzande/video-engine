import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { clamp01 } from "./scale";

/**
 * A small image drawn cell by cell from a flat array (row-major). "ink": 0..max as dark → bright;
 * "diverging": negative coral, positive aqua, strength by |value| / max|value|.
 */
export const PixelImage: React.FC<{
  width: number;
  height: number;
  values: readonly number[];
  cols?: number;
  mode?: "ink" | "diverging";
  max?: number;
  reveal?: number;
  title?: string;
  caption?: string;
  /** Size of the image square in px (default: fits). */
  size?: number;
}> = ({ width, height, values, cols = 8, mode = "ink", max, reveal = 1, title, caption, size }) => {
  const rows = Math.ceil(values.length / cols);
  const top = title ? 64 : 16;
  const bottom = caption ? 64 : 16;
  const side = size ?? Math.min(width - 40, height - top - bottom);
  const cell = side / Math.max(cols, rows);
  const x0 = (width - cell * cols) / 2;
  const y0 = top + (height - top - bottom - cell * rows) / 2;
  const m = max ?? Math.max(...values.map((v) => Math.abs(v)), 1e-9);
  const fs = type.minimum;
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      {title && (
        <text x={width / 2} y={top - 22} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={fs} letterSpacing="0.06em" fill={colours.text.warm} opacity={clamp01(reveal * 2)}>
          {title}
        </text>
      )}
      {values.map((val, i) => {
        const r = Math.floor(i / cols), c = i % cols;
        const t = clamp01(reveal * 1.6 - (i / values.length) * 0.6);
        if (t <= 0) return null;
        const k = Math.min(1, Math.abs(val) / m);
        const fill = mode === "ink" ? withAlpha(series[0].colour, 0.06 + 0.94 * k) : withAlpha(val >= 0 ? series[0].colour : series[1].colour, 0.06 + 0.94 * k);
        return <rect key={i} x={x0 + c * cell + 1.5} y={y0 + r * cell + 1.5} width={cell - 3} height={cell - 3} rx={3} fill={fill} opacity={t} />;
      })}
      <rect x={x0} y={y0} width={cell * cols} height={cell * rows} fill="none" stroke={withAlpha(colours.text.muted, 0.5)} strokeWidth={2} rx={4} opacity={clamp01(reveal * 2)} />
      {caption && (
        <text x={width / 2} y={y0 + cell * rows + 44} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted} opacity={clamp01(reveal * 2)}>
          {caption}
        </text>
      )}
    </svg>
  );
};
