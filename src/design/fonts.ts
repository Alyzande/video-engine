/**
 * Local font loading (no network). Subsets: Latin, Latin-ext (FR/DE), Cyrillic (RU), Greek (Σ, μ, σ).
 * Rendering waits (delayRender) until every face is ready, so no frame is drawn in a fallback font.
 */
import { useEffect, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";
import { brandFonts, fonts } from "./tokens";

const RANGES = {
  latin:
    "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",
  "latin-ext":
    "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF",
  cyrillic: "U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116",
  greek: "U+0370-0377,U+037A-037F,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03FF",
} as const;

const FACES: Array<{ family: string; file: string; weights: number[] }> = [
  { family: fonts.sans, file: "manrope", weights: [400, 600, 800] },
  { family: fonts.mono, file: "jetbrains-mono", weights: [400, 600] },
];

let started = false;
let ready = false;
let resolveReady: () => void = () => {};
const readyPromise = new Promise<void>((r) => (resolveReady = r));

/** True once all faces are loaded. Text measurement must wait for this (measureText caches results). */
export function useFontsReady(): boolean {
  const [ok, setOk] = useState(ready);
  useEffect(() => {
    if (!ok) readyPromise.then(() => setOk(true));
  }, [ok]);
  return ok;
}

export function ensureFonts(): void {
  if (started || typeof document === "undefined") return;
  started = true;
  const handle = delayRender("Loading fonts");
  const loads: Promise<FontFace>[] = [];
  for (const face of FACES) {
    for (const w of face.weights) {
      for (const [subset, range] of Object.entries(RANGES)) {
        const ff = new FontFace(face.family, `url(${staticFile(`fonts/${face.file}-${subset}-${w}-normal.woff2`)}) format("woff2")`, {
          weight: String(w),
          style: "normal",
          unicodeRange: range,
        });
        document.fonts.add(ff);
        loads.push(ff.load());
      }
    }
  }
  for (const b of Object.values(brandFonts)) {
    const ff = new FontFace(b.family, `url(${staticFile(`fonts/${b.file}.woff2`)}) format("woff2")`, {
      weight: String(b.weight),
      style: b.style,
    });
    document.fonts.add(ff);
    loads.push(ff.load());
  }
  Promise.all(loads)
    .then(() => {
      ready = true;
      resolveReady();
      continueRender(handle);
    })
    .catch((err) => {
      console.error("Font loading failed", err);
      ready = true;
      resolveReady();
      continueRender(handle);
    });
}
