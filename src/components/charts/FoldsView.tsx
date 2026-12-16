import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01 } from "./scale";

/**
 * Rows of a dataset as horizontal strips, one strip per split, fold round or time round. Each row is a
 * string with one character per data row: T = train, V = test, L = locked final test, c / r = a
 * class (cancelled / renewed), "." = not used. Runs of the same role are drawn as one bar.
 * - `reveal` brings rows in one by one; `scoreT` shows each row's score at the right.
 * - `active` (row index, fractional = moving) highlights one row and dims the rest, with `activeT`.
 * - Locked cells are drawn as one box across all rows with a padlock; `unlockT` opens it and shows
 *   `finalScore`.
 */
export const FoldsView: React.FC<{
  width: number;
  height: number;
  rows: readonly string[];
  rowLabel: string;
  scores?: readonly number[];
  rowNotes?: readonly string[];
  legend?: Record<string, string>;
  top?: number;
  reveal?: number;
  scoreT?: number;
  active?: number;
  activeT?: number;
  lockT?: number;
  unlockT?: number;
  finalScore?: number;
  finalLabel?: string;
  lang?: string;
}> = ({ width, height, rows, rowLabel, scores = [], rowNotes = [], legend, top = 120, reveal = 1, scoreT = 0, active = 0, activeT = 0, lockT = 0, unlockT = 0, finalScore = 0, finalLabel = "", lang = "en" }) => {
  const fs = type.minimum;
  const left = 150, right = scores.length || rowNotes.length ? 130 : 40;
  const n = rows[0]?.length ?? 1;
  const cw = (width - left - right) / n;
  const avail = height - top - 30;
  const rowH = Math.min(84, avail / rows.length);
  const barH = Math.min(44, rowH * 0.62);
  const fill: Record<string, string> = {
    T: withAlpha(series[0].colour, 0.32),
    V: series[3].colour,
    L: withAlpha(colours.accent.signal, 0.18),
    c: series[1].colour,
    r: series[0].colour,
  };
  const legendCol: Record<string, string> = { T: withAlpha(series[0].colour, 0.6), V: series[3].colour, L: colours.accent.signal, c: series[1].colour, r: series[0].colour };
  const runs = (s: string) => {
    const out: { role: string; a: number; b: number }[] = [];
    for (let i = 0; i < s.length; ) {
      let j = i;
      while (j < s.length && s[j] === s[i]) j++;
      out.push({ role: s[i], a: i, b: j });
      i = j;
    }
    return out;
  };
  const nL = (rows[0].match(/^L*/)?.[0].length ?? 0);
  const at = clamp01(activeT);
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      {legend && (
        <g fontFamily={fonts.mono} fontWeight={700} fontSize={fs} opacity={clamp01(reveal * 4)}>
          {Object.entries(legend).map(([k, label], i, all) => {
            const span = (width - 80) / all.length;
            const x = 40 + i * span;
            return (
              <g key={k} transform={`translate(${x}, ${top - 52})`}>
                <rect width={34} height={24} rx={5} fill={fill[k]} stroke={legendCol[k]} strokeWidth={2} />
                <text x={46} y={20} fill={legendCol[k]}>{label}</text>
              </g>
            );
          })}
        </g>
      )}
      {rows.map((row, i) => {
        const t = clamp01(reveal * (rows.length + 1) - i);
        if (t <= 0) return null;
        const y = top + i * rowH + (rowH - barH) / 2;
        const isActive = Math.abs(active - i) < 0.5;
        const dim = at > 0 && !isActive ? 0.35 : 1;
        const st = clamp01(scoreT * (rows.length + 1) - i);
        return (
          <g key={i} opacity={t * (1 - (1 - dim) * at)}>
            <text x={left - 18} y={y + barH / 2 + 9} textAnchor="end" fontFamily={fonts.mono} fontWeight={700} fontSize={fs}
              fill={isActive && at > 0 ? colours.accent.signal : colours.text.warm}>{`${rowLabel} ${i + 1}`}</text>
            {runs(row).map((r, k) =>
              r.role === "." || r.role === "L" ? null : (
                <rect key={k} x={left + r.a * cw + 1} y={y} width={Math.max(1, (r.b - r.a) * cw - 2)} height={barH} rx={6} fill={fill[r.role]} />
              )
            )}
            {isActive && at > 0 && (
              <rect x={left - 6} y={y - 6} width={width - left - right + 12} height={barH + 12} rx={10} fill="none" stroke={colours.accent.signal} strokeWidth={3} opacity={at} />
            )}
            {st > 0 && scores[i] !== undefined && (
              <text x={width - 24} y={y + barH / 2 + 10} textAnchor="end" fontFamily={fonts.mono} fontWeight={700} fontSize={fs + 4} fill={series[3].colour} opacity={st}>
                {formatNumber(scores[i], "percent0", lang)}
              </text>
            )}
            {st > 0 && rowNotes[i] && (
              <text x={width - 24} y={y + barH / 2 + 10} textAnchor="end" fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={colours.text.muted} opacity={st}>{rowNotes[i]}</text>
            )}
          </g>
        );
      })}
      {nL > 0 && lockT > 0 && (() => {
        const x0 = left + 1, w = nL * cw - 8;
        const y0 = top + (rowH - barH) / 2 - 10, h = rows.length * rowH - (rowH - barH) + 20;
        const u = clamp01(unlockT);
        const cx = x0 + w / 2, cy = y0 + h / 2;
        return (
          <g opacity={clamp01(lockT)}>
            <rect x={x0} y={y0} width={w} height={h} rx={12} fill={withAlpha(colours.accent.signal, 0.1 + 0.12 * u)} stroke={colours.accent.signal} strokeWidth={3} strokeDasharray={u > 0 ? "" : "12 8"} />
            <g transform={`translate(${cx}, ${cy - 20})`} stroke={colours.accent.signal} strokeWidth={5} fill="none">
              <path d={`M -16 0 V -16 A 16 16 0 0 1 16 -16 V ${-u * 18}`} transform={`translate(0, ${-u * 14})`} strokeLinecap="round" />
              <rect x={-26} y={0} width={52} height={40} rx={8} fill={colours.bg.raised} />
            </g>
            {u > 0 && (
              <text x={cx} y={cy + 66} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={fs + 4} fill={colours.accent.signal} opacity={u}>
                {formatNumber(finalScore, "percent0", lang)}
              </text>
            )}
            {finalLabel && (
              <text x={cx} y={y0 - 14} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={colours.accent.signal}>{finalLabel}</text>
            )}
          </g>
        );
      })()}
    </svg>
  );
};
