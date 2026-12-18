import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01, lerp } from "./scale";

const fs = type.minimum;
const AQUA = series[0].colour;
const CORAL = series[1].colour;
const DUSK = series[2].colour;
const PEACH = series[3].colour;
const LIME = series[4].colour;
const INK = colours.text.primary;

type Img = readonly (readonly number[])[];
const mono = { fontFamily: fonts.mono, fontWeight: 700, fontSize: fs } as const;
const plain = { fontFamily: fonts.mono, fontSize: fs } as const;
const pct = (v: number, lang: string) => formatNumber(v, "percent1", lang);

/** Fill for one pixel: ink (0–1 brightness) or diverging (positive lime, negative coral). */
const fill = (v: number, mode: "ink" | "div" | "pos", max: number) => {
  if (mode === "ink") return withAlpha(INK, 0.06 + 0.94 * clamp01(v / max));
  if (mode === "pos") return withAlpha(LIME, 0.05 + 0.95 * clamp01(v / max));
  return v >= 0 ? withAlpha(LIME, 0.05 + 0.95 * clamp01(v / max)) : withAlpha(CORAL, 0.05 + 0.95 * clamp01(-v / max));
};

const Grid: React.FC<{
  x: number; y: number; cell: number; img: Img; mode?: "ink" | "div" | "pos"; max?: number; lines?: number; upto?: number; opacity?: number;
}> = ({ x, y, cell, img, mode = "ink", max, lines = 0.18, upto, opacity = 1 }) => {
  const rows = img.length, cols = img[0].length;
  const m = max ?? Math.max(1e-9, ...img.flat().map((v) => Math.abs(v)));
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={cols * cell} height={rows * cell} fill={withAlpha(colours.bg.base, 0.9)} />
      {img.map((row, i) => row.map((v, j) => {
        const k = i * cols + j;
        if (upto !== undefined && k >= upto) return null;
        return <rect key={k} x={x + j * cell} y={y + i * cell} width={cell} height={cell} fill={fill(v, mode, m)} />;
      }))}
      {lines > 0 && Array.from({ length: cols + 1 }, (_, j) => (
        <line key={`v${j}`} x1={x + j * cell} x2={x + j * cell} y1={y} y2={y + rows * cell} stroke={withAlpha(colours.text.muted, lines)} strokeWidth={1} />
      ))}
      {lines > 0 && Array.from({ length: rows + 1 }, (_, i) => (
        <line key={`h${i}`} x1={x} x2={x + cols * cell} y1={y + i * cell} y2={y + i * cell} stroke={withAlpha(colours.text.muted, lines)} strokeWidth={1} />
      ))}
      <rect x={x} y={y} width={cols * cell} height={rows * cell} fill="none" stroke={withAlpha(colours.text.muted, 0.5)} strokeWidth={2} />
    </g>
  );
};

/** Ten scanned digits as record-card snippets; `gridT` draws the pixel grid and the 8 × 8 note. */
export const DigitCards: React.FC<{
  width: number;
  gallery: readonly { label: number; pixels: Img }[];
  labels: { grid: string };
  reveal?: number;
  gridT?: number;
}> = ({ width, gallery, labels, reveal = 1, gridT = 0 }) => {
  const cell = 19, side = 8 * cell, gap = (width - 5 * side) / 6;
  const gt = clamp01(gridT);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {gallery.map((g, i) => {
        const o = clamp01(reveal * gallery.length - i);
        const x = gap + (i % 5) * (side + gap), y = 120 + Math.floor(i / 5) * (side + 90);
        return (
          <g key={i} opacity={o}>
            <rect x={x - 10} y={y - 10} width={side + 20} height={side + 20} rx={10} fill={withAlpha(PEACH, 0.06)} stroke={withAlpha(PEACH, 0.35)} strokeWidth={2} />
            <Grid x={x} y={y} cell={cell} img={g.pixels} lines={0.35 * gt} />
          </g>
        );
      })}
      <text x={width / 2} y={620} textAnchor="middle" {...mono} fontSize={fs + 6} fill={PEACH} opacity={gt}>{labels.grid}</text>
    </svg>
  );
};

/**
 * The digit flattened into one long row of 64 inputs (`flatT` moves each pixel from the grid to the row); two
 * vertical neighbours are marked. `shiftT` adds the digit moved one pixel right and its row, with changed inputs outlined.
 */
export const FlattenView: React.FC<{
  width: number;
  img: Img;
  shifted: Img;
  changed: number;
  labels: { inputs: string; neighbours: string; moved: string; changed: string };
  flatT?: number;
  markT?: number;
  shiftT?: number;
  lang?: string;
}> = ({ width, img, shifted, changed, labels, flatT = 0, markT = 0, shiftT = 0, lang = "en" }) => {
  const cell = 28, gx = 70, gy = 80;
  const sc = 26, sx0 = (width - 32 * sc) / 2, sy0 = 390;
  const ft = clamp01(flatT), st = clamp01(shiftT), mt = clamp01(markT);
  const marks = [3 * 8 + 2, 4 * 8 + 2];
  const m = 1;
  const cellsFor = (im: Img, sy: number, o: number, gxx: number, outlineChanged: boolean) => im.flatMap((row, i) => row.map((v, j) => {
    const k = i * 8 + j;
    const x = lerp(gxx + j * cell, sx0 + (k % 32) * sc, ft);
    const y = lerp(gy + i * cell, sy + Math.floor(k / 32) * (sc + 6), ft);
    const s = lerp(cell, sc, ft);
    const ch = outlineChanged && Math.abs(v - img[i][j]) > 1e-9;
    return (
      <g key={k} opacity={o}>
        <rect x={x} y={y} width={s} height={s} fill={fill(v, "ink", m)} stroke={withAlpha(colours.text.muted, 0.25)} strokeWidth={1} />
        {ch && <rect x={x + 2} y={y + 2} width={s - 4} height={s - 4} fill="none" stroke={CORAL} strokeWidth={3} />}
        {!outlineChanged && marks.includes(k) && mt > 0 && <rect x={x + 1} y={y + 1} width={s - 2} height={s - 2} fill="none" stroke={LIME} strokeWidth={4} opacity={mt} />}
      </g>
    );
  }));
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {/* the digit as a grid (stays faintly once flattened) */}
      {ft > 0 && <Grid x={gx} y={gy} cell={cell} img={img} opacity={0.5} />}
      {cellsFor(img, sy0, 1, gx, false)}
      <text x={sx0} y={sy0 - 18} {...mono} fill={AQUA} opacity={ft}>{labels.inputs}</text>
      <text x={gx + 8 * cell + 30} y={gy + 3.6 * cell} {...mono} fill={LIME} opacity={mt}>
        {labels.neighbours.split("\n").map((l, i) => <tspan key={i} x={gx + 8 * cell + 30} dy={i ? 32 : 0}>{l}</tspan>)}
      </text>
      {/* the shifted digit */}
      {st > 0 && (
        <g opacity={st}>
          <Grid x={width - 70 - 8 * cell} y={gy} cell={cell} img={shifted} />
          <text x={width - 70 - 4 * cell} y={gy + 8 * cell + 36} textAnchor="middle" {...mono} fill={CORAL}>{labels.moved}</text>
          {cellsFor(shifted, sy0 + 2 * (sc + 6) + 40, 1, width - 70 - 8 * cell, true)}
          <text x={width / 2} y={sy0 + 4 * (sc + 6) + 110} textAnchor="middle" {...mono} fontSize={fs + 6} fill={CORAL}>
            {`${formatNumber(changed, "int", lang)} ${labels.changed}`}
          </text>
        </g>
      )}
    </svg>
  );
};

/**
 * A 3 × 3 filter slides across the digit (`pos` counts positions, 0–64); at each one it multiplies and adds, filling
 * the feature map. Positive responses lime, negative coral.
 */
export const FilterSlide: React.FC<{
  width: number;
  img: Img;
  filter: Img;
  map: Img;
  labels: { image: string; filter: string; map: string; sum: string };
  pos?: number;
  filterT?: number;
  lang?: string;
}> = ({ width, img, filter, map, labels, pos = 0, filterT = 1, lang = "en" }) => {
  const cell = 46, ix = 34, iy = 96, mx = width - 34 - 8 * cell;
  const p = Math.max(0, Math.min(63.999, pos));
  const k = Math.floor(p);
  const r = Math.floor(k / 8), c = k % 8;
  const shown = pos >= 64 ? 64 : k + (pos > 0 ? 1 : 0);
  const cur = map[r][c];
  const mmax = Math.max(...map.flat().map(Math.abs));
  const fx = ix + 2.5 * cell, fy = iy + 8 * cell + 70, fc = 40;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={ix} y={iy - 22} {...mono} fill={colours.text.muted}>{labels.image}</text>
      <Grid x={ix} y={iy} cell={cell} img={img} />
      <text x={mx} y={iy - 22} {...mono} fill={LIME}>{labels.map}</text>
      <Grid x={mx} y={iy} cell={cell} img={map} mode="div" max={mmax} upto={shown} />
      {pos > 0 && pos < 64 && (
        <g>
          <rect x={ix + (c - 1) * cell} y={iy + (r - 1) * cell} width={3 * cell} height={3 * cell} fill={withAlpha(PEACH, 0.12)} stroke={PEACH} strokeWidth={5} />
          <rect x={mx + c * cell} y={iy + r * cell} width={cell} height={cell} fill="none" stroke={PEACH} strokeWidth={5} />
          <line x1={ix + (c + 2) * cell} y1={iy + (r + 0.5) * cell} x2={mx + c * cell} y2={iy + (r + 0.5) * cell} stroke={withAlpha(PEACH, 0.5)} strokeWidth={2} strokeDasharray="8 8" />
        </g>
      )}
      {/* the filter's weights */}
      <g opacity={clamp01(filterT)}>
        <text x={fx - 24} y={fy + 1.5 * fc + 9} textAnchor="end" {...mono} fill={PEACH}>{labels.filter}</text>
        {filter.map((row, i) => row.map((w, j) => (
          <g key={`${i}${j}`}>
            <rect x={fx + j * fc} y={fy + i * fc} width={fc} height={fc} fill={w > 0 ? withAlpha(LIME, 0.3) : w < 0 ? withAlpha(CORAL, 0.3) : "none"} stroke={PEACH} strokeWidth={2} />
            <text x={fx + j * fc + fc / 2} y={fy + i * fc + fc / 2 + 9} textAnchor="middle" {...plain} fill={INK}>{formatNumber(w, "int", lang)}</text>
          </g>
        )))}
      </g>
      {pos > 0 && pos < 64 && (
        <text x={mx + 4 * cell} y={fy + 1.5 * fc + 9} textAnchor="middle" {...mono} fontSize={fs + 6} fill={cur >= 0 ? LIME : CORAL}>
          {`${labels.sum} ${formatNumber(cur, "fixed1", lang)}`}
        </text>
      )}
    </svg>
  );
};

/** The learned first-layer filters, each above its feature map for the example digit. `shareT` marks one filter's window at several places. */
export const FilterBank: React.FC<{
  width: number;
  filters: readonly Img[];
  maps: readonly Img[];
  labels: { filters: string; same: string };
  reveal?: number;
  shareT?: number;
}> = ({ width, filters, maps, labels, reveal = 1, shareT = 0 }) => {
  const colW = width / 4, fc = 20, mc = 13;
  const st = clamp01(shareT);
  const spots = [[3, 3], [3, 8], [8, 3], [8, 8], [5, 6]];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={86} textAnchor="middle" {...mono} fill={colours.text.muted}>{labels.filters}</text>
      {filters.map((f, i) => {
        const o = clamp01(reveal * filters.length - i);
        const cx = colW * (i % 4) + colW / 2, y = 116 + Math.floor(i / 4) * 290;
        const mx = cx - 6 * mc, my = y + 3 * fc + 22;
        const fmax = Math.max(...f.flat().map(Math.abs));
        const mmax = Math.max(1e-9, ...maps[i].flat());
        return (
          <g key={i} opacity={o}>
            <Grid x={cx - 1.5 * fc} y={y} cell={fc} img={f} mode="div" max={fmax} lines={0.4} />
            <Grid x={mx} y={my} cell={mc} img={maps[i]} mode="pos" max={mmax} lines={0} />
            {i === 0 && st > 0 && spots.map(([r, c], k) => (
              <rect key={k} x={mx + (c - 1) * mc} y={my + (r - 1) * mc} width={3 * mc} height={3 * mc} fill="none" stroke={PEACH} strokeWidth={3} opacity={clamp01(st * spots.length - k)} />
            ))}
          </g>
        );
      })}
      <text x={width / 2} y={674} textAnchor="middle" {...mono} fill={PEACH} opacity={st}>{labels.same}</text>
    </svg>
  );
};

/**
 * 2 × 2 max pooling on one feature map: `pos` (0–36) walks the blocks and fills the pooled map. `layer2T` shows
 * second-layer maps, built from all the first-layer maps.
 */
export const PoolView: React.FC<{
  width: number;
  map: Img;
  pooled: Img;
  maps2: readonly Img[];
  labels: { map: string; pooled: string; layer2: string };
  pos?: number;
  layer2T?: number;
}> = ({ width, map, pooled, maps2, labels, pos = 0, layer2T = 0 }) => {
  const c1 = 22, c2 = 44, ax = 60, ay = 110, bx = width - 60 - 6 * c2;
  const mmax = Math.max(1e-9, ...map.flat());
  const p = Math.max(0, Math.min(35.999, pos));
  const k = Math.floor(p), r = Math.floor(k / 6), c = k % 6;
  const shown = pos >= 36 ? 36 : k + (pos > 0 ? 1 : 0);
  const lt = clamp01(layer2T);
  const c3 = 30, colW = width / maps2.length;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={ax} y={ay - 20} {...mono} fill={LIME}>{labels.map}</text>
      <Grid x={ax} y={ay} cell={c1} img={map} mode="pos" max={mmax} lines={0.25} />
      <text x={bx} y={ay - 20} {...mono} fill={LIME}>{labels.pooled}</text>
      <Grid x={bx} y={ay} cell={c2} img={pooled} mode="pos" max={mmax} upto={shown} lines={0.25} />
      {pos > 0 && pos < 36 && (
        <g>
          <rect x={ax + 2 * c * c1} y={ay + 2 * r * c1} width={2 * c1} height={2 * c1} fill="none" stroke={PEACH} strokeWidth={4} />
          <rect x={bx + c * c2} y={ay + r * c2} width={c2} height={c2} fill="none" stroke={PEACH} strokeWidth={4} />
        </g>
      )}
      <g opacity={lt}>
        <text x={width / 2} y={446} textAnchor="middle" {...mono} fill={AQUA}>{labels.layer2}</text>
        {maps2.map((m2, i) => (
          <Grid key={i} x={colW * i + colW / 2 - 3 * c3} y={472} cell={c3} img={m2} mode="pos" max={Math.max(1e-9, ...m2.flat())} lines={0.2} />
        ))}
      </g>
    </svg>
  );
};

/**
 * Test accuracy of the two networks, on unseen digits and (`shiftT`) on the same digits moved one pixel; `exampleT`
 * shows one moved digit and what each network read.
 */
export const CnnResults: React.FC<{
  width: number;
  accCnn: number;
  accDense: number;
  accCnnShift: number;
  accDenseShift: number;
  paramsCnn: number;
  paramsDense: number;
  example: { label: number; imgShifted: Img; cnnShifted: number; denseShifted: number };
  labels: { cnn: string; dense: string; weights: string; unseen: string; shifted: string; reads: string };
  reveal?: number;
  shiftT?: number;
  exampleT?: number;
  lang?: string;
}> = ({ width, accCnn, accDense, accCnnShift, accDenseShift, paramsCnn, paramsDense, example, labels, reveal = 1, shiftT = 0, exampleT = 0, lang = "en" }) => {
  const x0 = 60, x1 = width - 150, bh = 34;
  const sx = (v: number) => x0 + v * (x1 - x0);
  const rows = [
    { name: labels.cnn, params: paramsCnn, a: accCnn, s: accCnnShift, col: AQUA, y: 100 },
    { name: labels.dense, params: paramsDense, a: accDense, s: accDenseShift, col: CORAL, y: 290 },
  ];
  const rt = clamp01(reveal), st = clamp01(shiftT), et = clamp01(exampleT);
  const ec = 15, ex = 90, ey = 500;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {rows.map((r) => (
        <g key={r.name}>
          <text x={x0} y={r.y} {...mono} fill={r.col}>{r.name}</text>
          <text x={x0} y={r.y + 32} {...plain} fill={colours.text.muted}>{`${formatNumber(r.params, "int", lang)} ${labels.weights}`}</text>
          <rect x={x0} y={r.y + 50} width={(sx(r.a) - x0) * rt} height={bh} rx={6} fill={withAlpha(r.col, 0.85)} />
          <text x={x0 + (sx(r.a) - x0) * rt + 12} y={r.y + 50 + bh / 2 + 9} {...mono} fill={INK} opacity={rt}>{pct(r.a, lang)}</text>
          <g opacity={st}>
            <rect x={x0} y={r.y + 96} width={(sx(r.s) - x0) * st} height={bh} rx={6} fill="none" stroke={r.col} strokeWidth={3} strokeDasharray="10 6" />
            <text x={x0 + (sx(r.s) - x0) * st + 12} y={r.y + 96 + bh / 2 + 9} {...mono} fill={r.col}>{formatNumber(r.s, "percent0", lang)}</text>
          </g>
        </g>
      ))}
      {/* legend */}
      <rect x={x0} y={446} width={34} height={20} rx={4} fill={withAlpha(INK, 0.7)} opacity={rt} />
      <text x={x0 + 46} y={464} {...plain} fill={colours.text.muted} opacity={rt}>{labels.unseen}</text>
      <g opacity={st}>
        <rect x={x0 + 360} y={446} width={34} height={20} rx={4} fill="none" stroke={INK} strokeWidth={2} strokeDasharray="6 4" />
        <text x={x0 + 406} y={464} {...plain} fill={colours.text.muted}>{labels.shifted}</text>
      </g>
      {/* one moved digit */}
      <g opacity={et}>
        <Grid x={ex} y={ey} cell={ec} img={example.imgShifted} lines={0} />
        <text x={ex + 12 * ec + 40} y={ey + 70} {...mono} fill={AQUA}>{`${labels.cnn} ${labels.reads} ${example.cnnShifted} ✓`}</text>
        <text x={ex + 12 * ec + 40} y={ey + 130} {...mono} fill={CORAL}>{`${labels.dense} ${labels.reads} ${example.denseShifted} ✗`}</text>
      </g>
    </svg>
  );
};
