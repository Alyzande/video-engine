import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01 } from "./scale";

const fs = type.minimum;
const AQUA = series[0].colour;
const CORAL = series[1].colour;
const PEACH = series[3].colour;
const LIME = series[4].colour;
const mono = { fontFamily: fonts.mono, fontWeight: 700, fontSize: fs } as const;
const plain = { fontFamily: fonts.mono, fontSize: fs } as const;
const FRAME = "rgba(230,246,245,0.45)";
const ROAD = "rgba(230,246,245,0.16)";
const NOISE = "rgba(230,246,245,0.35)";
const GRID = "rgba(230,246,245,0.14)";

const pct = (v: number, lang: string) => formatNumber(v, "percent0", lang);

/** A distinct colour per cluster (12 hues round the wheel, light enough for the dark background). */
export const clusterColour = (c: number) => (c < 0 ? NOISE : `hsl(${(c * 137.5 + 170) % 360}, 70%, 66%)`);

type MapData = { x: readonly number[]; y: readonly number[]; roads: Record<string, number[][]>; mapW: number; mapH: number };
type Box = { x: number; y: number; w: number; h: number };
type View = { cx: number; cy: number; span: number }; // span: metres across

function useScale(m: MapData, box: Box, view?: View) {
  const span = view ? view.span : m.mapW;
  const cx = view ? view.cx : m.mapW / 2;
  const cy = view ? view.cy : m.mapH / 2;
  const k = box.w / span;
  const sx = (v: number) => box.x + box.w / 2 + (v - cx) * k;
  const sy = (v: number) => box.y + box.h / 2 - (v - cy) * k;
  return { sx, sy, k };
}

/** Roads and reports inside a box; `colourOf(i)` colours each report. */
const MapLayer: React.FC<{
  m: MapData;
  box: Box;
  view?: View;
  colourOf: (i: number) => string;
  r?: number;
  clipId: string;
  children?: (s: { sx: (v: number) => number; sy: (v: number) => number; k: number }) => React.ReactNode;
}> = ({ m, box, view, colourOf, r = 4.5, clipId, children }) => {
  const s = useScale(m, box, view);
  return (
    <g>
      <defs>
        <clipPath id={clipId}><rect x={box.x} y={box.y} width={box.w} height={box.h} rx={12} /></clipPath>
      </defs>
      <rect x={box.x} y={box.y} width={box.w} height={box.h} rx={12} fill="rgba(230,246,245,0.03)" stroke={FRAME} strokeWidth={1.2} />
      <g clipPath={`url(#${clipId})`}>
        {Object.entries(m.roads).map(([k, pts]) => (
          <path key={k} d={pts.map((p, i) => `${i ? "L" : "M"}${s.sx(p[0]).toFixed(1)},${s.sy(p[1]).toFixed(1)}`).join("")} fill="none" stroke={ROAD} strokeWidth={Math.max(3, 60 * s.k)} strokeLinecap="round" strokeLinejoin="round" />
        ))}
        {m.x.map((x, i) => (
          <circle key={i} cx={s.sx(x)} cy={s.sy(m.y[i])} r={r} fill={colourOf(i)} />
        ))}
        {children && children(s)}
      </g>
    </g>
  );
};

const MAINBOX = (width: number): Box => {
  const h = 500, w = (h * 30) / 22;
  return { x: (width - w) / 2, y: 70, w, h };
};

/** All reports on the map, in one colour. */
export const ReportMap: React.FC<MapData & { width: number; labels: { title: string }; reveal?: number; nReports: number; lang?: string }> = ({ width, labels, reveal = 1, nReports, lang = "en", ...m }) => {
  const box = MAINBOX(width);
  const k = Math.round(clamp01(reveal) * m.x.length);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={30} y={46} {...mono} fill={colours.text.primary}>{labels.title.replace("{n}", formatNumber(nReports, "int", lang))}</text>
      <MapLayer m={m} box={box} clipId="rm" colourOf={(i) => (i < k ? withAlpha(CORAL, 0.8) : "none")} />
    </svg>
  );
};

/** K-means on the same map: every report gets a colour, and centres sit in open country. */
export const KMeansMap: React.FC<MapData & { width: number; kmeans: readonly number[]; labels: { title: string; note: string }; colourT?: number }> = ({ width, kmeans, labels, colourT = 1, ...m }) => {
  const box = MAINBOX(width);
  const t = clamp01(colourT);
  const K = Math.max(...kmeans) + 1;
  const cents = Array.from({ length: K }, (_, c) => {
    const idx = kmeans.map((v, i) => (v === c ? i : -1)).filter((i) => i >= 0);
    return [idx.reduce((a, i) => a + m.x[i], 0) / idx.length, idx.reduce((a, i) => a + m.y[i], 0) / idx.length];
  });
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={30} y={46} {...mono} fill={colours.text.primary}>{labels.title.replace("{k}", String(K))}</text>
      <MapLayer m={m} box={box} clipId="km" colourOf={(i) => (t > 0.5 ? clusterColour(kmeans[i]) : withAlpha(CORAL, 0.8))}>
        {(s) => cents.map((c, i) => (
          <g key={i} opacity={t}>
            <circle cx={s.sx(c[0])} cy={s.sy(c[1])} r={13} fill="none" stroke={clusterColour(i)} strokeWidth={3} />
            <line x1={s.sx(c[0]) - 8} x2={s.sx(c[0]) + 8} y1={s.sy(c[1])} y2={s.sy(c[1])} stroke={clusterColour(i)} strokeWidth={3} />
            <line y1={s.sy(c[1]) - 8} y2={s.sy(c[1]) + 8} x1={s.sx(c[0])} x2={s.sx(c[0])} stroke={clusterColour(i)} strokeWidth={3} />
          </g>
        ))}
      </MapLayer>
      <text x={30} y={box.y + box.h + 50} {...plain} fill={colours.text.muted} opacity={t}>{labels.note}</text>
    </svg>
  );
};

/**
 * Zoom on one report: a circle of the radius, its neighbours counted, so it's a core point.
 * `zoomT` goes from the whole map to the close-up; `circleT` draws the circle.
 */
export const CoreZoom: React.FC<MapData & {
  width: number;
  example: { i: number; neighbours: number };
  eps: number;
  minOthers: number;
  labels: { title: string; radius: string; count: string; core: string; m: string };
  zoomT?: number;
  circleT?: number;
  lang?: string;
}> = ({ width, example, eps, minOthers, labels, zoomT = 1, circleT = 0, lang = "en", ...m }) => {
  const box = MAINBOX(width);
  const z = clamp01(zoomT), ct = clamp01(circleT);
  const ex = example.i;
  const ease = z * z * (3 - 2 * z);
  const logSpan = Math.log(m.mapW) + (Math.log(eps * 5) - Math.log(m.mapW)) * ease;
  const view = { cx: m.mapW / 2 + (m.x[ex] - m.mapW / 2) * ease, cy: m.mapH / 2 + (m.y[ex] - m.mapH / 2) * ease, span: Math.exp(logSpan) };
  const near = (i: number) => i !== ex && Math.hypot(m.x[i] - m.x[ex], m.y[i] - m.y[ex]) <= eps;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={30} y={46} {...mono} fill={colours.text.primary}>{labels.title}</text>
      <MapLayer m={m} box={box} view={view} clipId="cz" r={4.5 + 5 * ease}
        colourOf={(i) => (i === ex ? (ct > 0.9 ? AQUA : withAlpha(CORAL, 0.9)) : near(i) && ct > 0.5 ? LIME : withAlpha(CORAL, 0.6 + 0.2 * (1 - ct)))}>
        {(s) => (
          <g opacity={ct}>
            <circle cx={s.sx(m.x[ex])} cy={s.sy(m.y[ex])} r={eps * s.k} fill={withAlpha(AQUA, 0.1)} stroke={AQUA} strokeWidth={3} strokeDasharray="10 8" />
            <line x1={s.sx(m.x[ex])} y1={s.sy(m.y[ex])} x2={s.sx(m.x[ex]) + eps * s.k} y2={s.sy(m.y[ex])} stroke={AQUA} strokeWidth={2.5} />
            <text x={s.sx(m.x[ex]) + (eps * s.k) / 2} y={s.sy(m.y[ex]) - 14} textAnchor="middle" {...mono} fill={AQUA}>{eps} {labels.m}</text>
          </g>
        )}
      </MapLayer>
      <g opacity={ct}>
        <text x={30} y={box.y + box.h + 46} {...plain} fill={LIME}>{labels.count.replace("{n}", String(example.neighbours)).replace("{k}", String(minOthers))}</text>
        <text x={30} y={box.y + box.h + 86} {...mono} fill={AQUA}>{labels.core}</text>
      </g>
    </svg>
  );
};

/** Clusters growing: links between nearby core points appear, then reports take their cluster's colour; strays go grey. */
export const GrowMap: React.FC<MapData & {
  width: number;
  clusters: readonly number[];
  core: readonly number[];
  links: readonly number[][];
  labels: { title: string; noise: string };
  linkT?: number;
  colourT?: number;
  rank?: number;
  sizes?: readonly number[];
  rankLabel?: string;
  lang?: string;
}> = ({ width, clusters, core, links, labels, linkT = 1, colourT = 1, rank = 0, sizes = [], rankLabel = "", lang = "en", ...m }) => {
  const box = MAINBOX(width);
  const lt = clamp01(linkT), ct = clamp01(colourT), rt = clamp01(rank);
  const nl = Math.round(lt * links.length);
  const cent = (c: number) => {
    const idx = clusters.map((v, i) => (v === c ? i : -1)).filter((i) => i >= 0);
    return [idx.reduce((a, i) => a + m.x[i], 0) / idx.length, Math.max(...idx.map((i) => m.y[i]))];
  };
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={30} y={46} {...mono} fill={colours.text.primary}>{labels.title}</text>
      <MapLayer m={m} box={box} clipId="gm" r={4.5}
        colourOf={(i) => (ct > 0.5 ? (clusters[i] < 0 ? NOISE : clusterColour(clusters[i])) : core[i] && lt > 0 ? withAlpha(AQUA, 0.9) : withAlpha(CORAL, 0.75))}>
        {(s) => (
          <g>
            {links.slice(0, nl).map(([a, b], k) => (
              <line key={k} x1={s.sx(m.x[a])} y1={s.sy(m.y[a])} x2={s.sx(m.x[b])} y2={s.sy(m.y[b])} stroke={AQUA} strokeWidth={1.6} opacity={0.7 * (1 - ct)} />
            ))}
            {[0, 1, 2].map((c) => {
              if (!sizes.length || c >= sizes.length) return null;
              const [cx, cy] = cent(c);
              return (
                <g key={c} opacity={rt}>
                  <rect x={s.sx(cx) - 70} y={s.sy(cy) - 58} width={140} height={38} rx={10} fill="rgba(6,26,28,0.85)" stroke={clusterColour(c)} strokeWidth={2} />
                  <text x={s.sx(cx)} y={s.sy(cy) - 31} textAnchor="middle" {...mono} fill={clusterColour(c)}>#{c + 1} · {sizes[c]}</text>
                </g>
              );
            })}
          </g>
        )}
      </MapLayer>
      <g opacity={ct}>
        <circle cx={42} cy={box.y + box.h + 40} r={7} fill={NOISE} />
        <text x={60} y={box.y + box.h + 49} {...plain} fill={colours.text.muted}>{labels.noise}</text>
        {rankLabel && <text x={width - 30} y={box.y + box.h + 49} textAnchor="end" {...mono} fill={LIME} opacity={rt}>{rankLabel}</text>}
      </g>
    </svg>
  );
};

/** Two small maps with different radii, side by side (or a top pair), each with a caption. */
const MiniPair: React.FC<{
  m: MapData;
  width: number;
  y: number;
  left: { labels: readonly number[]; title: string; note: string; col: string };
  right: { labels: readonly number[]; title: string; note: string; col: string };
  t?: [number, number];
  idp: string;
}> = ({ m, width, y, left, right, t = [1, 1], idp }) => {
  const w = (width - 80) / 2, h = (w * 22) / 30;
  const box = (x: number): Box => ({ x, y: y + 40, w, h });
  return (
    <g>
      {[left, right].map((p, k) => (
        <g key={k} opacity={clamp01(t[k])}>
          <text x={30 + k * (w + 20)} y={y + 24} {...mono} fill={p.col}>{p.title}</text>
          <MapLayer m={m} box={box(30 + k * (w + 20))} clipId={`${idp}${k}`} r={3} colourOf={(i) => clusterColour(p.labels[i])} />
          <text x={30 + k * (w + 20)} y={y + 40 + h + 34} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{p.note}</text>
        </g>
      ))}
    </g>
  );
};

/** Radius too small, radius too big, and the k-distance plot with its bend. */
export const RadiusView: React.FC<MapData & {
  width: number;
  small: { labels: number[]; noisePct: number };
  big: { labels: number[]; largestPct: number };
  kdist: readonly number[];
  eps: number;
  epsSmall: number;
  epsBig: number;
  labels: { small: string; big: string; smallNote: string; bigNote: string; kTitle: string; kNote: string; m: string };
  smallT?: number;
  bigT?: number;
  kT?: number;
  lang?: string;
}> = ({ width, small, big, kdist, eps, epsSmall, epsBig, labels, smallT = 0, bigT = 0, kT = 0, lang = "en", ...m }) => {
  const kt = clamp01(kT);
  const px0 = 120, px1 = width - 40, py0 = 450, py1 = 650;
  const n = kdist.length;
  const ymax = 1500;
  const sx = (i: number) => px0 + (i / (n - 1)) * (px1 - px0);
  const sy = (v: number) => py1 - (Math.min(v, ymax) / ymax) * (py1 - py0);
  const elbow = kdist.findIndex((v) => v > eps);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <MiniPair m={m} width={width} y={0} idp="rv" t={[smallT, bigT]}
        left={{ labels: small.labels, title: labels.small.replace("{e}", String(epsSmall)), note: labels.smallNote.replace("{p}", pct(small.noisePct, lang)), col: CORAL }}
        right={{ labels: big.labels, title: labels.big.replace("{e}", formatNumber(epsBig, "int", lang)), note: labels.bigNote.replace("{p}", pct(big.largestPct, lang)), col: PEACH }} />
      <g opacity={kt}>
        <text x={30} y={py0 - 24} {...mono} fill={colours.text.primary}>{labels.kTitle}</text>
        {[0, 500, 1000, 1500].map((v) => (
          <g key={v}>
            <line x1={px0} x2={px1} y1={sy(v)} y2={sy(v)} stroke={GRID} strokeWidth={1.2} />
            <text x={px0 - 12} y={sy(v) + 8} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{formatNumber(v, "int", lang)}</text>
          </g>
        ))}
        <path d={kdist.map((v, i) => `${i ? "L" : "M"}${sx(i).toFixed(1)},${sy(v).toFixed(1)}`).join("")} fill="none" stroke={LIME} strokeWidth={3.5} />
        <line x1={px0} x2={px1} y1={sy(eps)} y2={sy(eps)} stroke={AQUA} strokeWidth={2} strokeDasharray="8 6" />
        <circle cx={sx(elbow)} cy={sy(eps)} r={9} fill={AQUA} />
        <text x={sx(elbow) - 16} y={sy(eps) - 16} textAnchor="end" {...mono} fill={AQUA}>{labels.kNote.replace("{e}", String(eps))}</text>
      </g>
    </svg>
  );
};

/** One radius for the whole map: the quiet lane is lost at one setting, the town merges at the other. */
export const DensityView: React.FC<MapData & {
  width: number;
  main: readonly number[];
  wide: { labels: number[] };
  eps: number;
  epsWide: number;
  labels: { a: string; b: string; aNote: string; bNote: string; town: string; lane: string; m: string };
  aT?: number;
  bT?: number;
}> = ({ width, main, wide, eps, epsWide, labels, aT = 1, bT = 0, ...m }) => {
  const w = (width - 80) / 2, h = 250;
  const townView: View = { cx: 9000, cy: 12800, span: 4600 };
  const laneView: View = { cx: 23300, cy: 19300, span: 6400 };
  const at = clamp01(aT), bt = clamp01(bT);
  const panel = (y: number, lab: readonly number[], title: string, note: string, col: string, t: number, id: string) => (
    <g opacity={t}>
      <text x={30} y={y + 24} {...mono} fill={col}>{title}</text>
      <MapLayer m={m} box={{ x: 30, y: y + 38, w, h }} view={townView} clipId={`${id}t`} r={5} colourOf={(i) => clusterColour(lab[i])} />
      <MapLayer m={m} box={{ x: 50 + w, y: y + 38, w, h }} view={laneView} clipId={`${id}l`} r={5} colourOf={(i) => clusterColour(lab[i])} />
      <text x={42} y={y + 38 + h - 14} {...plain} fontSize={fs - 4} fill={colours.text.primary}>{labels.town}</text>
      <text x={62 + w} y={y + 38 + h - 14} {...plain} fontSize={fs - 4} fill={colours.text.primary}>{labels.lane}</text>
      <text x={30} y={y + 38 + h + 32} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{note}</text>
    </g>
  );
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {panel(0, main, labels.a.replace("{e}", String(eps)), labels.aNote, AQUA, at, "dv0")}
      {panel(345, wide.labels, labels.b.replace("{e}", String(epsWide)), labels.bNote, PEACH, bt, "dv1")}
    </svg>
  );
};
