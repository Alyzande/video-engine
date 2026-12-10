import React from "react";
import { useCurrentFrame } from "remotion";
import { fadeInOut } from "../../animation";
import { colours, fonts, layout, motion, type } from "../../design/tokens";

export type CaptionCue = {
  text: string;
  startFrame: number;
  endFrame: number;
  /** Words/phrases to emphasise (bold + colour). Matching is case-insensitive. */
  emphasis?: { phrase: string; colour?: string }[];
};

function renderWithEmphasis(text: string, emphasis: CaptionCue["emphasis"] = []) {
  if (!emphasis.length) return text;
  const escaped = emphasis.map((e) => e.phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp(`(${escaped.join("|")})`, "giu");
  return text.split(re).map((part, i) => {
    const hit = emphasis.find((e) => e.phrase.toLowerCase() === part.toLowerCase());
    return hit ? (
      <span key={i} style={{ fontWeight: 800, color: hit.colour ?? colours.accent.brand }}>
        {part}
      </span>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    );
  });
}

/** Burned-in caption: one cue visible at a time, short cross-fade, max two lines. */
export const Caption: React.FC<{ cues: CaptionCue[] }> = ({ cues }) => {
  const frame = useCurrentFrame();
  const f = motion.captionFadeFrames;
  const cue = cues.find((c) => frame >= c.startFrame - f && frame < c.endFrame + f);
  if (!cue) return null;
  const o = fadeInOut(frame, cue.startFrame - f, f, cue.endFrame, f);
  return (
    <div
      style={{
        position: "absolute",
        top: layout.captionY,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: o,
      }}
    >
      <div
        style={{
          maxWidth: layout.captionMaxWidth,
          padding: "20px 34px",
          borderRadius: 18,
          background: "rgba(3,14,16,0.82)",
          border: "1.5px solid rgba(230,246,245,0.08)",
          fontFamily: fonts.sans,
          fontWeight: 600,
          fontSize: type.caption,
          lineHeight: type.lineHeight.caption,
          color: colours.text.primary,
          textAlign: "center",
          textWrap: "balance",
        }}
      >
        {renderWithEmphasis(cue.text, cue.emphasis)}
      </div>
    </div>
  );
};
