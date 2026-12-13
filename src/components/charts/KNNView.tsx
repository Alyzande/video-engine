import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { shapePath } from "../markers/Marker";
import { clamp01, lerp, makeScale } from "./scale";

type Vec = readonly number[];

/**
 * k-nearest neighbours on two standardised features, drawn on equal axes (so a ring of equal
 * distance is a circle), with tick labels in the original units.
 * - `queryT` brings in the new point; `linkT` draws links to its neighbours, `ringT` the ring through
 *   the farthest of them, `voteT` highlights them and colours the new point by the vote.
 * - `rawT` switches to neighbours found in raw units: the ring becomes a band of nearby tempo.
 * - `memT` draws a "memory" box around every stored example; `allLinksT` links the new point to all.
 * - `regionK` (index into `regions`, fractional = crossfade) and `regionT` shade the decision regions.
 * - `ratingT` shows the neighbours' ratings and their average.
 */
export const KNNView: React.FC<{
  width: number;
  height: number;
  points: readonly Vec[];
  z: readonly Vec[];
  playlist: readonly number[];
  queryZ: Vec;
  mean: Vec;
  sd: Vec;
  zDomain: { x: readonly number[]; y: readonly number[] };
  xTicks: readonly number[];
  yTicks: readonly number[];
  stdNb: readonly number[];
  rawNb: readonly number[];
  stdClass: number;
  rawClass: number;
  stdRadius: number;
  rawRadiusZ: number;
  regions?: readonly string[];
  grid?: { cols: number; rows: number };
  ratings?: readonly number[];
  ratingPred?: number;
  reveal?: number;
  queryT?: number;
  linkT?: number;
  ringT?: number;
  voteT?: number;
  rawT?: number;
  memT?: number;
  allLinksT?: number;
  regionK?: number;
  regionT?: number;
  ratingT?: number;
  labels: { x: string; y: string; workout: string; chill: string; newSong: string; memory: string; rawBand: string; average?: string };
  lang?: string;
}> = ({ width, height, points, z, playlist, queryZ, mean, sd, zDomain, xTicks, yTicks, stdNb, rawNb, stdClass, rawClass, stdRadius, rawRadiusZ, regions = [], grid, ratings = [], ratingPred = 0, reveal = 1, queryT = 0, linkT = 0, ringT = 0, voteT = 0, rawT = 0, memT = 0, allLinksT = 0, regionK = 0, regionT = 0, ratingT = 0, labels, lang = "en" }) => {
  const pad = { top: 120, right: 44, bottom: 100, left: 104 };
  const s = makeScale(width, height, pad, zDomain, true);
  const { rect } = s;
  const fs = type.minimum;
  const cls = [series[1], series[0]]; // workout: coral triangles · chill: aqua circles
  const qx = s.x(queryZ[0]), qy = s.y(queryZ[1]);
  const P = z.map((p) => [s.x(p[0]), s.y(p[1])] as const);
  const rt = clamp01(rawT);
  const useRaw = rt > 0.5;
  const nb = useRaw ? rawNb : stdNb;
  const verdict = useRaw ? rawClass : stdClass;
  const tx = (v: number) => s.x((v - mean[0]) / sd[0]);
  const ty = (v: number) => s.y((v - mean[1]) / sd[1]);
  const fmt = (v: number) => formatNumber(v, Number.isInteger(v) ? "int" : "fixed1", lang);

  const regionLayer = (() => {
    if (!grid || regions.length === 0 || regionT <= 0) return null;
    const k0 = Math.max(0, Math.min(regions.length - 1, Math.floor(regionK)));
    const k1 = Math.min(regions.length - 1, k0 + 1);
    const f = clamp01(regionK - k0);
    const cw = (s.x(zDomain.x[1]) - s.x(zDomain.x[0])) / grid.cols;
    const ch = (s.y(zDomain.y[0]) - s.y(zDomain.y[1])) / grid.rows;
    const x0 = s.x(zDomain.x[0]), y0 = s.y(zDomain.y[1]);
    const cells: React.ReactNode[] = [];
    for (let r = 0; r < grid.rows; r++) {
      for (let c = 0; c < grid.cols; c++) {
        const i = r * grid.cols + c;
        const a = regions[k0][i] === "1" ? 1 : 0;
        const b = regions[k1][i] === "1" ? 1 : 0;
        const mix = lerp(a, b, f); // 0 = workout, 1 = chill
        const col = mix >= 0.5 ? cls[1].colour : cls[0].colour;
        const alpha = 0.2 * Math.abs(mix - 0.5) * 2;
        cells.push(<rect key={i} x={x0 + c * cw} y={y0 + r * ch} width={cw + 0.6} height={ch + 0.6} fill={withAlpha(col, alpha)} />);
      }
    }
    return <g opacity={clamp01(regionT)}>{cells}</g>;
  })();

  const vt = clamp01(voteT);
  const isNb = new Set(nb);
  const bx = useRaw ? rawRadiusZ * s.kx : 0;
  const rawFade = rt < 0.5 ? 0 : clamp01((rt - 0.5) * 2);
  const stdFade = rt < 0.5 ? 1 - rt * 2 : 0;

  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <clipPath id="knn-clip"><rect x={rect.x} y={rect.y} width={rect.w} height={rect.h} /></clipPath>
      </defs>
      <g clipPath="url(#knn-clip)">{regionLayer}</g>
      {/* Axes */}
      <g opacity={clamp01(reveal * 3)} fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>
        <line x1={rect.x} x2={rect.x + rect.w} y1={rect.y + rect.h} y2={rect.y + rect.h} stroke={colours.text.muted} strokeWidth={2} />
        <line x1={rect.x} x2={rect.x} y1={rect.y} y2={rect.y + rect.h} stroke={colours.text.muted} strokeWidth={2} />
        {xTicks.map((v) => <text key={`x${v}`} x={tx(v)} y={rect.y + rect.h + 34} textAnchor="middle">{fmt(v)}</text>)}
        {yTicks.map((v) => <text key={`y${v}`} x={rect.x - 12} y={ty(v) + 9} textAnchor="end">{fmt(v)}</text>)}
        <text x={rect.x + rect.w / 2} y={rect.y + rect.h + 76} textAnchor="middle" fill={colours.text.warm}>{labels.x}</text>
        <text x={rect.x - 88} y={rect.y - 26} fill={colours.text.warm}>{labels.y}</text>
        {/* Legend */}
        {[0, 1].map((c) => (
          <g key={c} transform={`translate(${rect.x + rect.w - (c === 0 ? 400 : 170)}, ${rect.y - 34})`}>
            <path d={shapePath(cls[c].shape, 11)} fill={cls[c].colour} />
            <text x={22} y={9} fill={cls[c].colour} fontWeight={700}>{c === 0 ? labels.workout : labels.chill}</text>
          </g>
        ))}
      </g>
      {/* Memory box */}
      {memT > 0 && (() => {
        const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
        const x0 = Math.min(...xs) - 30, x1 = Math.max(...xs) + 30, y0 = Math.min(...ys) - 30, y1 = Math.max(...ys) + 30;
        const t = clamp01(memT);
        return (
          <g opacity={t}>
            <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={18} fill={withAlpha(colours.text.warm, 0.04)} stroke={withAlpha(colours.text.warm, 0.7)} strokeWidth={3} strokeDasharray="14 10" />
            <text x={x1 - 18} y={y1 - 18} textAnchor="end" fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={colours.text.warm}>{labels.memory}</text>
          </g>
        );
      })()}
      {/* Raw-units band: neighbours chosen by tempo alone */}
      {rawFade > 0 && (
        <g opacity={rawFade}>
          <rect x={qx - bx} y={rect.y} width={bx * 2} height={rect.h} fill={withAlpha(series[3].colour, 0.12)} stroke={withAlpha(series[3].colour, 0.8)} strokeWidth={3} strokeDasharray="10 8" />
          <text x={qx + bx + 14} y={rect.y + 40} fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={series[3].colour}>{labels.rawBand}</text>
        </g>
      )}
      {/* Ring through the k-th neighbour (standardised) */}
      {ringT > 0 && stdFade > 0 && (
        <circle cx={qx} cy={qy} r={stdRadius * s.kx * clamp01(ringT)} fill={withAlpha(colours.text.warm, 0.05)} stroke={withAlpha(colours.text.warm, 0.75)} strokeWidth={3} opacity={stdFade} />
      )}
      {/* Links to every stored example */}
      {allLinksT > 0 && P.map(([x, y], i) => {
        const t = clamp01(allLinksT * 1.6 - (i / P.length) * 0.6);
        return t > 0 ? <line key={`a${i}`} x1={qx} y1={qy} x2={lerp(qx, x, t)} y2={lerp(qy, y, t)} stroke={withAlpha(colours.text.warm, 0.45)} strokeWidth={2} /> : null;
      })}
      {/* Links to the k neighbours */}
      {linkT > 0 && nb.map((i) => {
        const [x, y] = P[i];
        const t = clamp01(linkT);
        const vis = rt > 0 && rt < 1 ? Math.abs(1 - 2 * rt) : 1; // fade out and back in across the switch to raw units
        return <line key={`l${i}`} x1={qx} y1={qy} x2={lerp(qx, x, t)} y2={lerp(qy, y, t)} stroke={cls[playlist[i]].colour} strokeWidth={4} strokeDasharray="10 8" strokeLinecap="round" opacity={vis} />;
      })}
      {/* Songs */}
      {P.map(([x, y], i) => {
        const t = clamp01(reveal * 1.5 - (i / P.length) * 0.5);
        if (t <= 0) return null;
        const c = cls[playlist[i]];
        const hi = isNb.has(i) ? vt : 0;
        const dim = vt > 0 && !isNb.has(i) ? 0.45 : 0;
        return (
          <g key={i} transform={`translate(${x}, ${y}) scale(${t})`} opacity={(0.85 - dim * vt)}>
            <path d={shapePath(c.shape, lerp(10, 14, hi))} fill={c.colour} />
            {hi > 0 && <circle r={24} fill="none" stroke={c.colour} strokeWidth={3} opacity={hi} />}
          </g>
        );
      })}
      {/* Ratings: the neighbours' ratings listed in the empty lower-right corner, then their average */}
      {ratingT > 0 && (() => {
        const rowH = 34, w = 260;
        const x0 = rect.x + rect.w - w - 16;
        const y0 = rect.y + rect.h - 4 - rowH * (stdNb.length + 1) - 24;
        return (
          <g fontFamily={fonts.mono} fontWeight={700} fontSize={fs}>
            <rect x={x0 - 16} y={y0 - 12} width={w + 16} height={rowH * (stdNb.length + 1) + 36} rx={14} fill={colours.bg.raised} stroke={withAlpha(series[3].colour, 0.5)} strokeWidth={2} opacity={clamp01(ratingT * 4)} />
            {stdNb.map((i, j) => (
              <g key={`r${i}`} opacity={clamp01(ratingT * 2.2 - j * 0.2)} transform={`translate(${x0}, ${y0 + j * rowH})`}>
                <path d={shapePath(cls[playlist[i]].shape, 9)} transform="translate(14, 15)" fill={cls[playlist[i]].colour} />
                <text x={44} y={24} fill={colours.text.primary}>{formatNumber(ratings[i], "fixed1", lang)}</text>
                <path d={shapePath("star", 8)} transform="translate(112, 15)" fill={series[3].colour} />
              </g>
            ))}
            <g opacity={clamp01(ratingT * 2 - 1)} transform={`translate(${x0}, ${y0 + stdNb.length * rowH + 8})`}>
              <line x1={0} x2={w - 16} y1={-6} y2={-6} stroke={withAlpha(series[3].colour, 0.6)} strokeWidth={2} />
              <text x={0} y={28} fill={series[3].colour}>{labels.average ?? "AVG"}</text>
              <text x={w - 70} y={28} textAnchor="end" fill={series[3].colour} fontSize={fs + 4}>{formatNumber(ratingPred, "fixed1", lang)}</text>
              <path d={shapePath("star", 9)} transform={`translate(${w - 50}, 19)`} fill={series[3].colour} />
            </g>
          </g>
        );
      })()}
      {/* The new song */}
      {queryT > 0 && (() => {
        const t = clamp01(queryT);
        const c = vt > 0 ? cls[verdict].colour : colours.text.primary;
        const shape = vt > 0.5 ? cls[verdict].shape : "diamond";
        return (
          <g transform={`translate(${qx}, ${qy})`} opacity={t}>
            <circle r={30 + 10 * (1 - t)} fill="none" stroke={colours.text.primary} strokeWidth={3} />
            <path d={shapePath(shape, 15)} fill={c} stroke={colours.text.primary} strokeWidth={2} />
            <text x={-72} y={-30} textAnchor="end" fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={colours.text.primary}>{labels.newSong}</text>
          </g>
        );
      })()}
    </svg>
  );
};
