import React from "react";
import { colours, fonts, series, type } from "../../design/tokens";
import { clamp01 } from "./scale";

type Marker = { value: number; label: string; colour?: string; t?: number; dashed?: boolean; side?: "left" | "right"; level?: number };

/**
 * One-variable dot plot: values stacked into columns along a number line (two groups, e.g. training
 * rows and test rows), with mean markers. Each marker is a vertical line at its exact value.
 */
export const DotPlot: React.FC<{
  width: number;
  height: number;
  a: readonly number[];
  b: readonly number[];
  domain: readonly [number, number];
  ticks?: readonly number[];
  prefix?: string;
  suffix?: string;
  reveal?: number;
  /** 0..1 reveal of group b. */
  bT?: number;
  /** 0..1 dims group b. */
  bDim?: number;
  colours?: readonly [string, string];
  groupLabels?: readonly [string, string];
  axis?: string;
  markers?: readonly Marker[];
  /** Decimal places on marker values. */
  digits?: number;
  /** Flat, tweenable reveals for markers 0..2 (override each marker's `t`). */
  markerT0?: number;
  markerT1?: number;
  markerT2?: number;
  /** Baseline of the first group label. */
  labelY?: number;
  labelAlign?: "left" | "right";
}> = ({ width, height, a, b, domain, ticks = [], prefix = "", suffix = "", reveal = 1, bT = 0, bDim = 0, colours: cols, groupLabels, axis, markers = [], digits = 0, markerT0, markerT1, markerT2, labelY = 110, labelAlign = "left" }) => {
  const colOf = (c?: string) => series.find((s) => s.name === c)?.colour ?? c ?? colours.text.primary;
  const ca = colOf(cols?.[0] ?? "aqua");
  const cb = colOf(cols?.[1] ?? "coral");
  const pad = { l: 56, r: 56 };
  const axisY = height - 120;
  const sx = (v: number) => pad.l + ((v - domain[0]) / (domain[1] - domain[0])) * (width - pad.l - pad.r);
  const d = 24; // dot diameter
  // Stack dots into bins one diameter wide (a first, then b on top).
  const bins = new Map<number, number>();
  const place = (v: number) => {
    const k = Math.round((sx(v) - pad.l) / d);
    const h = bins.get(k) ?? 0;
    bins.set(k, h + 1);
    return [pad.l + k * d, axisY - d / 2 - 4 - h * d] as const;
  };
  const pa = a.map(place);
  const pb = b.map(place);
  const fs = type.minimum;
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      <line x1={pad.l - 20} x2={width - pad.r + 20} y1={axisY} y2={axisY} stroke={colours.text.muted} strokeWidth={2} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={sx(t)} x2={sx(t)} y1={axisY} y2={axisY + 10} stroke={colours.text.muted} strokeWidth={2} />
          <text x={sx(t)} y={axisY + 44} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{prefix}{t}{suffix}</text>
        </g>
      ))}
      {axis && <text x={width / 2} y={axisY + 92} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} letterSpacing="0.08em" fill={colours.text.muted}>{axis}</text>}
      {pa.map(([x, y], i) => {
        const t = clamp01(reveal * 1.5 - (i / pa.length) * 0.5);
        return t > 0 ? <circle key={`a${i}`} cx={x} cy={y} r={(d / 2 - 2) * t} fill={ca} opacity={0.85} /> : null;
      })}
      {pb.map(([x, y], i) => {
        const t = clamp01(bT * 1.5 - (i / pb.length) * 0.5);
        return t > 0 ? <circle key={`b${i}`} cx={x} cy={y} r={(d / 2 - 2) * t} fill={cb} opacity={0.9 * (1 - 0.7 * bDim)} /> : null;
      })}
      {groupLabels && (
        <g fontFamily={fonts.mono} fontWeight={700} fontSize={fs} letterSpacing="0.06em" textAnchor={labelAlign === "right" ? "end" : "start"}>
          <text x={labelAlign === "right" ? width - pad.r : pad.l} y={labelY} fill={ca} opacity={clamp01(reveal * 2)}>● {groupLabels[0]}</text>
          <text x={labelAlign === "right" ? width - pad.r : pad.l} y={labelY + 40} fill={cb} opacity={clamp01(bT * 2) * (1 - 0.7 * bDim)}>● {groupLabels[1]}</text>
        </g>
      )}
      {markers.map((m, i) => {
        const t = clamp01([markerT0, markerT1, markerT2][i] ?? m.t ?? 1);
        if (t <= 0) return null;
        const x = sx(m.value);
        const c = colOf(m.colour);
        const yTop = 200 + (m.level ?? 0) * 70;
        const right = (m.side ?? "right") === "right";
        return (
          <g key={i} opacity={t}>
            <line x1={x} x2={x} y1={axisY} y2={axisY - (axisY - yTop) * clamp01(t / 0.3)} stroke={c} strokeWidth={5} strokeLinecap="round" strokeDasharray={m.dashed ? "12 10" : undefined} />
            <text x={x + (right ? 14 : -14)} y={yTop + 10} textAnchor={right ? "start" : "end"} fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={c}>
              {m.label} {prefix}{m.value.toFixed(digits)}{suffix}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
