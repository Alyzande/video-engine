import React from "react";
import { mixColour, withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { clamp01, lerp } from "./scale";

/** 0 = train, 1 = validation, 2 = test. */
type Split = number;
type Col = "signup" | "plan" | "spend" | "closed" | "left";
const COLS: readonly Col[] = ["signup", "plan", "spend", "closed", "left"];
const SPLIT_COLOUR = [series[0].colour, series[3].colour, series[1].colour];
const NEUTRAL = "#C9DCDB";

type Rect = { x: number; y: number; w: number; h: number };

/**
 * A small customer table (rows in signup order) that can colour rows by split, slide them into
 * train / validation / test piles, lock the test pile, show a leak dripping from test into train,
 * and spotlight one column. Every row's geometry is a blend of its table slot and its pile slot,
 * so the same element carries a scene from "table" to "piles" and back.
 */
export const DataTable: React.FC<{
  width: number;
  height: number;
  rows: { signup: readonly string[]; plan: readonly number[]; spend: readonly number[]; left: readonly number[]; closed: readonly (string | null)[] };
  assign: readonly Split[];
  prevAssign?: readonly Split[] | null;
  /** 0..1 blend prevAssign → assign (colours and pile slots), staggered by row. */
  assignT?: number;
  reveal?: number;
  /** 0..1 tints rows by split while still in the table. */
  colourT?: number;
  /** 0 = table, 1 = piles. */
  pileT?: number;
  lockT?: number;
  dripT?: number;
  /** 0..1 tints the training pile with the test colour (contaminated). */
  contamT?: number;
  column?: Col | null;
  columnT?: number;
  headers: Record<Col, string>;
  planNames: readonly string[];
  yesNo: readonly [string, string];
  pileLabels: readonly string[];
  lang?: string;
  /** Currency around the spend figures (e.g. "£" / "" or "" / " €"). */
  prefix?: string;
  suffix?: string;
  /** Spend that fills the bar (scales with the currency's amounts). */
  spendMax?: number;
}> = ({
  width, height, rows, assign, prevAssign = null, assignT = 1, reveal = 1, colourT = 0, pileT = 0, lockT = 0, dripT = 0, contamT = 0,
  column = null, columnT = 0, headers, planNames, yesNo, pileLabels, lang = "en", prefix = "£", suffix = "", spendMax = 90,
}) => {
  const n = assign.length;
  const prev = prevAssign ?? assign;
  const month = new Intl.DateTimeFormat(lang, { month: "short", year: "numeric", timeZone: "UTC" });
  // Russian adds " г." (year) after the year: dropped, to fit the column.
  const fmtMonth = (s: string) => month.format(Date.UTC(Number(s.slice(0, 4)), Number(s.slice(5, 7)) - 1, 1)).replace(/\s*г\.$/, "");
  const fs = type.minimum;
  const money = (v: number) => `${prefix}${v}${suffix}`;
  // The bar starts after the widest spend label (monospace: about 0.6 em a character).
  const barX = Math.max(74, Math.ceil(Math.max(...rows.spend.map((v) => money(v).length)) * fs * 0.6) + 14);

  // Table geometry.
  const side = 22;
  const headY = 58;
  const top = 84;
  const pitch = (height - top - 14) / n;
  const rowH = pitch - 5;
  const colX: Record<Col, [number, number]> = { signup: [side, 196], plan: [210, 318], spend: [332, 540], closed: [556, 760], left: [776, width - side] };

  // Pile geometry for one assignment.
  const pileLayout = (a: readonly Split[]) => {
    const groups = [0, 1, 2].filter((g) => a.includes(g));
    const pw = Math.min(250, (width - 60 - 40 * (groups.length - 1)) / groups.length);
    const gap = (width - pw * groups.length) / (groups.length + 1);
    const slot = new Map<number, Rect>();
    const pileX: Record<number, number> = {};
    const count: Record<number, number> = { 0: 0, 1: 0, 2: 0 };
    groups.forEach((g, k) => (pileX[g] = gap + k * (pw + gap)));
    for (let i = 0; i < n; i++) {
      const g = a[i];
      const j = count[g]++;
      slot.set(i, { x: pileX[g], y: 104 + j * 30, w: pw, h: 24 });
    }
    return { slot, pileX, pw, count };
  };
  const L0 = pileLayout(prev);
  const L1 = pileLayout(assign);
  const blendRect = (a: Rect, b: Rect, t: number): Rect => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t), h: lerp(a.h, b.h, t) });
  const rowT = (i: number) => clamp01((assignT - (i / n) * 0.35) / 0.65);

  const pt = clamp01(pileT);
  const cellOp = clamp01(1 - pt * 2.2);
  const colHi = (c: Col) => (column ? (c === column ? 1 : 1 - 0.65 * columnT) : 1);

  // Pile label positions and presence (blend of layouts).
  const pileInfo = [0, 1, 2].map((g) => {
    const in0 = g in L0.pileX, in1 = g in L1.pileX;
    const x0 = in0 ? L0.pileX[g] : L1.pileX[g], x1 = in1 ? L1.pileX[g] : L0.pileX[g];
    const t = clamp01(assignT);
    return { g, x: lerp(x0, x1, t), w: lerp(in0 ? L0.pw : L1.pw, in1 ? L1.pw : L0.pw, t), op: lerp(in0 ? 1 : 0, in1 ? 1 : 0, t), count: Math.round(lerp(L0.count[g], L1.count[g], t)) };
  });

  const testPile = pileInfo[2];
  const trainPile = pileInfo[0];
  const contam = clamp01(contamT);

  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      {/* Column headers */}
      {cellOp > 0 && (
        <g opacity={cellOp * clamp01(reveal * 3)} fontFamily={fonts.mono} fontSize={fs} fontWeight={700} letterSpacing="0.04em">
          {COLS.map((c) => (
            <text key={c} x={colX[c][0] + 4} y={headY} fill={c === column ? mixColour(colours.text.muted, colours.accent.signal, columnT) : colours.text.muted} opacity={colHi(c)}>
              {headers[c]}
            </text>
          ))}
          {column && columnT > 0 && (
            <rect x={colX[column][0] - 8} y={headY - 34} width={colX[column][1] - colX[column][0] + 12} height={height - headY + 22} rx={12}
              fill={withAlpha(colours.accent.signal, 0.07 * columnT)} stroke={withAlpha(colours.accent.signal, 0.85 * columnT)} strokeWidth={3} />
          )}
        </g>
      )}

      {/* Pile labels */}
      {pt > 0 &&
        pileInfo.map((p) =>
          p.op > 0 ? (
            <g key={p.g} opacity={p.op * pt}>
              <text x={p.x + p.w / 2} y={58} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={fs + 2} letterSpacing="0.08em" fill={SPLIT_COLOUR[p.g]}>
                {pileLabels[p.g]} · {p.count}
              </text>
              <line x1={p.x} x2={p.x + p.w} y1={78} y2={78} stroke={withAlpha(SPLIT_COLOUR[p.g], 0.6)} strokeWidth={2.5} />
            </g>
          ) : null,
        )}

      {/* Rows */}
      {Array.from({ length: n }, (_, i) => {
        const t = clamp01(reveal * 1.5 - (i / n) * 0.5);
        if (t <= 0) return null;
        const table: Rect = { x: side - 8, y: top + i * pitch, w: width - 2 * side + 16, h: rowH };
        const st = rowT(i);
        const pile = blendRect(L0.slot.get(i)!, L1.slot.get(i)!, st);
        const r = blendRect(table, pile, pt);
        const sc = mixColour(SPLIT_COLOUR[prev[i]], SPLIT_COLOUR[assign[i]], st);
        const tint = Math.max(colourT, pt);
        let fillC = mixColour(NEUTRAL, sc, tint);
        if (assign[i] === 0 && contam > 0) fillC = mixColour(fillC, SPLIT_COLOUR[2], contam * 0.55);
        const cy = r.y + r.h / 2 + fs * 0.35;
        const spendW = ((colX.spend[1] - colX.spend[0] - barX - 4) * rows.spend[i]) / spendMax;
        return (
          <g key={i} opacity={t}>
            <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={8} fill={withAlpha(fillC, 0.1 + 0.25 * pt)} stroke={withAlpha(fillC, 0.35 + 0.4 * tint)} strokeWidth={2} />
            <rect x={r.x} y={r.y} width={6 + 4 * tint} height={r.h} rx={3} fill={withAlpha(fillC, 0.4 + 0.6 * tint)} />
            {cellOp > 0 && (
              <g opacity={cellOp} fontFamily={fonts.mono} fontSize={fs}>
                <text x={colX.signup[0] + 10} y={cy} fill={colours.text.primary} opacity={colHi("signup")}>{fmtMonth(rows.signup[i])}</text>
                <text x={colX.plan[0] + 4} y={cy} fill={colours.text.warm} opacity={colHi("plan")}>{planNames[rows.plan[i]]}</text>
                <g opacity={colHi("spend")}>
                  <rect x={colX.spend[0] + barX} y={r.y + r.h * 0.3} width={spendW} height={r.h * 0.4} rx={4} fill={withAlpha(series[2].colour, 0.7)} />
                  <text x={colX.spend[0] + 4} y={cy} fill={colours.text.warm}>{money(rows.spend[i])}</text>
                </g>
                <text x={colX.closed[0] + 4} y={cy} fill={rows.closed[i] ? series[1].colour : colours.text.muted} fontWeight={rows.closed[i] ? 700 : 400} opacity={colHi("closed")}>
                  {rows.closed[i] ? fmtMonth(rows.closed[i]!) : "—"}
                </text>
                <text x={colX.left[0] + 4} y={cy} fill={rows.left[i] ? series[1].colour : colours.text.muted} fontWeight={rows.left[i] ? 700 : 400}
                  opacity={column === "closed" ? 1 : colHi("left")}>
                  {rows.left[i] ? yesNo[0] : yesNo[1]}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Lock on the test pile */}
      {lockT > 0 && testPile.op > 0 && (() => {
        const lx = testPile.x + testPile.w / 2;
        const ly = 104 + testPile.count * 30 + 70;
        const k = 0.6 + 0.4 * clamp01(lockT);
        return (
          <g opacity={clamp01(lockT) * testPile.op} transform={`translate(${lx} ${ly}) scale(${k})`}>
            <path d="M -22 -8 L -22 -26 A 22 22 0 0 1 22 -26 L 22 -8" fill="none" stroke={SPLIT_COLOUR[2]} strokeWidth={7} strokeLinecap="round" />
            <rect x={-34} y={-10} width={68} height={52} rx={10} fill={SPLIT_COLOUR[2]} />
            <circle cx={0} cy={12} r={7} fill="#061A1C" />
            <rect x={-3} y={12} width={6} height={16} rx={3} fill="#061A1C" />
          </g>
        );
      })()}

      {/* Drip: a drop leaves the test pile and lands in the training pile. */}
      {dripT > 0 && testPile.op > 0 && (() => {
        const d = clamp01(dripT);
        const x0 = testPile.x + 12, y0 = 104 + 12;
        const x1 = trainPile.x + trainPile.w - 12, y1 = 104 + Math.max(1, trainPile.count) * 30 * 0.5;
        // Arc over the gap between the piles.
        const mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 40;
        const bez = (a: number, b: number, c: number, s: number) => (1 - s) * (1 - s) * a + 2 * (1 - s) * s * b + s * s * c;
        const pts = Array.from({ length: 30 }, (_, k) => { const s = (k / 29) * d; return [bez(x0, mx, x1, s), bez(y0, my, y1, s)]; });
        const [hx, hy] = pts[pts.length - 1];
        return (
          <g>
            <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={withAlpha(SPLIT_COLOUR[2], 0.6)} strokeWidth={4} strokeDasharray="3 10" strokeLinecap="round" />
            <path d={`M ${hx} ${hy - 22} C ${hx + 14} ${hy - 4}, ${hx + 14} ${hy + 12}, ${hx} ${hy + 12} C ${hx - 14} ${hy + 12}, ${hx - 14} ${hy - 4}, ${hx} ${hy - 22} Z`}
              fill={SPLIT_COLOUR[2]} opacity={d < 1 ? 1 : 1 - contam} />
          </g>
        );
      })()}
    </svg>
  );
};
