import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01, lerp, makeScale } from "./scale";

type Vec = readonly number[];
const fs = type.minimum;

/**
 * Gradient boosting, round by round. Top: the data and the current prediction curve, with each point's
 * error drawn as a vertical stick (`residT`). Bottom (`lowerT`): the errors left over, and the next
 * small tree's answer to them as a staircase (`treeT`).
 * `stage` is the number of rounds done; between whole numbers the curve moves smoothly from one round
 * to the next. `ghostT` shows, dashed, where the curve would go if the whole tree were added (no
 * learning rate). `finalT` crossfades to `finalCurve` (e.g. the early-stopping round).
 */
export const BoostView: React.FC<{
  width: number;
  height: number;
  points: readonly Vec[];
  curves: readonly (readonly Vec[])[];
  residualsByStage: readonly (readonly number[])[];
  rounds: readonly { tree: readonly number[] }[];
  grid: readonly number[];
  domain: { x: readonly number[]; y: readonly number[] };
  finalCurve?: readonly Vec[];
  learningRate: number;
  xTicks?: readonly number[];
  yTicks?: readonly number[];
  labels: { x: string; y: string; errors: string; tree: string; ghost?: string };
  reveal?: number;
  curveT?: number;
  stage?: number;
  residT?: number;
  lowerT?: number;
  treeT?: number;
  ghostT?: number;
  finalT?: number;
  lang?: string;
}> = ({ width, height, points, curves, residualsByStage, rounds, grid, domain, finalCurve, learningRate, xTicks = [], yTicks = [], labels, reveal = 1, curveT = 0, stage = 0, residT = 0, lowerT = 0, treeT = 0, ghostT = 0, finalT = 0, lang = "en" }) => {
  const lt = clamp01(lowerT);
  const splitH = lerp(height, height * 0.6, lt);
  const s = makeScale(width, splitH, { top: 112, right: 40, bottom: lerp(96, 40, lt), left: 92 }, domain);
  const S = curves.length - 1;
  const st = Math.max(0, Math.min(S, stage));
  const k0 = Math.floor(st), k1 = Math.min(S, k0 + 1), f = st - k0;
  const ft = clamp01(finalT);
  const curveAt = (i: number) => {
    const v = lerp(curves[k0][i][1], curves[k1][i][1], f);
    return finalCurve ? lerp(v, finalCurve[i][1], ft) : v;
  };
  const res = (j: number) => lerp(residualsByStage[k0][j], residualsByStage[k1][j], f);
  const path = grid.map((x, i) => `${i ? "L" : "M"} ${s.x(x)} ${s.y(curveAt(i))}`).join(" ");
  const nextRound = Math.min(rounds.length - 1, k0); // the tree that moves the curve from round k0 to k0 + 1
  const tree = rounds[nextRound]?.tree ?? [];
  const ghost = grid.map((x, i) => `${i ? "L" : "M"} ${s.x(x)} ${s.y(curves[k0][i][1] + tree[i])}`).join(" ");
  // Lower panel: errors around zero.
  const lowTop = splitH + 30, lowH = height - lowTop - 70;
  const rMax = 7;
  const ly = (v: number) => lowTop + lowH / 2 - (v / rMax) * (lowH / 2);
  const dataC = series[2].colour, curveC = series[0].colour, errC = series[1].colour, treeC = colours.accent.signal;
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      <defs><clipPath id="gb-clip"><rect x={s.rect.x} y={s.rect.y - 4} width={s.rect.w} height={s.rect.h + 8} /></clipPath></defs>
      <g opacity={clamp01(reveal * 3)} fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>
        <line x1={s.rect.x} x2={s.rect.x + s.rect.w} y1={s.rect.y + s.rect.h} y2={s.rect.y + s.rect.h} stroke={colours.text.muted} strokeWidth={2} />
        <line x1={s.rect.x} x2={s.rect.x} y1={s.rect.y} y2={s.rect.y + s.rect.h} stroke={colours.text.muted} strokeWidth={2} />
        {xTicks.map((v) => <text key={`x${v}`} x={s.x(v)} y={s.rect.y + s.rect.h + 32} textAnchor="middle" opacity={1 - lt}>{formatNumber(v, "int", lang)}</text>)}
        {yTicks.map((v) => <text key={`y${v}`} x={s.rect.x - 12} y={s.y(v) + 9} textAnchor="end">{formatNumber(v, "int", lang)}</text>)}
        <text x={s.rect.x + s.rect.w / 2} y={s.rect.y + s.rect.h + 72} textAnchor="middle" fill={colours.text.warm} opacity={1 - lt}>{labels.x}</text>
        <text x={s.rect.x - 76} y={s.rect.y - 26} fill={colours.text.warm}>{labels.y}</text>
      </g>
      <g clipPath="url(#gb-clip)">
        {residT > 0 && points.map((p, j) => {
          const pred = p[1] - res(j);
          return <line key={`r${j}`} x1={s.x(p[0])} x2={s.x(p[0])} y1={s.y(p[1])} y2={s.y(pred)} stroke={withAlpha(errC, 0.7)} strokeWidth={2.5} opacity={clamp01(residT)} />;
        })}
        {points.map((p, j) => {
          const t = clamp01(reveal * 1.5 - (j / points.length) * 0.5);
          return t > 0 ? <circle key={j} cx={s.x(p[0])} cy={s.y(p[1])} r={8 * t} fill={dataC} opacity={0.8} /> : null;
        })}
        {ghostT > 0 && <path d={ghost} fill="none" stroke={treeC} strokeWidth={4} strokeDasharray="12 10" opacity={clamp01(ghostT)} />}
        {curveT > 0 && <path d={path} fill="none" stroke={curveC} strokeWidth={6} strokeLinejoin="round" opacity={clamp01(curveT)} />}
      </g>
      {ghostT > 0 && labels.ghost && (
        <text x={s.rect.x + s.rect.w - 8} y={s.rect.y + 30} textAnchor="end" fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={treeC} opacity={clamp01(ghostT)}>{labels.ghost}</text>
      )}
      {lt > 0 && (
        <g opacity={lt}>
          <line x1={s.rect.x} x2={s.rect.x + s.rect.w} y1={ly(0)} y2={ly(0)} stroke={colours.text.muted} strokeWidth={2} strokeDasharray="6 6" />
          <text x={s.rect.x - 12} y={ly(0) + 9} textAnchor="end" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>0</text>
          <text x={s.rect.x} y={lowTop - 2} fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={errC}>{labels.errors}</text>
          {treeT > 0 && <text x={s.rect.x + 200} y={lowTop - 2} fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={treeC} opacity={clamp01(treeT)}>{labels.tree}</text>}
          {points.map((p, j) => <circle key={`e${j}`} cx={s.x(p[0])} cy={ly(Math.max(-rMax, Math.min(rMax, res(j))))} r={6} fill={errC} opacity={0.75} />)}
          {treeT > 0 && (
            <path d={grid.map((x, i) => `${i ? "L" : "M"} ${s.x(x)} ${ly(tree[i])}`).join(" ")} fill="none" stroke={treeC} strokeWidth={5} opacity={clamp01(treeT)} />
          )}
          {xTicks.map((v) => <text key={`lx${v}`} x={s.x(v)} y={height - 34} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{formatNumber(v, "int", lang)}</text>)}
        </g>
      )}
      {/* learningRate is used by the lesson's equations; kept for completeness */}
      <desc>{`learning rate ${learningRate}`}</desc>
    </svg>
  );
};

/** Random forest (trees side by side, averaged) vs boosting (a chain of small trees). `forestT`, `chainT` reveal each row. */
export const EnsembleDiagram: React.FC<{
  width: number;
  height: number;
  labels: { forest: string; forestNote: string; boost: string; boostNote: string; average: string; plus: string };
  forestT?: number;
  chainT?: number;
}> = ({ width, height, labels, forestT = 0, chainT = 0 }) => {
  const icon = (x: number, y: number, sz: number, c: string, o: number, key: string) => (
    <g key={key} transform={`translate(${x}, ${y})`} opacity={o}>
      <path d={`M 0 ${-sz} L ${sz * 0.85} ${sz * 0.45} L ${-sz * 0.85} ${sz * 0.45} Z`} fill={withAlpha(c, 0.25)} stroke={c} strokeWidth={3} strokeLinejoin="round" />
      <line x1={0} x2={0} y1={sz * 0.45} y2={sz * 0.95} stroke={c} strokeWidth={4} />
    </g>
  );
  const fc = series[0].colour, bc = series[3].colour;
  const rowY = [210, 560];
  const n = 5, x0 = 120, gap = (width - 240) / (n - 1);
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      <g fontFamily={fonts.mono} fontWeight={700} fontSize={fs}>
        <g opacity={clamp01(forestT * 3)}>
          <text x={40} y={rowY[0] - 110} fill={fc}>{labels.forest}</text>
          <text x={40} y={rowY[0] - 76} fill={colours.text.muted} fontWeight={400}>{labels.forestNote}</text>
          {Array.from({ length: n }, (_, i) => icon(x0 + i * gap, rowY[0], 44, fc, clamp01(forestT * (n + 1) - i), `f${i}`))}
          {Array.from({ length: n }, (_, i) => (
            <line key={`fl${i}`} x1={x0 + i * gap} y1={rowY[0] + 50} x2={width / 2} y2={rowY[0] + 110} stroke={withAlpha(fc, 0.6)} strokeWidth={2.5} opacity={clamp01(forestT * 2 - 1)} />
          ))}
          <text x={width / 2} y={rowY[0] + 146} textAnchor="middle" fill={fc} opacity={clamp01(forestT * 2 - 1)}>{labels.average}</text>
        </g>
        <g opacity={clamp01(chainT * 3)}>
          <text x={40} y={rowY[1] - 110} fill={bc}>{labels.boost}</text>
          <text x={40} y={rowY[1] - 76} fill={colours.text.muted} fontWeight={400}>{labels.boostNote}</text>
          {Array.from({ length: n }, (_, i) => {
            const o = clamp01(chainT * (n + 1) - i);
            const sz = 30 - i * 2;
            return (
              <g key={`b${i}`}>
                {icon(x0 + i * gap, rowY[1], sz, bc, o, `bi${i}`)}
                {i < n - 1 && (
                  <g opacity={clamp01(chainT * (n + 1) - i - 1)}>
                    <line x1={x0 + i * gap + 40} x2={x0 + (i + 1) * gap - 44} y1={rowY[1]} y2={rowY[1]} stroke={withAlpha(bc, 0.8)} strokeWidth={3} />
                    <path d={`M ${x0 + (i + 1) * gap - 44} ${rowY[1]} l -12 -8 l 0 16 Z`} fill={bc} />
                    <text x={x0 + i * gap + gap / 2} y={rowY[1] - 18} textAnchor="middle" fill={bc} fontSize={fs - 2}>{labels.plus}</text>
                  </g>
                )}
              </g>
            );
          })}
        </g>
      </g>
    </svg>
  );
};
