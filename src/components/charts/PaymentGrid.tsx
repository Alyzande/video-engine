import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { clamp01, lerp } from "./scale";

type Outcome = "tp" | "fp" | "fn" | "tn";

/**
 * N items (e.g. payments) in a grid that sorts into a confusion matrix: columns = actual class
 * (positive, negative), rows = prediction (flagged, not flagged). Layout is computed from the index
 * lists, so every icon lands in the cell its own outcome puts it in.
 */
export const PaymentGrid: React.FC<{
  width: number;
  height: number;
  n: number;
  positives: readonly number[];
  flagged: readonly number[];
  cols?: number;
  reveal?: number;
  sortT?: number;
  /** Highlight a row or column of the matrix: "flagged" or "positives". */
  highlight?: "flagged" | "positives" | null;
  highlightT?: number;
  /** 0..1 reveals the outcome labels in the order tp, fp, fn, tn. */
  labelsT?: number;
  labels?: Record<Outcome, string>;
  headers?: { positive: string; negative: string; flagged: string; notFlagged: string };
  /** 0..1 rings the positives in the unsorted grid. */
  ringT?: number;
}> = ({ width, height, n, positives, flagged, cols = 40, reveal = 1, sortT = 0, highlight = null, highlightT = 0, labelsT = 0, labels, headers, ringT = 0 }) => {
  const pos = new Set(positives);
  const flg = new Set(flagged);
  const outcome = (i: number): Outcome => (pos.has(i) ? (flg.has(i) ? "tp" : "fn") : flg.has(i) ? "fp" : "tn");
  const fraud = series[1].colour;
  const good = "#C9DCDB";

  // Unsorted grid.
  const rows = Math.ceil(n / cols);
  // Leave the top band free for the panel's header readouts.
  const top0 = 76;
  const pitch0 = Math.min((width - 60) / cols, (height - top0 - 30) / rows);
  const gx = (width - pitch0 * cols) / 2 + pitch0 / 2;
  const gy = top0 + (height - top0 - 30 - pitch0 * rows) / 2 + pitch0 / 2;

  // Matrix layout.
  const L = 92, T = 108, gap = 18, R = 24, B = 24;
  const colW = [190, width - L - R - gap - 190];
  const rowH = [130, height - T - B - gap - 130];
  const cell: Record<Outcome, { x: number; y: number; w: number; h: number }> = {
    tp: { x: L, y: T, w: colW[0], h: rowH[0] },
    fp: { x: L + colW[0] + gap, y: T, w: colW[1], h: rowH[0] },
    fn: { x: L, y: T + rowH[0] + gap, w: colW[0], h: rowH[1] },
    tn: { x: L + colW[0] + gap, y: T + rowH[0] + gap, w: colW[1], h: rowH[1] },
  };
  const members: Record<Outcome, number[]> = { tp: [], fp: [], fn: [], tn: [] };
  for (let i = 0; i < n; i++) members[outcome(i)].push(i);
  const labelBand = 40;
  const pitch1 = (() => {
    // Largest pitch that fits the biggest group in its cell.
    let p = 26;
    const fits = (o: Outcome) => {
      const c = cell[o];
      const cc = Math.max(1, Math.floor((c.w - 16) / p));
      const rr = Math.max(1, Math.floor((c.h - labelBand - 12) / p));
      return cc * rr >= members[o].length;
    };
    while (p > 6 && !(["tp", "fp", "fn", "tn"] as Outcome[]).every(fits)) p -= 0.25;
    return p;
  })();
  const target = new Map<number, [number, number]>();
  (Object.keys(members) as Outcome[]).forEach((o) => {
    const c = cell[o];
    const cc = Math.max(1, Math.floor((c.w - 16) / pitch1));
    members[o].forEach((i, k) => target.set(i, [c.x + 8 + pitch1 / 2 + (k % cc) * pitch1, c.y + labelBand + 6 + pitch1 / 2 + Math.floor(k / cc) * pitch1]));
  });

  const r0 = pitch0 * 0.3;
  const r1 = pitch1 * 0.32;
  const inHl = (o: Outcome) => (highlight === "flagged" ? o === "tp" || o === "fp" : highlight === "positives" ? o === "tp" || o === "fn" : true);
  const order: Outcome[] = ["tp", "fp", "fn", "tn"];
  const st = clamp01(sortT);
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      {st > 0 && (
        <g opacity={st}>
          {order.map((o) => {
            const c = cell[o];
            const dim = highlight && !inHl(o) ? 1 - 0.75 * highlightT : 1;
            const on = highlight && inHl(o) ? highlightT : 0;
            return (
              <rect key={o} x={c.x} y={c.y} width={c.w} height={c.h} rx={10} fill={withAlpha(o === "tp" || o === "fn" ? fraud : good, 0.04 + 0.05 * on)}
                stroke={on > 0 ? withAlpha(colours.accent.signal, 0.9 * on) : "rgba(230,246,245,0.18)"} strokeWidth={on > 0 ? 3 : 1.5} opacity={dim} />
            );
          })}
          {headers && (
            <g fontFamily={fonts.mono} fontSize={type.hud - 6} fill={colours.text.muted} letterSpacing="0.08em">
              <text x={L + colW[0] / 2} y={T - 18} textAnchor="middle" fill={fraud}>{headers.positive}</text>
              <text x={L + colW[0] + gap + colW[1] / 2} y={T - 18} textAnchor="middle">{headers.negative}</text>
              <text transform={`translate(${L - 22} ${T + rowH[0] / 2}) rotate(-90)`} textAnchor="middle">{headers.flagged}</text>
              <text transform={`translate(${L - 22} ${T + rowH[0] + gap + rowH[1] / 2}) rotate(-90)`} textAnchor="middle">{headers.notFlagged}</text>
            </g>
          )}
        </g>
      )}
      {Array.from({ length: n }, (_, i) => {
        const t = clamp01(reveal * 1.6 - (i / n) * 0.6);
        if (t <= 0) return null;
        const g0: [number, number] = [gx + (i % cols) * pitch0, gy + Math.floor(i / cols) * pitch0];
        const g1 = target.get(i)!;
        // Stagger the sort a little by position so the movement reads as a flow.
        const s = clamp01((st - (i / n) * 0.3) / 0.7);
        const x = lerp(g0[0], g1[0], s);
        const y = lerp(g0[1], g1[1], s);
        const r = lerp(r0, r1, s) * (0.4 + 0.6 * t);
        const o = outcome(i);
        const isPos = pos.has(i);
        const op = t * (highlight && st > 0.5 && !inHl(o) ? 1 - 0.75 * highlightT : 1);
        if (isPos) {
          const k = r * 1.5;
          return (
            <g key={i} opacity={op}>
              <path d={`M ${x} ${y - k} L ${x + k * 0.9} ${y + k * 0.6} L ${x - k * 0.9} ${y + k * 0.6} Z`} fill={fraud} />
              {ringT > 0 && <circle cx={x} cy={y} r={k * 2.1} fill="none" stroke={colours.accent.signal} strokeWidth={3} opacity={ringT * (1 - st)} />}
            </g>
          );
        }
        return <circle key={i} cx={x} cy={y} r={r} fill={good} opacity={op * 0.75} />;
      })}
      {labels && st > 0.5 &&
        order.map((o, k) => {
          const t = clamp01(labelsT * 4 - k);
          if (t <= 0) return null;
          const c = cell[o];
          return (
            <g key={o} opacity={t}>
              <text x={c.x + 12} y={c.y + 30} fontFamily={fonts.mono} fontWeight={700} fontSize={type.hud - 4} fill={o === "tp" || o === "tn" ? series[0].colour : series[3].colour}>
                {labels[o]}
              </text>
              <text x={c.x + c.w - 12} y={c.y + 30} textAnchor="end" fontFamily={fonts.mono} fontWeight={700} fontSize={type.hud - 2} fill={colours.text.primary}>
                {members[o].length}
              </text>
            </g>
          );
        })}
    </svg>
  );
};
