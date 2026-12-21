/**
 * The single generic composition. Every video = LessonVideo({ lessonId, lang }).
 * Nothing in here is specific to any topic.
 */
import React, { useMemo } from "react";
import { AbsoluteFill, Audio, CalculateMetadataFunction, Sequence, staticFile, useCurrentFrame } from "remotion";
import { progress } from "../animation";
import { Background } from "../components/chrome/Background";
import { Caption, CaptionCue } from "../components/chrome/Caption";
import { Branding, CategoryLabel, LessonRail, Title } from "../components/chrome/Header";
import { Panel } from "../components/chrome/Panel";
import { ensureFonts } from "../design/fonts";
import { colours, fonts, layout, LessonStage, series, type, video } from "../design/tokens";
import { expand, prepare, evaluate, TimedStep } from "../engine/animate";
import { DataBag, resolveRef } from "../engine/refs";
import { REGISTRY } from "../engine/registry";
import { Lesson, SceneSpec, Strings } from "../engine/schema";
import { AudioManifest, buildTimeline, ResolvedScene, Timeline } from "../engine/timeline";
import { LESSONS } from "../lessons";

ensureFonts();

/**
 * voice: omit for a silent video with estimated timing; otherwise the folder name under
 * public/audio/<lang>/<lesson>/ (e.g. "alyzande", "google"). calculateMetadata loads its
 * manifest.json and passes it on as `audio`, so timing follows the real recording.
 */
export type LessonVideoProps = { lessonId: string; lang: string; voice?: string; audio?: AudioManifest };

const TRANS = 9; // crossfade frames between scenes

export function loadLesson(lessonId: string, lang: string, audio?: AudioManifest) {
  const b = LESSONS[lessonId];
  if (!b) throw new Error(`Unknown lesson ${lessonId}`);
  const strings = b.strings[lang];
  if (!strings) throw new Error(`Lesson ${lessonId} has no "${lang}" language file`);
  const data = { ...b.data, ...(b.dataByLang?.[lang] ?? {}) };
  const timeline = buildTimeline(b.lesson, strings, data, lang, video.fps, audio);
  return { ...b, data, strings, timeline };
}

export const calculateLessonMetadata: CalculateMetadataFunction<LessonVideoProps> = async ({ props }) => {
  let audio: AudioManifest | undefined;
  if (props.voice) {
    const short = props.lessonId.split(".").pop();
    const url = staticFile(`audio/${props.lang}/${short}/${props.voice}/manifest.json`);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`No narration for voice "${props.voice}": ${url} not found. Run the splitter or TTS step first.`);
    audio = (await res.json()) as AudioManifest;
    const { lesson } = LESSONS[props.lessonId];
    const missing = lesson.scenes.flatMap((s) => s.cues.map((c) => c.id)).filter((id) => !audio![id]);
    if (missing.length) throw new Error(`Voice "${props.voice}" is missing clips for: ${missing.join(", ")}`);
  }
  const { timeline } = loadLesson(props.lessonId, props.lang, audio);
  return { durationInFrames: timeline.durationInFrames + TRANS, props: { ...props, audio } };
};

const accentColour = (name: string) => (name === "brand" ? colours.accent.brand : series.find((s) => s.name === name)?.colour ?? name);

export type PreparedElement = { id: string; slot: string; type: string; initial: Record<string, unknown>; steps: TimedStep[]; from: Record<string, unknown>[] };

function resolveTween(t: Record<string, number | string>, data: DataBag, strings: Strings, where: string): Record<string, number> {
  const out = resolveRef(t, data, strings, where) as Record<string, unknown>;
  for (const [k, v] of Object.entries(out)) if (typeof v !== "number") throw new Error(`${where}.${k}: tween target is not a number`);
  return out as Record<string, number>;
}

export function prepareScene(scene: SceneSpec, rs: ResolvedScene, data: DataBag, strings: Strings): PreparedElement[] {
  return Object.entries(scene.elements).map(([id, el]) => {
    const where = `${scene.id}.${id}`;
    const initial = { opacity: 1, ...(resolveRef(el.props, data, strings, where) as Record<string, unknown>) };
    const steps: TimedStep[] = scene.actions
      .map((a, i) => ({ a, r: rs.actions[i] }))
      .filter(({ a }) => a.target === id)
      .map(({ a, r }) => {
        const resolved = { ...a, args: resolveRef(a.args ?? {}, data, strings, `${where}:args`) as Record<string, unknown>, set: a.set ? (resolveRef(a.set, data, strings, `${where}:set`) as Record<string, unknown>) : undefined, tween: a.tween ? resolveTween(a.tween, data, strings, `${where}:tween`) : undefined };
        const step = expand(resolved);
        return { ...step, startFrame: r.startFrame, endFrame: r.endFrame, ease: a.ease };
      })
      .sort((x, y) => x.startFrame - y.startFrame);
    for (const a of scene.actions) if (!scene.elements[a.target]) throw new Error(`${scene.id}: action targets unknown element "${a.target}"`);
    if (!REGISTRY[el.type]) throw new Error(`${where}: unknown element type "${el.type}"`);
    return { id, slot: el.slot, type: el.type, initial, steps, from: prepare(initial, steps) };
  });
}

const SceneView: React.FC<{
  scene: SceneSpec;
  rs: ResolvedScene;
  elements: PreparedElement[];
  strings: Strings;
  lang: string;
  lesson: Lesson;
  isFirst: boolean;
  isLast: boolean;
}> = ({ scene, rs, elements, strings, lang, isFirst, isLast }) => {
  const frame = useCurrentFrame();
  if (frame < rs.startFrame || frame >= rs.endFrame + (isLast ? TRANS : TRANS)) return null;
  const fadeIn = isFirst ? 1 : progress(frame, rs.startFrame, TRANS, "inOutSine");
  const fadeOut = isLast ? 1 : 1 - progress(frame, rs.endFrame, TRANS, "inOutSine");
  const accent = accentColour(scene.accent);
  const P = layout.panel;

  const render = (el: PreparedElement, width: number, height: number, centred = false) => {
    const props = evaluate(el.initial, el.steps, frame, el.from);
    const op = typeof props.opacity === "number" ? props.opacity : 1;
    if (op <= 0) return null;
    // Optional `box: {x, y, w, h}` places an element in part of its slot (e.g. plot above, diagram below).
    const box = props.box as { x: number; y: number; w: number; h: number } | undefined;
    const pos = box ? { left: box.x, top: box.y, width: box.w, height: box.h } : { inset: 0 };
    return (
      <div key={el.id} style={{ position: "absolute", ...pos, opacity: op, ...(centred ? { display: "flex", justifyContent: "center", alignItems: "center" } : {}) }}>
        {REGISTRY[el.type](props as Record<string, any>, { width: box?.w ?? width, height: box?.h ?? height, lang, idPrefix: `${scene.id}-${el.id}` })}
      </div>
    );
  };
  const slot = (name: string) => elements.filter((e) => e.slot === name);

  return (
    <>
      {/* Panel content: incoming scene fades in over the outgoing one (identical pixels don't flicker). */}
      <AbsoluteFill style={{ opacity: fadeIn }}>
        <div style={{ position: "absolute", left: P.x, top: P.y, width: P.w, height: P.h, overflow: "hidden", borderRadius: 18 }}>
          {slot("panel").map((e) => render(e, P.w, P.h))}
        </div>
        {slot("overlay").map((e) => render(e, video.width, video.height))}
      </AbsoluteFill>
      {/* Header layer: proper crossfade. */}
      <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
        <CategoryLabel text={String(strings[scene.labelKey] ?? scene.labelKey)} index={rs.index + 1} colour={accent} startFrame={isFirst ? 0 : rs.startFrame - 100} />
        <Title
          text={String(strings[scene.titleKey] ?? scene.titleKey)}
          highlight={scene.titleHighlightKey ? String(strings[scene.titleHighlightKey]) : undefined}
          colour={accent}
          startFrame={isFirst ? 0 : rs.startFrame - 100}
        />
        <div style={{ position: "absolute", top: 482, left: 0, right: 0, height: 96, display: "flex", justifyContent: "center", alignItems: "center" }}>
          {slot("sub").map((e) => (
            <div key={e.id} style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "center", alignItems: "center" }}>
              {render(e, video.width, 96, true)}
            </div>
          ))}
        </div>
        {(["panelHeaderLeft", "panelHeaderRight"] as const).map((name) => (
          <div
            key={name}
            style={{
              position: "absolute",
              top: P.y + 22,
              ...(name === "panelHeaderLeft" ? { left: P.x + 32 } : { right: video.width - (P.x + P.w) + 32 }),
              height: 40,
              width: P.w / 2 - 40,
              display: "flex",
              justifyContent: name === "panelHeaderLeft" ? "flex-start" : "flex-end",
              fontFamily: fonts.mono,
              fontSize: type.hud,
            }}
          >
            {slot(name).map((e) => (
              <div key={e.id} style={{ position: "relative" }}>
                {(() => {
                  const props = evaluate(e.initial, e.steps, frame, e.from);
                  const op = typeof props.opacity === "number" ? props.opacity : 1;
                  return op > 0 ? <div style={{ opacity: op }}>{REGISTRY[e.type](props as Record<string, any>, { width: P.w / 2, height: 40, lang, idPrefix: e.id })}</div> : null;
                })()}
              </div>
            ))}
          </div>
        ))}
      </AbsoluteFill>
    </>
  );
};

export const LessonVideo: React.FC<LessonVideoProps> = ({ lessonId, lang, audio }) => {
  const frame = useCurrentFrame();
  const { lesson, data, strings, timeline } = useMemo(() => loadLesson(lessonId, lang, audio), [lessonId, lang, audio]);
  const prepared = useMemo(() => lesson.scenes.map((s, i) => prepareScene(s, timeline.scenes[i], data, strings)), [lesson, timeline, data, strings]);

  const current = timeline.scenes.find((s) => frame >= s.startFrame && frame < s.endFrame) ?? timeline.scenes[timeline.scenes.length - 1];
  const scene = lesson.scenes[current.index];
  const stages = [...new Set(lesson.scenes.map((s) => s.stage))] as LessonStage[];
  const sameStage = timeline.scenes.filter((s) => lesson.scenes[s.index].stage === scene.stage);
  const stageStart = sameStage[0].startFrame;
  const stageEnd = sameStage[sameStage.length - 1].endFrame;
  const stageProgress = Math.min(1, Math.max(0, (frame - stageStart) / (stageEnd - stageStart)));

  const cues: CaptionCue[] = timeline.cues.flatMap((c) => c.chunks.map((ch) => ({ text: ch.text, startFrame: ch.startFrame, endFrame: ch.endFrame, emphasis: ch.emphasis.map((phrase) => ({ phrase })) })));
  const panelVisible = scene.panel;

  return (
    <AbsoluteFill style={{ backgroundColor: colours.bg.base }}>
      <Background />
      <Branding />
      <LessonRail stage={scene.stage} stageProgress={stageProgress} stageLabel={String(strings[`stage.${scene.stage}`] ?? scene.stage)} activeStages={stages} />
      {panelVisible && <Panel startFrame={0} />}
      {lesson.scenes.map((s, i) => (
        <SceneView key={s.id} scene={s} rs={timeline.scenes[i]} elements={prepared[i]} strings={strings} lang={lang} lesson={lesson} isFirst={i === 0} isLast={i === lesson.scenes.length - 1} />
      ))}
      <Caption cues={cues} />
      {timeline.cues.map((c) =>
        c.audioFile ? (
          <Sequence key={c.id} from={c.startFrame} durationInFrames={c.endFrame - c.startFrame + TRANS} layout="none">
            <Audio src={staticFile(c.audioFile)} />
          </Sequence>
        ) : null
      )}
    </AbsoluteFill>
  );
};

export type { Timeline };
