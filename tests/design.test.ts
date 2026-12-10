import { describe, expect, it } from "vitest";
import { mixColour, mulberry32 } from "../src/animation";
import { colours, series, stroke, type } from "../src/design/tokens";

const lum = (hex: string) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort(); return (y + 0.05) / (x + 0.05); };

describe("design tokens (accessibility)", () => {
  it("text and series colours meet WCAG AA (4.5:1) on both background tones", () => {
    for (const c of [colours.text.primary, colours.text.warm, colours.accent.brand, colours.accent.signal, ...series.map((s) => s.colour)]) {
      expect(contrast(c, colours.bg.base)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(c, colours.bg.raised)).toBeGreaterThanOrEqual(4.5);
    }
  });
  it("every series has a unique shape, so colour is never the only cue", () => {
    expect(new Set(series.map((s) => s.shape)).size).toBe(series.length);
  });
  it("size floors survive compression", () => {
    expect(Math.min(type.label, type.hud, type.axis, type.caption)).toBeGreaterThanOrEqual(type.minimum);
    expect(stroke.connector).toBeGreaterThanOrEqual(stroke.minimum);
  });
});

describe("determinism", () => {
  it("seeded PRNG repeats exactly", () => {
    const a = mulberry32(42), b = mulberry32(42);
    expect(Array.from({ length: 5 }, a)).toEqual(Array.from({ length: 5 }, b));
  });
  it("colour mix endpoints are exact", () => {
    expect(mixColour("#5FF0E8", "#FF7F7A", 0)).toBe("#5FF0E8");
    expect(mixColour("#5FF0E8", "#FF7F7A", 1)).toBe("#FF7F7A");
    expect(mixColour("#000000", "#ffffff", 0.5)).toMatch(/^#[0-9a-f]{6}$/);
  });
});
