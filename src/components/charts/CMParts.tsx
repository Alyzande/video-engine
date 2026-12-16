import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { shapePath } from "../markers/Marker";
import { clamp01, lerp } from "./scale";

const fs = type.minimum;
const RIGHT = series[0].colour; // correct: aqua
const WRONG = series[1].colour; // mistakes: coral

/**
 * A confusion matrix: rows = true class, columns = predicted class.
 * - `fillT` counts every cell up from 0; `diagT` outlines the diagonal (correct answers).
 * - `cellT` with `cell` [row, col], `rowT` with `row`, `colT` with `col` light one cell, row or column
 *   and dim the rest; `recallT` / `precisionT` show recall per row (right) and precision per column (below).
 * - `normT` switches from counts (shaded by count) to row percentages (shaded by share of the row).
 */
export const ConfusionMatrix: React.FC<{
  width: number;
  height: number;
  counts: readonly (readonly number[])[];
  rowPct?: readonly (readonly number[])[];
  labels: readonly string[];
  axes: { truth: string; predicted: string; recall: string; precision: string };
  fillT?: number;
  diagT?: number;
  cell?: readonly number[];
  cellT?: number;
  row?: number;
  rowT?: number;
  col?: number;
  colT?: number;
  recallT?: number;
  precisionT?: number;
  normT?: number;
  lang?: string;
}> = ({ width, height, counts, rowPct, labels, axes, fillT = 1, diagT = 0, cell = [0, 0], cellT = 0, row = 0, rowT = 0, col = 0, colT = 0, recallT = 0, precisionT = 0, normT = 0, lang = "en" }) => {
  const K = counts.length;
  const left = 196, top = 180, recallW = 140, precH = 70;
  const cw = (width - left - recallW - 20) / K;
  const ch = (height - top - precH - 20) / K;
  const max = Math.max(...counts.flat());
  const nt = clamp01(normT);
  const rowSum = counts.map((r) => r.reduce((a, b) => a + b, 0));
  const colSum = counts[0].map((_, j) => counts.reduce((a, r) => a + r[j], 0));
  const pct = rowPct ?? counts.map((r, i) => r.map((v) => v / rowSum[i]));
  const lit = (i: number, j: number) => {
    let w = 1;
    if (cellT > 0) w = Math.min(w, i === cell[0] && j === cell[1] ? 1 : 1 - 0.7 * clamp01(cellT));
    if (rowT > 0) w = Math.min(w, i === row ? 1 : 1 - 0.7 * clamp01(rowT));
    if (colT > 0) w = Math.min(w, j === col ? 1 : 1 - 0.7 * clamp01(colT));
    return w;
  };
  const ft = clamp01(fillT);
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      <g fontFamily={fonts.mono} fontWeight={700} fontSize={fs}>
        <text x={left + (K * cw) / 2} y={top - 76} textAnchor="middle" fill={colours.text.warm} letterSpacing="0.08em">{axes.predicted} →</text>
        <text x={24} y={top - 30} fill={colours.text.warm} letterSpacing="0.08em">{axes.truth} ↓</text>
        {labels.map((l, j) => (
          <text key={`c${j}`} x={left + j * cw + cw / 2} y={top - 22} textAnchor="middle" fill={colours.text.primary} opacity={colT > 0 && j !== col ? 1 - 0.6 * colT : 1}>{l}</text>
        ))}
        {labels.map((l, i) => (
          <text key={`r${i}`} x={left - 18} y={top + i * ch + ch / 2 + 9} textAnchor="end" fill={colours.text.primary} opacity={rowT > 0 && i !== row ? 1 - 0.6 * rowT : 1}>{l}</text>
        ))}
      </g>
      {counts.map((r, i) =>
        r.map((v, j) => {
          const diag = i === j;
          const share = lerp(v / max, pct[i][j], nt);
          const c = diag ? RIGHT : WRONG;
          const x = left + j * cw, y = top + i * ch;
          const shown = Math.round(v * ft);
          const w = lit(i, j);
          const hi = cellT > 0 && i === cell[0] && j === cell[1];
          return (
            <g key={`${i}-${j}`} opacity={w}>
              <rect x={x + 4} y={y + 4} width={cw - 8} height={ch - 8} rx={12}
                fill={v === 0 ? withAlpha(colours.text.primary, 0.03) : withAlpha(c, 0.08 + 0.62 * Math.sqrt(share) * ft)}
                stroke={hi ? colours.accent.signal : diag && diagT > 0 ? withAlpha(RIGHT, clamp01(diagT)) : withAlpha(colours.text.primary, 0.12)}
                strokeWidth={hi ? 5 : diag && diagT > 0 ? 4 : 1.5} />
              <g fontFamily={fonts.mono} fontWeight={700} textAnchor="middle" fill={colours.text.primary}>
                <text x={x + cw / 2} y={y + ch / 2 + 12} fontSize={fs + 8} opacity={1 - nt}>{formatNumber(shown, "int", lang)}</text>
                <text x={x + cw / 2} y={y + ch / 2 + 12} fontSize={fs + 4} opacity={nt}>{formatNumber(pct[i][j], "percent0", lang)}</text>
              </g>
            </g>
          );
        })
      )}
      {recallT > 0 && (
        <g fontFamily={fonts.mono} fontWeight={700} opacity={clamp01(recallT)}>
          <text x={left + K * cw + recallW / 2 + 10} y={top - 22} textAnchor="middle" fontSize={fs} fill={series[3].colour}>{axes.recall}</text>
          {counts.map((r, i) => (
            <text key={i} x={left + K * cw + recallW / 2 + 10} y={top + i * ch + ch / 2 + 11} textAnchor="middle" fontSize={fs + 4}
              fill={series[3].colour} opacity={rowT > 0 && i !== row ? 1 - 0.7 * rowT : 1}>
              {formatNumber(rowSum[i] ? r[i] / rowSum[i] : 0, "percent0", lang)}
            </text>
          ))}
        </g>
      )}
      {precisionT > 0 && (
        <g fontFamily={fonts.mono} fontWeight={700} opacity={clamp01(precisionT)}>
          <text x={left - 18} y={top + K * ch + precH / 2 + 12} textAnchor="end" fontSize={fs} fill={colours.accent.signal}>{axes.precision}</text>
          {colSum.map((s, j) => (
            <text key={j} x={left + j * cw + cw / 2} y={top + K * ch + precH / 2 + 14} textAnchor="middle" fontSize={fs + 4}
              fill={colours.accent.signal} opacity={colT > 0 && j !== col ? 1 - 0.7 * colT : 1}>
              {s ? formatNumber(counts[j][j] / s, "percent0", lang) : "–"}
            </text>
          ))}
        </g>
      )}
    </svg>
  );
};

/** A grid of camera-trap photos: empty frames dark, animals as shapes. `emptyT` highlights the empty frames. */
export const PhotoGrid: React.FC<{
  width: number;
  height: number;
  tiles: readonly number[];
  labels: readonly string[];
  emptyClass?: number;
  reveal?: number;
  emptyT?: number;
}> = ({ width, height, tiles, labels, emptyClass = 3, reveal = 1, emptyT = 0 }) => {
  const cols = 10, rows = Math.ceil(tiles.length / cols);
  const top = 150, gap = 8;
  const tw = (width - 80 - gap * (cols - 1)) / cols;
  const th = Math.min(tw * 0.72, (height - top - 30 - gap * (rows - 1)) / rows);
  const x0 = (width - (cols * tw + gap * (cols - 1))) / 2;
  const cls = [series[1], series[2], series[3]]; // fox coral triangle, badger dusk square, hedgehog peach diamond
  const et = clamp01(emptyT);
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      <g fontFamily={fonts.mono} fontWeight={700} fontSize={fs} opacity={clamp01(reveal * 3)}>
        {labels.map((l, k) => {
          const x = 40 + k * ((width - 80) / labels.length);
          const isEmpty = k === emptyClass;
          return (
            <g key={k} transform={`translate(${x}, 100)`}>
              {isEmpty ? <rect x={-12} y={-12} width={24} height={24} rx={4} fill="none" stroke={et > 0 ? colours.accent.signal : colours.text.muted} strokeWidth={2} strokeDasharray="4 3" />
                : <path d={shapePath(cls[k].shape, 11)} fill={cls[k].colour} />}
              <text x={22} y={9} fill={isEmpty ? (et > 0 ? colours.accent.signal : colours.text.muted) : cls[k].colour}>{l}</text>
            </g>
          );
        })}
      </g>
      {tiles.map((c, i) => {
        const r = Math.floor(i / cols), k = i % cols;
        const x = x0 + k * (tw + gap), y = top + r * (th + gap);
        const t = clamp01(reveal * 2 - (i / tiles.length));
        const isEmpty = c === emptyClass;
        return (
          <g key={i} opacity={t * (isEmpty ? 1 : 1 - 0.5 * et)}>
            <rect x={x} y={y} width={tw} height={th} rx={6} fill={isEmpty ? withAlpha(et > 0 ? colours.accent.signal : colours.text.primary, 0.04 + 0.12 * et) : withAlpha(cls[c].colour, 0.14)}
              stroke={isEmpty ? withAlpha(et > 0 ? colours.accent.signal : colours.text.primary, 0.18 + 0.5 * et) : cls[c].colour} strokeWidth={isEmpty ? 1.5 : 2.5} />
            {!isEmpty && <path d={shapePath(cls[c].shape, Math.min(tw, th) * 0.24)} transform={`translate(${x + tw / 2}, ${y + th / 2})`} fill={cls[c].colour} />}
          </g>
        );
      })}
    </svg>
  );
};
