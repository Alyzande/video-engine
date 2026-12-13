import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Side-by-side example cards: a title, the metric that matters (tag), and a one-line reason. */
export const CardPair: React.FC<{
  width: number;
  height: number;
  cards: readonly { title: string; tag: string; body: string; colour?: string; big?: string }[];
  reveal?: number;
}> = ({ width, height, cards, reveal = 1 }) => {
  const n = cards.length;
  const gap = 24;
  const side = 30;
  const w = (width - side * 2 - gap * (n - 1)) / n;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {cards.map((c, i) => {
        const t = clamp01(reveal * n - i);
        const col = series.find((s) => s.name === c.colour)?.colour ?? c.colour ?? series[0].colour;
        return (
          <div key={i} style={{ position: "absolute", left: side + i * (w + gap), top: 70, width: w, height: height - 110, opacity: t, transform: `translateY(${(1 - t) * 16}px)`,
            borderRadius: 16, border: `2.5px solid ${withAlpha(col, 0.7)}`, background: withAlpha(col, 0.06), padding: "34px 30px", boxSizing: "border-box",
            display: "flex", flexDirection: "column", gap: 26 }}>
            <div style={{ fontFamily: fonts.sans, fontWeight: 800, fontSize: type.body + 10, color: colours.text.primary, lineHeight: 1.15 }}>{c.title}</div>
            <div style={{ alignSelf: "flex-start", fontFamily: fonts.mono, fontWeight: 700, fontSize: type.hud - 2, color: "#061A1C", background: col, borderRadius: 999, padding: "8px 20px", letterSpacing: "0.06em" }}>
              {c.tag}
            </div>
            {c.big && <div style={{ fontFamily: fonts.sans, fontWeight: 800, fontSize: 150, color: col, lineHeight: 1, letterSpacing: "-0.03em" }}>{c.big}</div>}
            <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: type.body + 2, color: colours.text.warm, lineHeight: 1.3, whiteSpace: "pre-line" }}>{c.body}</div>
          </div>
        );
      })}
    </div>
  );
};
