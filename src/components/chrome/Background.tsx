import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { mulberry32, withAlpha } from "../../animation";
import { colours, video } from "../../design/tokens";

/**
 * Deep-lagoon gradient, slow ambient blooms, dot lattice and drifting dust.
 * All motion is a pure function of the frame; particles come from a seeded PRNG.
 */
export const Background: React.FC<{ seed?: number; particles?: number }> = ({ seed = 7, particles = 46 }) => {
  const frame = useCurrentFrame();
  const t = frame / video.fps;

  const dust = useMemo(() => {
    const r = mulberry32(seed);
    return Array.from({ length: particles }, () => ({
      x: r() * video.width,
      y: r() * video.height,
      size: 1.2 + r() * 2.2,
      vx: (r() - 0.5) * 6,
      vy: -2 - r() * 6,
      phase: r() * Math.PI * 2,
      alpha: 0.15 + r() * 0.35,
    }));
  }, [seed, particles]);

  const bx = 78 + Math.sin(t * 0.13) * 6;
  const by = 18 + Math.cos(t * 0.11) * 4;

  return (
    <AbsoluteFill
      style={{
        background: [
          `radial-gradient(ellipse 70% 38% at ${bx}% ${by}%, ${withAlpha(colours.bg.bloom, 0.55)} 0%, transparent 70%)`,
          `radial-gradient(ellipse 80% 40% at 12% 88%, ${withAlpha(colours.bg.bloomWarm, 0.45)} 0%, transparent 70%)`,
          `radial-gradient(ellipse 60% 30% at 50% 50%, ${withAlpha("#0F6B6B", 0.12)} 0%, transparent 75%)`,
          `linear-gradient(180deg, ${colours.bg.raised} 0%, ${colours.bg.base} 55%, #041214 100%)`,
        ].join(","),
      }}
    >
      <svg width={video.width} height={video.height} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <pattern id="lattice" width={36} height={36} patternUnits="userSpaceOnUse">
            <circle cx={18} cy={18} r={1.3} fill="rgba(230,246,245,0.09)" />
          </pattern>
          <radialGradient id="vignette" cx="50%" cy="45%" r="75%">
            <stop offset="60%" stopColor="#000" stopOpacity={0} />
            <stop offset="100%" stopColor="#000" stopOpacity={0.45} />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#lattice)" />
        {dust.map((p, i) => {
          const x = (((p.x + p.vx * t) % video.width) + video.width) % video.width;
          const y = (((p.y + p.vy * t) % video.height) + video.height) % video.height;
          const twinkle = 0.6 + 0.4 * Math.sin(t * 0.9 + p.phase);
          return <circle key={i} cx={x} cy={y} r={p.size} fill={colours.text.primary} opacity={p.alpha * twinkle} />;
        })}
        <rect width="100%" height="100%" fill="url(#vignette)" />
      </svg>
    </AbsoluteFill>
  );
};
