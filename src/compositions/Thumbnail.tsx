/**
 * Cover image for a lesson (1080×1920, same as the video). Shows the lesson's thumbnail scene
 * frozen at the end of its thumbnail cue, under a large two-line title. Everything important
 * sits inside the central 4:5 area (y 285–1635) in case a feed crops the portrait frame.
 */
import { measureText } from "@remotion/layout-utils";
import React, { useMemo } from "react";
import { AbsoluteFill } from "remotion";
import { Background } from "../components/chrome/Background";
import { Branding } from "../components/chrome/Header";
import { Panel } from "../components/chrome/Panel";
import { ensureFonts, useFontsReady } from "../design/fonts";
import { branding, colours, fonts, layout, type } from "../design/tokens";
import { evaluate } from "../engine/animate";
import { REGISTRY } from "../engine/registry";
import { loadLesson, PreparedElement, prepareScene } from "./LessonVideo";

ensureFonts();

export type ThumbnailProps = { lessonId: string; lang: string };

const PanelElements: React.FC<{ elements: PreparedElement[]; lang: string; sceneId: string; at: number }> = ({ elements, lang, sceneId, at }) => {
  const frame = at; // evaluate the animation state explicitly: a Still has no timeline to freeze
  const P = layout.panel;
  return (
    <div style={{ position: "absolute", left: P.x, top: P.y, width: P.w, height: P.h, overflow: "hidden", borderRadius: 18 }}>
      {elements
        .filter((e) => e.slot === "panel")
        .map((el) => {
          const props = evaluate(el.initial, el.steps, frame, el.from);
          const op = typeof props.opacity === "number" ? props.opacity : 1;
          const box = props.box as { x: number; y: number; w: number; h: number } | undefined;
          const pos = box ? { left: box.x, top: box.y, width: box.w, height: box.h } : { inset: 0 };
          return op > 0 ? (
            <div key={el.id} style={{ position: "absolute", ...pos, opacity: op }}>
              {REGISTRY[el.type](props as Record<string, any>, { width: box?.w ?? P.w, height: box?.h ?? P.h, lang, idPrefix: `thumb-${sceneId}-${el.id}` })}
            </div>
          ) : null;
        })}
    </div>
  );
};

/** Two-tone title on at most two lines: the split that makes the longer line shortest, as large as fits. */
const BigTitle: React.FC<{ text: string; highlight?: string }> = ({ text, highlight }) => {
  const ready = useFontsReady();
  const words = text.split(" ");
  const hStart = highlight ? text.indexOf(highlight) : -1;
  // Character offset of each word, to colour the words inside the highlight.
  const offsets = words.reduce<number[]>((acc, w, k) => (acc.push(k ? acc[k - 1] + words[k - 1].length + 1 : 0), acc), []);
  const isHl = (k: number) => hStart >= 0 && offsets[k] >= hStart && offsets[k] < hStart + highlight!.length;
  const avail = (1080 - 2 * layout.marginX) * 0.96;
  const width = (t: string) => measureText({ text: t, fontFamily: fonts.sans, fontWeight: "800", fontSize: 124, letterSpacing: "-0.03em" }).width;
  let split = words.length;
  let best = width(text);
  if (best > avail) {
    for (let k = 1; k < words.length; k++) {
      const m = Math.max(width(words.slice(0, k).join(" ")), width(words.slice(k).join(" ")));
      if (m < best || split === words.length) { best = m; split = k; }
    }
  }
  const fontSize = ready ? Math.min(124, Math.floor((124 * avail) / best)) : 124;
  const line = (from: number, to: number) =>
    words.slice(from, to).map((w, k) => (
      <span key={k} style={{ color: isHl(from + k) ? colours.accent.brand : undefined }}>{(k ? " " : "") + w}</span>
    ));
  return (
    <div
      style={{
        position: "absolute",
        top: 330,
        left: layout.marginX,
        right: layout.marginX,
        textAlign: "center",
        fontFamily: fonts.sans,
        fontWeight: 800,
        fontSize,
        lineHeight: 1.04,
        letterSpacing: "-0.03em",
        color: colours.text.primary,
        whiteSpace: "nowrap",
      }}
    >
      <div>{line(0, split)}</div>
      {split < words.length && <div>{line(split, words.length)}</div>}
    </div>
  );
};

export const Thumbnail: React.FC<ThumbnailProps> = ({ lessonId, lang }) => {
  const { lesson, data, strings, timeline } = useMemo(() => loadLesson(lessonId, lang), [lessonId, lang]);
  const th = lesson.thumbnail;
  const idx = lesson.scenes.findIndex((s) => s.id === th.scene);
  if (idx < 0) throw new Error(`thumbnail scene "${th.scene}" not found`);
  const scene = lesson.scenes[idx];
  const rs = timeline.scenes[idx];
  const cue = timeline.cues.find((c) => c.id === th.cue);
  if (!cue) throw new Error(`thumbnail cue "${th.cue}" not found`);
  const elements = useMemo(() => prepareScene(scene, rs, data, strings), [scene, rs, data, strings]);
  const freezeAt = Math.min(rs.endFrame - 1, cue.speechEndFrame + 30); // let the cue's animations settle
  const title = String(strings[th.titleKey ?? lesson.titleKey]);
  const highlight = strings["thumb.highlight"] ? String(strings["thumb.highlight"]) : undefined;

  return (
    <AbsoluteFill style={{ backgroundColor: colours.bg.base }}>
      <Background />
      <Branding />
      <div
        style={{
          position: "absolute",
          top: 262,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: fonts.mono,
          fontWeight: 600,
          fontSize: type.label,
          letterSpacing: type.tracking.label,
          color: colours.accent.brand,
        }}
      >
        <span style={{ color: colours.text.faint }}>[ </span>
        {String(strings[lesson.categoryKey] ?? "").toUpperCase()}
        <span style={{ color: colours.text.faint }}> ]</span>
      </div>
      <BigTitle text={title} highlight={highlight} />
      <Panel startFrame={-1000} />
      <PanelElements elements={elements} lang={lang} sceneId={scene.id} at={freezeAt} />
      <div
        style={{
          position: "absolute",
          top: layout.panel.y + layout.panel.h + 64,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: fonts.mono,
          fontWeight: 600,
          fontSize: 30,
          letterSpacing: "0.18em",
          color: colours.text.muted,
        }}
      >
        {String(strings["thumb.tagline"] ?? branding.tagline).toUpperCase()}
      </div>
    </AbsoluteFill>
  );
};
