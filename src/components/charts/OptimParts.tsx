import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01 } from "./scale";

const fs = type.minimum;
const PALETTE: Record<string, string> = {
  aqua: series[0].colour, coral: series[1].colour, dusk: series[2].colour, peach: series[3].colour, lime: series[4].colour,
};

type Pt = { x: number; y: number };
type Valley = { cx: number; cy: number; angle: number; ellipses: readonly { level: number; a: number; b: number }[] };
type PathSpec = { pts: readonly Pt[]; colour: string };

/**
 * The error landscape over two weights as contour ellipses (a long, narrow valley), with up to three
 * optimiser paths. Path k (a, b, c) is drawn up to step `tA·steps` etc. and faded by `oA` etc.;
 * `legendT` shows each path's label and final error underneath; `bestT` marks the lowest point.
 */
export const ValleyView: React.FC<{
  width: number;
  valley: Valley;
  domain: { x: readonly [number, number]; y: readonly [number, number] };
  best: Pt;
  labels: { x: string; y: string; best: string; legend: string };
  pathA?: PathSpec; pathB?: PathSpec; pathC?: PathSpec;
  tA?: number; tB?: number; tC?: number;
  oA?: number; oB?: number; oC?: number;
  legend?: readonly { label: string; value: number; colour: string }[];
  reveal?: number;
  bestT?: number;
  legendT?: number;
  lang?: string;
}> = ({ width, valley, domain, best, labels, pathA, pathB, pathC, tA = 0, tB = 0, tC = 0, oA = 1, oB = 1, oC = 1,
  legend = [], reveal = 1, bestT = 0, legendT = 0, lang = "en" }) => {
  const px0 = 70, px1 = width - 30, py0 = 64, py1 = legend.length > 0 ? 470 : 560;
  const sx = (v: number) => px0 + ((v - domain.x[0]) / (domain.x[1] - domain.x[0])) * (px1 - px0);
  const sy = (v: number) => py1 - ((v - domain.y[0]) / (domain.y[1] - domain.y[0])) * (py1 - py0);
  const th = (valley.angle * Math.PI) / 180;
  const u = [Math.cos(th), Math.sin(th)], nrm = [-Math.sin(th), Math.cos(th)];
  const ellipse = (a: number, b: number) => {
    const pts: string[] = [];
    for (let k = 0; k <= 120; k++) {
      const p = (k / 120) * 2 * Math.PI;
      const x = valley.cx + a * Math.cos(p) * u[0] + b * Math.sin(p) * nrm[0];
      const y = valley.cy + a * Math.cos(p) * u[1] + b * Math.sin(p) * nrm[1];
      pts.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
    }
    return pts.join(" ");
  };
  const rv = clamp01(reveal);
  const nE = valley.ellipses.length;
  const drawPath = (spec: PathSpec | undefined, t: number, o: number, key: string) => {
    if (!spec || t <= 0 || o <= 0) return null;
    const c = PALETTE[spec.colour] ?? spec.colour;
    const steps = spec.pts.length - 1;
    const upto = clamp01(t) * steps;
    const k = Math.floor(upto), f = upto - k;
    const shown = spec.pts.slice(0, k + 1).map((p) => [sx(p.x), sy(p.y)]);
    if (k < steps && f > 0) {
      const a = spec.pts[k], b = spec.pts[k + 1];
      shown.push([sx(a.x + (b.x - a.x) * f), sy(a.y + (b.y - a.y) * f)]);
    }
    const head = shown[shown.length - 1];
    return (
      <g key={key} opacity={o}>
        <polyline points={shown.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ")} fill="none" stroke={c} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" />
        {shown.slice(0, k + 1).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill={c} />)}
        <circle cx={head[0]} cy={head[1]} r={11} fill={c} stroke={colours.bg.base} strokeWidth={3} />
      </g>
    );
  };
  const ticksX: number[] = [];
  for (let v = Math.ceil(domain.x[0] / 5) * 5; v <= domain.x[1]; v += 5) ticksX.push(v);
  const ticksY: number[] = [];
  for (let v = Math.ceil(domain.y[0] / 2) * 2; v <= domain.y[1]; v += 2) ticksY.push(v);
  const lt = clamp01(legendT);
  const colW = (width - 80) / Math.max(1, legend.length);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <clipPath id="valley-clip"><rect x={px0} y={py0} width={px1 - px0} height={py1 - py0} /></clipPath>
      </defs>
      <rect x={px0} y={py0} width={px1 - px0} height={py1 - py0} fill={withAlpha(colours.text.primary, 0.02)} opacity={rv} />
      <g clipPath="url(#valley-clip)">
        {valley.ellipses.map((e, i) => {
          const t = clamp01(rv * (nE + 1) - (nE - 1 - i));
          return (
            <polygon key={i} points={ellipse(e.a, e.b)} fill={withAlpha(PALETTE.dusk, 0.05)} stroke={withAlpha(PALETTE.dusk, 0.75 - 0.08 * i)} strokeWidth={2} opacity={t} />
          );
        })}
        {drawPath(pathA, tA, oA, "a")}
        {drawPath(pathB, tB, oB, "b")}
        {drawPath(pathC, tC, oC, "c")}
      </g>
      <g opacity={clamp01(bestT)}>
        <path d={`M ${sx(best.x) - 14} ${sy(best.y) - 14} L ${sx(best.x) + 14} ${sy(best.y) + 14} M ${sx(best.x) + 14} ${sy(best.y) - 14} L ${sx(best.x) - 14} ${sy(best.y) + 14}`} stroke={PALETTE.lime} strokeWidth={5} strokeLinecap="round" />
        <text x={sx(best.x)} y={sy(best.y) + 48} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={PALETTE.lime}>{labels.best}</text>
      </g>
      <g fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted} opacity={rv}>
        {ticksX.map((v) => <text key={v} x={sx(v)} y={py1 + 34} textAnchor="middle">{formatNumber(v, "int", lang)}</text>)}
        {ticksY.map((v) => <text key={v} x={px0 - 12} y={sy(v) + 9} textAnchor="end">{formatNumber(v, "int", lang)}</text>)}
        <text x={(px0 + px1) / 2} y={py1 + 74} textAnchor="middle">{labels.x}</text>
        <text x={0} y={0} textAnchor="middle" transform={`translate(${px0 - 50}, ${(py0 + py1) / 2}) rotate(-90)`}>{labels.y}</text>
      </g>
      {legend.length > 0 && (
        <g opacity={lt}>
          <text x={40} y={py1 + 128} fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{labels.legend}</text>
          {legend.map((l, i) => {
            const c = PALETTE[l.colour] ?? l.colour;
            const x = 40 + i * colW;
            return (
              <g key={i}>
                <circle cx={x + 12} cy={py1 + 172} r={10} fill={c} />
                <text x={x + 32} y={py1 + 181} fontFamily={fonts.sans} fontWeight={700} fontSize={fs + 2} fill={c}>
                  {l.label}
                  <tspan dx={14} fontFamily={fonts.mono} fontSize={fs + 4} fill={colours.text.primary}>{formatNumber(l.value, "fixed1", lang)}</tspan>
                </text>
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
};
