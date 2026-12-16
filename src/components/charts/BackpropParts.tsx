import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01, lerp } from "./scale";

const fs = type.minimum;
const POS = series[0].colour; // aqua: positive weight
const NEG = series[1].colour; // coral: negative weight
const GRAD = colours.accent.signal; // lime: blame / gradients
const INP = series[3].colour; // peach

type Params = { W1: readonly number[]; b1: readonly number[]; W2: readonly number[]; b2: readonly number[] };

/**
 * A 2 → H → 1 network for one example. Lines: thickness = |weight|, colour = sign.
 * `forwardT` (0..1) lights the layers left to right and shows each neuron's value; `blameT` pulses
 * every connection; `backwardT` (0..1) runs right to left: the output's blame, the gradients on the
 * output connections, each hidden neuron's local slope and blame, then the input connections.
 * `updateT` blends the weights from `P0` to `P1`; `predT` blends the shown prediction p0 → p1
 * (and hidden values h0 → h1).
 */
export const BackpropNet: React.FC<{
  width: number;
  height: number;
  P0: Params;
  P1: Params;
  G: Params;
  h0: readonly number[];
  h1: readonly number[];
  p0: number;
  p1: number;
  inputs: readonly { label: string; value: string }[];
  labels: { output: string; answer: string; slope: string; blame: string };
  reveal?: number;
  forwardT?: number;
  blameT?: number;
  backwardT?: number;
  updateT?: number;
  predT?: number;
  answerT?: number;
  lang?: string;
}> = ({ width, P0, P1, G, h0, h1, p0, p1, inputs, labels, reveal = 1, forwardT = 0, blameT = 0, backwardT = 0, updateT = 0, predT = 0, answerT = 0, lang = "en" }) => {
  const H = h0.length;
  const ut = clamp01(updateT), pt = clamp01(predT);
  const W1 = P0.W1.map((w, i) => lerp(w, P1.W1[i], ut));
  const W2 = P0.W2.map((w, i) => lerp(w, P1.W2[i], ut));
  const h = h0.map((v, i) => lerp(v, h1[i], pt));
  const p = lerp(p0, p1, pt);
  const inX = 150, hidX = 500, outX = 806;
  const inY = [330, 530];
  const hidY = Array.from({ length: H }, (_, j) => 250 + (j * 360) / Math.max(1, H - 1));
  const outY = 430;
  const rN = 46;
  const f1 = clamp01(forwardT * 2), f2 = clamp01(forwardT * 2 - 1);
  const b1 = clamp01(backwardT * 3), b2 = clamp01(backwardT * 3 - 1), b3 = clamp01(backwardT * 3 - 2);
  const pulse = blameT > 0 && blameT < 1 ? 0.35 + 0.65 * Math.abs(Math.sin(blameT * Math.PI * 4)) : 1;
  const fmt = (v: number, d = "fixed2") => formatNumber(v, d as any, lang);
  const edge = (x1: number, y1: number, x2: number, y2: number, w: number, glow: number, gl: number, key: string, label?: string, labelColour?: string, at = 0.45) => {
    const c = w >= 0 ? POS : NEG;
    const lx = lerp(x1, x2, at), ly = lerp(y1, y2, at);
    return (
      <g key={key}>
        {glow > 0 && <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={withAlpha(colours.accent.signal, 0.25)} strokeWidth={14} opacity={glow} />}
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={2 + 5 * Math.min(1.6, Math.abs(w))} opacity={(0.35 + 0.5 * Math.max(gl, 0.2)) * pulse} strokeLinecap="round" />
        {label && (
          <g>
            <rect x={lx - 52} y={ly - 22} width={104} height={40} rx={10} fill={colours.bg.base} stroke={labelColour ?? c} strokeWidth={2} />
            <text x={lx} y={ly + 8} textAnchor="middle" fill={labelColour ?? c} fontWeight={700}>{label}</text>
          </g>
        )}
      </g>
    );
  };
  const showGradOut = b1 > 0.5;
  return (
    <svg width={width} height={700} style={{ position: "absolute", inset: 0 }} opacity={clamp01(reveal * 2)}>
      <g fontFamily={fonts.mono} fontSize={fs}>
        {inY.map((y, i) => hidY.map((hy, j) => edge(inX + 126, y, hidX - rN, hy, W1[i * H + j], f1 * (1 - f2) + b3 * 0.8, Math.max(f1, b3), `a${i}${j}`)))}
        {hidY.map((hy, j) => edge(hidX + rN, hy, outX - rN, outY, W2[j], f2 + b1 * 0.8, Math.max(f2, b1), `b${j}`,
          showGradOut && ut < 0.05 ? fmt(G.W2[j]) : fmt(W2[j]), showGradOut && ut < 0.05 ? GRAD : undefined, 0.4))}
        {inputs.map((inp, i) => (
          <g key={`i${i}`}>
            <rect x={inX - 126} y={inY[i] - 44} width={252} height={88} rx={16} fill={withAlpha(INP, 0.12)} stroke={INP} strokeWidth={3} />
            <text x={inX} y={inY[i] - 10} textAnchor="middle" fill={colours.text.muted}>{inp.label}</text>
            <text x={inX} y={inY[i] + 28} textAnchor="middle" fill={colours.text.warm} fontWeight={700}>{inp.value}</text>
          </g>
        ))}
        {hidY.map((hy, j) => {
          const slope = h0[j] * (1 - h0[j]);
          return (
            <g key={`h${j}`}>
              <circle cx={hidX} cy={hy} r={rN} fill={withAlpha(POS, 0.08 + 0.3 * h[j] * f1)} stroke={POS} strokeWidth={3} />
              <text x={hidX} y={hy + 9} textAnchor="middle" fill={colours.text.warm} fontWeight={700} opacity={f1}>{fmt(h[j])}</text>
              <g opacity={b2 * (1 - ut)}>
                <text x={hidX} y={hy - rN - 12} textAnchor="middle" fill={GRAD}>{`${labels.slope} ${fmt(slope)}`}</text>
              </g>
            </g>
          );
        })}
        <circle cx={outX} cy={outY} r={rN + 8} fill={withAlpha(POS, 0.08 + 0.3 * p * f2)} stroke={POS} strokeWidth={4} />
        <text x={outX} y={outY + 10} textAnchor="middle" fill={colours.text.warm} fontWeight={700} fontSize={fs + 6} opacity={f2}>{fmt(p)}</text>
        <text x={outX} y={outY - rN - 24} textAnchor="middle" fill={colours.text.muted}>{labels.output}</text>
        <g opacity={clamp01(answerT)}>
          <text x={outX} y={outY - rN - 64} textAnchor="middle" fill={series[4].colour} fontWeight={700}>{labels.answer}</text>
        </g>
        <g opacity={b1 * (1 - ut)}>
          <text x={outX} y={outY + rN + 50} textAnchor="middle" fill={GRAD} fontWeight={700}>{`${labels.blame} ${fmt(p0 - 1)}`}</text>
        </g>
      </g>
    </svg>
  );
};

/** A large network (many layers, many neurons) with a backward sweep (`sweepT`, right to left). */
export const BigNet: React.FC<{ width: number; height: number; layers?: readonly number[]; reveal?: number; sweepT?: number }> = ({
  width, layers = [5, 9, 12, 12, 12, 12, 9, 4], reveal = 1, sweepT = 0,
}) => {
  const L = layers.length;
  const x = (l: number) => 70 + (l * (width - 140)) / (L - 1);
  const y = (l: number, k: number) => 400 + (k - (layers[l] - 1) / 2) * Math.min(44, 500 / layers[l]);
  const front = lerp(L - 1 + 0.6, -0.6, clamp01(sweepT)); // layer position of the backward wave
  const lit = (l: number) => (sweepT > 0 ? clamp01(1 - Math.abs(l - front) / 1.2) : 0);
  const edges: React.ReactNode[] = [];
  for (let l = 0; l < L - 1; l++) {
    const g = (lit(l) + lit(l + 1)) / 2;
    for (let a = 0; a < layers[l]; a++) {
      for (let b = 0; b < layers[l + 1]; b++) {
        const o = clamp01(reveal * L - l);
        edges.push(<line key={`${l}-${a}-${b}`} x1={x(l)} y1={y(l, a)} x2={x(l + 1)} y2={y(l + 1, b)} stroke={g > 0.05 ? GRAD : POS} strokeWidth={g > 0.05 ? 1.6 : 1} opacity={o * (0.12 + 0.5 * g)} />);
      }
    }
  }
  return (
    <svg width={width} height={760} style={{ position: "absolute", inset: 0 }}>
      {edges}
      {layers.map((n, l) => Array.from({ length: n }, (_, k) => (
        <circle key={`${l}-${k}`} cx={x(l)} cy={y(l, k)} r={9} fill={lit(l) > 0.05 ? GRAD : POS} opacity={clamp01(reveal * L - l) * (0.6 + 0.4 * lit(l))} />
      )))}
    </svg>
  );
};
