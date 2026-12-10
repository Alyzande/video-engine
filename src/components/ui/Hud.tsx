import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, type } from "../../design/tokens";

/** HUD readout, e.g. ITERATION 3 · Σd² 163.5. Values must come from data, never typed. */
export const Metric: React.FC<{ label: string; value: string; colour?: string }> = ({ label, value, colour = colours.text.warm }) => (
  <span style={{ fontFamily: fonts.mono, fontSize: type.hud, letterSpacing: type.tracking.hud }}>
    <span style={{ color: colours.text.muted }}>{label} </span>
    <span style={{ color: colour, fontWeight: 600 }}>{value}</span>
  </span>
);

const Check: React.FC<{ colour: string }> = ({ colour }) => (
  <svg width={26} height={26} viewBox="0 0 26 26">
    <path d="M5 13.5 L10.5 19 L21 7" fill="none" stroke={colour} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Status badge. Meaning carried by icon + text, not colour alone. */
export const Badge: React.FC<{ text: string; colour?: string; icon?: "check" | "none"; opacity?: number; scale?: number }> = ({
  text,
  colour = colours.accent.success,
  icon = "none",
  opacity = 1,
  scale = 1,
}) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      padding: "10px 26px",
      borderRadius: 999,
      border: `2.5px solid ${colour}`,
      background: withAlpha("#061A1C", 0.9),
      color: colour,
      fontFamily: fonts.mono,
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: type.tracking.label,
      opacity,
      transform: `scale(${scale})`,
    }}
  >
    {icon === "check" && <Check colour={colour} />}
    {text.toUpperCase()}
  </div>
);

const Cycle: React.FC = () => (
  <svg width={46} height={46} viewBox="0 0 46 46">
    <path d="M10 18 A14 14 0 0 1 36 18" fill="none" stroke={colours.text.muted} strokeWidth={3.5} strokeLinecap="round" />
    <path d="M36 28 A14 14 0 0 1 10 28" fill="none" stroke={colours.text.muted} strokeWidth={3.5} strokeLinecap="round" />
    <path d="M31 12 L36.5 18.5 L40 11" fill="none" stroke={colours.text.muted} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M15 34 L9.5 27.5 L6 35" fill="none" stroke={colours.text.muted} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Two-step loop indicator (e.g. ASSIGN ⟲ UPDATE). Active step: filled + bold + underline. */
export const StepCycle: React.FC<{ steps: [string, string]; active: 0 | 1 | null; colours?: [string, string] }> = ({
  steps,
  active,
  colours: cs = [colours.accent.brand, "#FF7F7A"],
}) => (
  <div style={{ display: "flex", alignItems: "center", gap: 18, justifyContent: "center" }}>
    {steps.map((s, i) => {
      const on = active === i;
      const pill = (
        <div
          key={s}
          style={{
            padding: "14px 34px",
            borderRadius: 999,
            border: `2.5px solid ${on ? cs[i] : withAlpha(cs[i], 0.45)}`,
            background: on ? withAlpha(cs[i], 0.18) : "transparent",
            color: on ? colours.text.warm : withAlpha(cs[i], 0.8),
            fontFamily: fonts.mono,
            fontWeight: on ? 600 : 400,
            fontSize: 32,
            letterSpacing: type.tracking.label,
            textDecoration: on ? "underline" : "none",
            textUnderlineOffset: 8,
            textDecorationThickness: 3,
          }}
        >
          {s.toUpperCase()}
        </div>
      );
      return i === 0 ? (
        <React.Fragment key={s}>
          {pill}
          <Cycle />
        </React.Fragment>
      ) : (
        pill
      );
    })}
  </div>
);
