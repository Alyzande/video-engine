import React from "react";
import { MarkerShape } from "../../design/tokens";

/** Shapes are sized for roughly equal visual weight at the same `r`. */
export function shapePath(shape: MarkerShape | "person", r: number): string {
  switch (shape) {
    case "triangle": {
      const s = r * 1.32;
      return `M 0 ${-s} L ${s * 0.94} ${s * 0.62} L ${-s * 0.94} ${s * 0.62} Z`;
    }
    case "square": {
      const s = r * 0.9;
      return `M ${-s} ${-s} H ${s} V ${s} H ${-s} Z`;
    }
    case "diamond": {
      const s = r * 1.25;
      return `M 0 ${-s} L ${s} 0 L 0 ${s} L ${-s} 0 Z`;
    }
    case "cross": {
      const a = r * 1.15;
      const b = r * 0.42;
      return `M ${-b} ${-a} H ${b} V ${-b} H ${a} V ${b} H ${b} V ${a} H ${-b} V ${b} H ${-a} V ${-b} H ${-b} Z`;
    }
    case "hexagon": {
      const s = r * 1.1;
      return Array.from({ length: 6 }, (_, i) => {
        const t = (Math.PI / 3) * i - Math.PI / 2;
        return `${i ? "L" : "M"} ${s * Math.cos(t)} ${s * Math.sin(t)}`;
      }).join(" ") + " Z";
    }
    case "star": {
      const o = r * 1.35;
      const inner = r * 0.6;
      return Array.from({ length: 10 }, (_, i) => {
        const t = (Math.PI / 5) * i - Math.PI / 2;
        const rr = i % 2 ? inner : o;
        return `${i ? "L" : "M"} ${rr * Math.cos(t)} ${rr * Math.sin(t)}`;
      }).join(" ") + " Z";
    }
    case "person": {
      const h = r * 0.52;
      return `M 0 ${-r * 1.55} m ${-h} 0 a ${h} ${h} 0 1 0 ${2 * h} 0 a ${h} ${h} 0 1 0 ${-2 * h} 0 Z ` +
        `M ${-r * 1.05} ${r * 1.2} C ${-r * 1.05} ${-r * 0.55}, ${r * 1.05} ${-r * 0.55}, ${r * 1.05} ${r * 1.2} Z`;
    }
    case "ring":
    case "circle":
    default:
      return `M ${r} 0 A ${r} ${r} 0 1 1 ${-r} 0 A ${r} ${r} 0 1 1 ${r} 0 Z`;
  }
}

export const Marker: React.FC<{
  x: number;
  y: number;
  r: number;
  shape: MarkerShape | "person";
  fill: string;
  opacity?: number;
  scale?: number;
  haloId?: string;
  haloScale?: number;
  haloOpacity?: number;
}> = ({ x, y, r, shape, fill, opacity = 1, scale = 1, haloId, haloScale = 3.2, haloOpacity = 0.5 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    {haloId && <circle r={r * haloScale} fill={`url(#${haloId})`} opacity={haloOpacity} />}
    {shape === "ring" ? (
      <path d={shapePath("circle", r)} fill="none" stroke={fill} strokeWidth={r * 0.55} />
    ) : (
      <path d={shapePath(shape, r)} fill={fill} stroke="rgba(3,14,16,0.55)" strokeWidth={1.2} />
    )}
  </g>
);

/** Centroid: hollow diamond with dark core, halo, optional radiating ticks (spawn). */
export const CentroidMarker: React.FC<{
  x: number;
  y: number;
  colour: string;
  size?: number;
  haloId?: string;
  ticks?: number; // 0..1 tick visibility
  label?: string;
  opacity?: number;
  variant?: "diamond" | "mean";
}> = ({ x, y, colour, size = 22, haloId, ticks = 0, opacity = 1, variant = "diamond" }) => (
  <g transform={`translate(${x} ${y})`} opacity={opacity}>
    {haloId && <circle r={size * 3} fill={`url(#${haloId})`} opacity={0.7} />}
    {ticks > 0 &&
      Array.from({ length: 8 }, (_, i) => {
        const t = (Math.PI / 4) * i;
        const r0 = size * 1.6;
        const r1 = r0 + size * 0.7 * ticks;
        return (
          <line
            key={i}
            x1={r0 * Math.cos(t)}
            y1={r0 * Math.sin(t)}
            x2={r1 * Math.cos(t)}
            y2={r1 * Math.sin(t)}
            stroke={colour}
            strokeWidth={3}
            strokeLinecap="round"
            opacity={ticks}
          />
        );
      })}
    {variant === "diamond" ? (
      <>
        <path d={shapePath("diamond", size * 0.8)} fill="#061A1C" stroke={colour} strokeWidth={4.5} strokeLinejoin="round" />
        <path d={shapePath("diamond", size * 0.32)} fill={colour} />
      </>
    ) : (
      <>
        <circle r={size * 0.95} fill="rgba(6,26,28,0.85)" stroke="#FFF7E8" strokeWidth={3.5} />
        <path d={`M ${-size * 0.5} 0 H ${size * 0.5} M 0 ${-size * 0.5} V ${size * 0.5}`} stroke="#FFF7E8" strokeWidth={3.5} strokeLinecap="round" />
      </>
    )}
  </g>
);
