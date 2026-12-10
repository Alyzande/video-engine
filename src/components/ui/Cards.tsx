import React from "react";
import { colours, fonts, series, type } from "../../design/tokens";
import { shapePath } from "../markers/Marker";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Numbered recap list with staggered reveal. Each item carries a shape marker (not colour alone). */
export const SummaryCard: React.FC<{ width: number; height: number; items: readonly string[]; reveal?: number }> = ({ width, height, items, reveal = 1 }) => {
  const n = items.length;
  const top = 96;
  const rowH = Math.min(118, (height - top - 30) / n);
  return (
    <div style={{ position: "absolute", left: 48, right: 48, top, width: width - 96 }}>
      {items.map((text, i) => {
        const t = clamp01((reveal - (0.6 * i) / Math.max(1, n - 1)) / 0.4);
        const s = series[i % series.length];
        return (
          <div key={i} style={{ height: rowH, display: "flex", alignItems: "center", gap: 28, opacity: t, transform: `translateX(${(1 - t) * 24}px)` }}>
            <svg width={44} height={44} viewBox="-22 -22 44 44" style={{ flex: "none" }}>
              <path d={shapePath(s.shape, 13)} fill={s.colour} />
            </svg>
            <span style={{ fontFamily: fonts.mono, color: colours.text.faint, fontSize: type.hud, width: 44 }}>{String(i + 1).padStart(2, "0")}</span>
            <span style={{ fontFamily: fonts.sans, fontWeight: 600, color: colours.text.primary, fontSize: type.body, lineHeight: 1.25 }}>{text}</span>
          </div>
        );
      })}
    </div>
  );
};

/**
 * Minimal equation line: parts with optional subscript/superscript and colour.
 * Mathematical notation is language-neutral; any words should come from i18n.
 */
export type EqPart = { text: string; sub?: string; sup?: string; colour?: string; mono?: boolean };
export const Equation: React.FC<{ parts: readonly EqPart[]; size?: number; opacity?: number }> = ({ parts, size = 46, opacity = 1 }) => (
  <div style={{ display: "flex", justifyContent: "center", alignItems: "baseline", gap: 2, opacity, fontFamily: fonts.sans, fontWeight: 600, fontSize: size, color: colours.text.warm }}>
    {parts.map((p, i) => (
      <span key={i} style={{ color: p.colour ?? undefined, fontFamily: p.mono ? fonts.mono : undefined, whiteSpace: "pre" }}>
        {p.text}
        {p.sub && <sub style={{ fontSize: "0.6em", verticalAlign: "-0.35em" }}>{p.sub}</sub>}
        {p.sup && <sup style={{ fontSize: "0.6em", verticalAlign: "0.6em" }}>{p.sup}</sup>}
      </span>
    ))}
  </div>
);
