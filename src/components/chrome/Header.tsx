import React from "react";
import { fitText } from "@remotion/layout-utils";
import { useCurrentFrame } from "remotion";
import { progress } from "../../animation";
import { useFontsReady } from "../../design/fonts";
import { brandFonts, BrandFontKey, branding, colours, fonts, layout, LessonStage, lessonStages, type } from "../../design/tokens";

/** Personal-brand watermark, top right. Typeface chosen in tokens (`branding.font`). */
export const Branding: React.FC<{ name?: string; font?: BrandFontKey; style?: React.CSSProperties }> = ({ name = branding.name, font = branding.font, style }) => {
  const bf = brandFonts[font];
  return (
  <div
    style={{
      position: "absolute",
      top: layout.brandingY - 28,
      right: layout.marginX,
      display: "flex",
      alignItems: "center",
      gap: 14,
      height: 60,
      padding: "0 26px 0 18px",
      borderRadius: 999,
      border: `1.5px solid ${colours.panel.border}`,
      background: "rgba(6,26,28,0.6)",
      fontFamily: `"${bf.family}"`,
      fontWeight: bf.weight,
      fontStyle: bf.style,
      fontSize: bf.size,
      color: colours.text.warm,
      ...style,
    }}
  >
    <svg width={26} height={26} viewBox="0 0 26 26">
      {/* Mark: three nested lagoon arcs, original to this brand */}
      <path d="M3 20 A10 10 0 0 1 23 20" fill="none" stroke={colours.accent.brand} strokeWidth={3} strokeLinecap="round" />
      <path d="M8 20 A5 5 0 0 1 18 20" fill="none" stroke="#FF7F7A" strokeWidth={3} strokeLinecap="round" />
      <circle cx={13} cy={20} r={2.2} fill={colours.text.warm} />
    </svg>
    <span style={{ lineHeight: 1, paddingBottom: 2 }}>{name}</span>
  </div>
  );
};

/**
 * Lesson rail: signature progress indicator showing the educational stage.
 * Segment widths are equal; current stage fills according to `stageProgress` (0–1).
 */
export const LessonRail: React.FC<{
  stage: LessonStage;
  stageProgress?: number;
  stageLabel: string;
  activeStages?: readonly LessonStage[];
}> = ({ stage, stageProgress = 1, stageLabel, activeStages = lessonStages }) => {
  const idx = activeStages.indexOf(stage);
  const n = activeStages.length;
  const w = 1080 - layout.marginX * 2;
  const gap = 8;
  const seg = (w - gap * (n - 1)) / n;
  return (
    <div style={{ position: "absolute", top: layout.railY, left: layout.marginX, width: w }}>
      <svg width={w} height={8}>
        {activeStages.map((s, i) => {
          const fill = i < idx ? 1 : i === idx ? stageProgress : 0;
          return (
            <g key={s}>
              <rect x={i * (seg + gap)} y={1} width={seg} height={6} rx={3} fill="rgba(230,246,245,0.14)" />
              <rect x={i * (seg + gap)} y={1} width={seg * fill} height={6} rx={3} fill={colours.accent.brand} />
            </g>
          );
        })}
      </svg>
      <div
        style={{
          marginTop: 14,
          fontFamily: fonts.mono,
          fontSize: type.label,
          letterSpacing: type.tracking.hud,
          color: colours.text.muted,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>{stageLabel.toUpperCase()}</span>
        <span>
          {String(idx + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
};

/** Category tag: mono, bracketed, accent-coloured. e.g. [ 01 · UNSUPERVISED LEARNING ] */
export const CategoryLabel: React.FC<{ text: string; index?: number; colour?: string; startFrame?: number }> = ({
  text,
  index,
  colour = colours.accent.brand,
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, startFrame, 14, "outCubic");
  return (
    <div
      style={{
        position: "absolute",
        top: layout.labelY,
        left: 0,
        right: 0,
        textAlign: "center",
        fontFamily: fonts.mono,
        fontWeight: 600,
        fontSize: type.label,
        letterSpacing: type.tracking.label,
        color: colour,
        opacity: p,
        transform: `translateY(${(1 - p) * 12}px)`,
      }}
    >
      <span style={{ color: colours.text.faint }}>[ </span>
      {index !== undefined ? `${String(index).padStart(2, "0")} · ` : ""}
      {text.toUpperCase()}
      <span style={{ color: colours.text.faint }}> ]</span>
    </div>
  );
};

/** Two-tone title. `highlight` is a substring of `text` drawn in the accent colour. */
export const Title: React.FC<{ text: string; highlight?: string; colour?: string; startFrame?: number; size?: number }> = ({
  text,
  highlight,
  colour = colours.accent.brand,
  startFrame = 0,
  size = type.title,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, startFrame + 4, 18, "outCubic");
  // Shrink to fit one line (down to 64px); beyond that the title wraps (flagged by QA checks).
  const fontsReady = useFontsReady();
  const fitted = !fontsReady ? size : fitText({ text, withinWidth: 1080 - layout.marginX * 2 - 8, fontFamily: fonts.sans, fontWeight: "800", letterSpacing: "-0.02em" }).fontSize;
  size = Math.max(64, Math.min(size, Math.floor(fitted)));
  const i = highlight ? text.indexOf(highlight) : -1;
  const parts =
    i >= 0 && highlight
      ? [text.slice(0, i), highlight, text.slice(i + highlight.length)]
      : [text, "", ""];
  return (
    <div
      style={{
        position: "absolute",
        top: layout.titleY,
        left: layout.marginX,
        right: layout.marginX,
        textAlign: "center",
        fontFamily: fonts.sans,
        fontWeight: 800,
        fontSize: size,
        lineHeight: type.lineHeight.title,
        letterSpacing: "-0.02em",
        color: colours.text.warm,
        textWrap: "balance",
        opacity: p,
        transform: `translateY(${(1 - p) * 18}px)`,
      }}
    >
      {parts[0]}
      <span style={{ color: colour }}>{parts[1]}</span>
      {parts[2]}
    </div>
  );
};
