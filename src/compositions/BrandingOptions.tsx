import React from "react";
import { AbsoluteFill } from "remotion";
import { Background } from "../components/chrome/Background";
import { Branding } from "../components/chrome/Header";
import { ensureFonts } from "../design/fonts";
import { brandFonts, BrandFontKey, colours, fonts } from "../design/tokens";

ensureFonts();

/** Side-by-side watermark typeface options for sign-off. */
export const BrandingOptions: React.FC = () => (
  <AbsoluteFill>
    <Background />
    {(Object.keys(brandFonts) as BrandFontKey[]).map((k, i) => (
      <div key={k} style={{ position: "absolute", top: 260 + i * 380, left: 0, right: 0, height: 300 }}>
        <div style={{ position: "absolute", left: 72, top: 0, fontFamily: fonts.mono, fontSize: 30, color: colours.text.muted, letterSpacing: "0.1em" }}>
          {String.fromCharCode(65 + i)} · {brandFonts[k].family.toUpperCase()}
        </div>
        <Branding font={k} style={{ top: 70, right: undefined, left: 72, transform: "scale(1.8)", transformOrigin: "left top" }} />
        <Branding font={k} style={{ top: 100 }} />
        <div style={{ position: "absolute", right: 72, top: 180, fontFamily: fonts.mono, fontSize: 24, color: colours.text.faint }}>actual size →↑</div>
      </div>
    ))}
  </AbsoluteFill>
);
