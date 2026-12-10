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

/** Keep hyphenated terms (k-means++, K-Means) on one line. */
function noBreakHyphens(text: string, keyBase: string): React.ReactNode[] {
  return text.split(/(\S*-\S*)/u).map((t, i) =>
    t.includes("-") ? <span key={`${keyBase}-${i}`} style={{ whiteSpace: "nowrap" }}>{t}</span> : <React.Fragment key={`${keyBase}-${i}`}>{t}</React.Fragment>
  );
}

function renderWithEmphasis(text: string, emphasis: CaptionCue["emphasis"] = []) {
  if (!emphasis.length) return noBreakHyphens(text, "p");
  const escaped = emphasis.map((e) => e.phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp(`(${escaped.join("|")})`, "giu");
  return text.split(re).map((part, i) => {
    const hit = emphasis.find((e) => e.phrase.toLowerCase() === part.toLowerCase());
    return hit ? (
      <span key={i} style={{ fontWeight: 800, color: hit.colour ?? colours.accent.brand, whiteSpace: "nowrap" }}>
        {part}
      </span>
    ) : (
      <React.Fragment key={i}>{noBreakHyphens(part, String(i))}</React.Fragment>
    );
  });
}

/** Burned-in caption: one cue visible at a time, short cross-fade, max two lines. */
export const Caption: React.FC<{ cues: CaptionCue[] }> = ({ cues }) => {
  const frame = useCurrentFrame();
  const f = motion.captionFadeFrames;
  // Latest cue that has started; consecutive cues switch instantly, gaps fade.
  let idx = -1;
  for (let i = 0; i < cues.length; i++) if (cues[i].startFrame - f <= frame) idx = i;
  if (idx < 0) return null;
  const cue = cues[idx];
  const prev = cues[idx - 1];
  const next = cues[idx + 1];
  if (next && frame >= next.startFrame) return null;
  if (frame >= cue.endFrame + f) return null;
  const joinedBefore = prev && cue.startFrame - prev.endFrame <= f;
  const joinedAfter = next && next.startFrame - cue.endFrame <= f;
  const fin = joinedBefore ? 1 : fadeInOut(frame, cue.startFrame - f, f);
  const fout = joinedAfter ? 1 : 1 - Math.min(1, Math.max(0, (frame - cue.endFrame) / f));
  const o = fin * fout;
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
