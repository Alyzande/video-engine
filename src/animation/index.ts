/**
 * Deterministic, frame-based animation primitives.
 * Rules: no Date/Math.random/CSS transitions. Everything is a pure function of `frame`.
 */
import { Easing, interpolate } from "remotion";
import { motion } from "../design/tokens";

export const ease = {
  linear: (t: number) => t,
  inOutCubic: Easing.inOut(Easing.cubic),
  outCubic: Easing.out(Easing.cubic),
  outBack: Easing.out(Easing.back(1.6)),
  inOutSine: Easing.inOut(Easing.sin),
} as const;
export type EaseName = keyof typeof ease;

/** 0→1 progress of an animation that starts at `start` and lasts `dur` frames. */
export function progress(frame: number, start: number, dur: number, easing: EaseName = motion.defaultEase): number {
  const d = Math.max(1, dur / motion.speed);
  return interpolate(frame, [start, start + d], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease[easing],
  });
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const lerpPoint = (a: readonly number[], b: readonly number[], t: number): [number, number] => [
  lerp(a[0], b[0], t),
  lerp(a[1], b[1], t),
];

/** Staggered start: item i of n begins `spread * i/(n-1)` frames after `start`. */
export function stagger(i: number, n: number, start: number, spread: number): number {
  return n <= 1 ? start : start + (spread * i) / (n - 1);
}

/** Fade in then (optionally) out. */
export function fadeInOut(frame: number, inStart: number, inDur: number, outStart?: number, outDur = inDur): number {
  const a = progress(frame, inStart, inDur, "outCubic");
  if (outStart === undefined) return a;
  return a * (1 - progress(frame, outStart, outDur, "inOutCubic"));
}

// ---------- colour ----------
function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
}
const toLinear = (c: number) => {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};
const fromLinear = (v: number) => {
  const c = v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055;
  return Math.round(Math.min(1, Math.max(0, c)) * 255);
};
/** Perceptually smooth colour blend (OKLab). */
export function mixColour(a: string, b: string, t: number): string {
  if (t <= 0) return a;
  if (t >= 1) return b;
  const toOk = (hex: string) => {
    const [r, g, bl] = hexToRgb(hex).map(toLinear);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * bl);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * bl);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * bl);
    return [
      0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
      1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
      0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
    ];
  };
  const A = toOk(a);
  const B = toOk(b);
  const [L, aa, bb] = A.map((v, i) => lerp(v, B[i], t));
  const l = (L + 0.3963377774 * aa + 0.2158037573 * bb) ** 3;
  const m = (L - 0.1055613458 * aa - 0.0638541728 * bb) ** 3;
  const s = (L - 0.0894841775 * aa - 1.291485548 * bb) ** 3;
  const r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const bl2 = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
  return "#" + [r, g, bl2].map((v) => fromLinear(v).toString(16).padStart(2, "0")).join("");
}

export function withAlpha(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${alpha})`;
}

// ---------- seeded randomness ----------
/** mulberry32: tiny deterministic PRNG. Same seed → same sequence on every machine. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
