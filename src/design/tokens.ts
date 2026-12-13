/**
 * Central design system. Every colour, size, spacing and timing value lives here.
 * Re-theme the whole engine by editing this file only.
 *
 * Palette: Alyzande "Lagoon" palette, adapted for dark video (see docs/ARCHITECTURE.md §1.3).
 * Contrast ratios in comments are measured against `bg.base`.
 */

export const video = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;

export const palette = {
  // Source palette (print/brand values)
  aquaSplash: "#7FD8D6",
  deepLagoon: "#0F6B6B",
  poolMist: "#E6F6F5",
  travertine: "#FFF7E8",
  sunsetPeach: "#FFB48A",
  coralGlow: "#E86A6A",
  duskBlue: "#6A7BA2",
} as const;

export const colours = {
  bg: {
    base: "#061A1C",
    raised: "#0B2A2C",
    bloom: palette.deepLagoon,
    bloomWarm: "#2A3B5C", // dusk-blue tinted bloom, very low opacity
  },
  text: {
    primary: palette.poolMist, // 16.1:1
    warm: palette.travertine, // 16.8:1
    muted: "rgba(230,246,245,0.68)", // ≈ 8:1
    faint: "rgba(230,246,245,0.42)", // decorative only, never essential text
  },
  accent: {
    brand: palette.aquaSplash,
    signal: "#D7F27A", // lime, 14.4:1, highlights / "look here"
    warning: "#FFC08A",
    success: "#7CE8B0",
  },
  panel: {
    fill: "rgba(230,246,245,0.035)",
    border: "rgba(127,216,214,0.20)",
    bracket: "rgba(127,216,214,0.75)",
    header: "rgba(230,246,245,0.05)",
  },
  neutralPoint: "rgba(230,246,245,0.78)",
} as const;

/**
 * Categorical series: colour AND shape, so meaning never depends on colour alone.
 * Order chosen for maximum separation under simulated deuteranopia/protanopia for K=3.
 */
export type MarkerShape = "circle" | "triangle" | "square" | "diamond" | "cross" | "hexagon" | "star" | "ring";

export const series: ReadonlyArray<{ name: string; colour: string; shape: MarkerShape }> = [
  { name: "aqua", colour: "#5FF0E8", shape: "circle" }, // 12.9:1
  { name: "coral", colour: "#FF7F7A", shape: "triangle" }, // 7.3:1
  { name: "dusk", colour: "#A3B3E6", shape: "square" }, // 8.7:1
  { name: "peach", colour: "#FFC08A", shape: "diamond" }, // 11.2:1
  { name: "lime", colour: "#D7F27A", shape: "cross" }, // 14.4:1
  { name: "orchid", colour: "#F2A3D9", shape: "hexagon" },
  { name: "mist", colour: "#E6F6F5", shape: "star" },
  { name: "sand", colour: "#E8D5A8", shape: "ring" },
];

export const fonts = {
  sans: "Manrope",
  mono: "JetBrains Mono",
} as const;

/** Watermark typeface options (Latin only: the name is "Alyzande" in every language). */
export const brandFonts = {
  dancing: { family: "Dancing Script", file: "dancing-script-latin-600-normal", weight: 600, style: "normal", size: 38 },
  playfair: { family: "Playfair Display", file: "playfair-display-latin-500-italic", weight: 500, style: "italic", size: 32 },
  cormorant: { family: "Cormorant Garamond", file: "cormorant-garamond-latin-600-italic", weight: 600, style: "italic", size: 36 },
  parisienne: { family: "Parisienne", file: "parisienne-latin-400-normal", weight: 400, style: "normal", size: 38 },
} as const;
export type BrandFontKey = keyof typeof brandFonts;

/** Type scale in px at 1080 width. Nothing essential may be smaller than `minimum`. */
export const type = {
  minimum: 26,
  display: 96,
  title: 84,
  subtitle: 44,
  caption: 42,
  body: 34,
  label: 26,
  hud: 28,
  axis: 26,
  tracking: { label: "0.22em", hud: "0.08em" },
  lineHeight: { tight: 1.04, title: 1.08, caption: 1.3 },
} as const;

export const stroke = {
  minimum: 3,
  hairline: 1.5,
  connector: 3,
  axis: 2.5,
  marker: 3.5,
} as const;

export const radius = { panel: 18, pill: 999, chip: 10 } as const;

export const glow = {
  /** Halo radius as a multiple of the marker radius. */
  pointHalo: 3.2,
  pointHaloOpacity: 0.5,
  centroidHalo: 4.5,
  /** 0 disables all glow (useful for fast previews). */
  intensity: 1,
} as const;

/**
 * Vertical layout bands (px). Bottom ~22% is kept free of essential content because
 * platform UI (caption text, buttons, progress bar) covers it. Right-hand 9% below
 * y=1000 is also avoided (reaction buttons).
 */
export const layout = {
  marginX: 72,
  safe: { top: 120, bottom: 1500, rightInsetLow: 96, rightInsetFromY: 1000 },
  brandingY: 120,
  railY: 196,
  labelY: 300,
  titleY: 356,
  panel: { x: 72, y: 600, w: 936, h: 690 },
  captionY: 1330,
  captionMaxWidth: 900,
} as const;

export const motion = {
  /** Global speed multiplier for all animation durations (1 = as authored). */
  speed: 1,
  captionFadeFrames: 5,
  defaultEase: "inOutCubic" as const,
} as const;

export const branding = {
  name: "Alyzande",
  font: "heading" as BrandFontKey | "heading",
  variant: "wordmark" as "wordmark" | "pill" | "dot",
  tagline: "Machine learning, visualised",
} as const;

export const lessonStages = [
  "hook",
  "definition",
  "principle",
  "mechanism",
  "configuration",
  "application",
  "limitations",
  "summary",
] as const;
export type LessonStage = (typeof lessonStages)[number];
