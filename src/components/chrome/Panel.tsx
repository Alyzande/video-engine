import React from "react";
import { useCurrentFrame } from "remotion";
import { progress } from "../../animation";
import { colours, fonts, layout, radius, type } from "../../design/tokens";

/**
 * Instrument panel: translucent fill, hairline border, L-shaped corner brackets,
 * optional header strip with left/right slots (HUD readouts).
 */
export const Panel: React.FC<{
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  headerLeft?: React.ReactNode;
  headerRight?: React.ReactNode;
  startFrame?: number;
  children?: React.ReactNode;
}> = ({ x = layout.panel.x, y = layout.panel.y, w = layout.panel.w, h = layout.panel.h, headerLeft, headerRight, startFrame = 0, children }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, startFrame, 16, "outCubic");
  const b = 34; // bracket arm length
  const bracket = colours.panel.bracket;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        opacity: p,
        transform: `scale(${0.98 + 0.02 * p})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: radius.panel,
          background: colours.panel.fill,
          border: `1.5px solid ${colours.panel.border}`,
          boxShadow: "inset 0 1px 0 rgba(230,246,245,0.06), 0 30px 80px rgba(0,0,0,0.35)",
        }}
      />
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {[
          [0, 0, 1, 1],
          [w, 0, -1, 1],
          [0, h, 1, -1],
          [w, h, -1, -1],
        ].map(([cx, cy, sx, sy], i) => (
          <path
            key={i}
            d={`M ${cx + sx * 4} ${cy + sy * (b + 4)} L ${cx + sx * 4} ${cy + sy * 4} L ${cx + sx * (b + 4)} ${cy + sy * 4}`}
            fill="none"
            stroke={bracket}
            strokeWidth={3}
            strokeLinecap="round"
          />
        ))}
      </svg>
      {(headerLeft || headerRight) && (
        <div
          style={{
            position: "absolute",
            top: 22,
            left: 32,
            right: 32,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: fonts.mono,
            fontSize: type.hud,
            letterSpacing: type.tracking.hud,
            color: colours.text.muted,
            zIndex: 2,
          }}
        >
          <div>{headerLeft}</div>
          <div>{headerRight}</div>
        </div>
      )}
      <div style={{ position: "absolute", inset: 0 }}>{children}</div>
    </div>
  );
};
