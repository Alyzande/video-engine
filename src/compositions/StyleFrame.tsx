/**
 * Phase 2 sign-off: style frames and a short motion sample, built from the real
 * component library and the real K-means data. Not part of the final lesson pipeline
 * (that is LessonVideo, Phase 5), but uses exactly the same pieces.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { progress, stagger } from "../animation";
import { Background } from "../components/chrome/Background";
import { Caption, CaptionCue } from "../components/chrome/Caption";
import { Branding, CategoryLabel, LessonRail, Title } from "../components/chrome/Header";
import { Panel } from "../components/chrome/Panel";
import { ScatterPlot } from "../components/charts/ScatterPlot";
import { Badge, Metric, StepCycle } from "../components/ui/Hud";
import { ensureFonts } from "../design/fonts";
import { colours, layout, LessonStage } from "../design/tokens";
import kmeans from "../../data/generated/kmeans.json";
import en from "../../i18n/en/kmeans.json";

ensureFonts();

const t = en as Record<string, any>;
const P = layout.panel;
const fmt = (v: number) => v.toLocaleString("en-GB", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** Stills render frame 0: start entrances well before it so everything is fully visible. */
const S = -1000;

export type StyleFrameProps = { variant: "intro" | "assign" | "converged" };

const Shell: React.FC<{ stage: LessonStage; stageProgress?: number; children: React.ReactNode }> = ({ stage, stageProgress = 0.5, children }) => (
  <AbsoluteFill>
    <Background />
    <Branding />
    <LessonRail stage={stage} stageProgress={stageProgress} stageLabel={t[`stage.${stage}`]} />
    {children}
  </AbsoluteFill>
);

const still = (text: string, emphasis: string[] = []): CaptionCue[] => [
  { text, startFrame: -100, endFrame: 100000, emphasis: emphasis.map((phrase) => ({ phrase })) },
];

export const StyleFrame: React.FC<StyleFrameProps> = ({ variant }) => {
  const pts = kmeans.points;
  const dom = kmeans.domain;
  const its = kmeans.demo.iterations;

  if (variant === "intro") {
    return (
      <Shell stage="hook" stageProgress={0.6}>
        <CategoryLabel startFrame={S} text={t.category} index={1} />
        <Title startFrame={S} text={t["lesson.title"]} highlight={t["lesson.titleHighlight"]} size={96} />
        <Panel startFrame={S} headerLeft={<Metric label={t["hud.points"]} value={String(pts.length)} />} headerRight={<Metric label="K" value="?" />}>
          <ScatterPlot width={P.w} height={P.h} points={pts} domain={dom} />
        </Panel>
        <Caption cues={still(t["sf.intro.caption"], t["sf.intro.emphasis"])} />
      </Shell>
    );
  }

  if (variant === "assign") {
    const it = its[1];
    return (
      <Shell stage="mechanism" stageProgress={0.35}>
        <CategoryLabel startFrame={S} text={t["sf.assign.label"]} index={4} colour={colours.accent.brand} />
        <Title startFrame={S} text={t["sf.assign.title"]} highlight={t["sf.assign.highlight"]} />
        <div style={{ position: "absolute", top: 492, left: 0, right: 0 }}>
          <StepCycle steps={[t["step.assign"], t["step.update"]]} active={0} />
        </div>
        <Panel startFrame={S}
          headerLeft={<Metric label={t["hud.iteration"]} value={String(it.iteration + 1)} />}
          headerRight={<Metric label={t["hud.wcss"]} value={fmt(it.wcss)} colour={colours.accent.brand} />}
        >
          <ScatterPlot width={P.w} height={P.h} points={pts} domain={dom} assignments={it.assignments} centroids={it.centroids} connectors={1} voronoi={1} />
        </Panel>
        <Caption cues={still(t["sf.assign.caption"], t["sf.assign.emphasis"])} />
      </Shell>
    );
  }

  const last = its[its.length - 1];
  const trails = [0, 1, 2].map((j) => [...its.map((i) => i.centroids[j]), last.updatedCentroids[j]]);
  return (
    <Shell stage="mechanism" stageProgress={1}>
      <CategoryLabel startFrame={S} text={t["sf.converged.label"]} index={6} colour="#FF7F7A" />
      <Title startFrame={S} text={t["sf.converged.title"]} highlight={t["sf.converged.highlight"]} colour="#FF7F7A" />
      <div style={{ position: "absolute", top: 492, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Badge text={t["badge.converged"]} icon="check" />
      </div>
      <Panel startFrame={S}
        headerLeft={<Metric label={t["hud.iteration"]} value={String(last.iteration + 1)} />}
        headerRight={<Metric label={t["hud.wcss"]} value={fmt(last.wcssAfterUpdate)} colour={colours.accent.success} />}
      >
        <ScatterPlot width={P.w} height={P.h} points={pts} domain={dom} assignments={last.assignments} centroids={last.updatedCentroids} connectors={1} voronoi={1} trails={trails} />
      </Panel>
      <Caption cues={still(t["sf.converged.caption"], t["sf.converged.emphasis"])} />
    </Shell>
  );
};

/**
 * ~15 s motion sample: reveal → random init → genuine assign/update iterations → converged.
 * Timing is hand-placed here; in the real pipeline it comes from narration cues.
 */
export const MOTION_INTRO = 90;
export const MOTION_STEP = 84;
export const motionSampleDuration = () => MOTION_INTRO + kmeans.demo.iterations.length * MOTION_STEP + 75;

export const MotionSample: React.FC = () => {
  const frame = useCurrentFrame();
  const pts = kmeans.points;
  const dom = kmeans.domain;
  const its = kmeans.demo.iterations;
  const n = pts.length;

  const reveal = pts.map((_, i) => progress(frame, stagger(i, n, 8, 34), 14, "outBack"));
  const initT = progress(frame, 56, 18, "outBack");
  const ticks = progress(frame, 60, 12) * (1 - progress(frame, 80, 12));

  const local = frame - MOTION_INTRO;
  const k = Math.max(0, Math.min(its.length - 1, Math.floor(local / MOTION_STEP)));
  const f = local - k * MOTION_STEP; // frame within step
  const it = its[k];
  const started = local >= 0;
  const assignT = started ? progress(f, 0, 26) : 0;
  const connectors = started ? progress(f, 4, 22) * (1 - progress(f, 70, 12)) : 0;
  const moveT = started ? progress(f, 40, 26) : 0;
  const voronoi = started ? Math.max(k > 0 ? 1 : 0, progress(f, 10, 20)) : 0;
  const prev = k > 0 ? its[k - 1].assignments : null;
  const lastStep = k === its.length - 1;
  const doneT = progress(frame, MOTION_INTRO + its.length * MOTION_STEP - 10, 16, "outBack");
  const phase: 0 | 1 = f < 36 ? 0 : 1;
  const wcssShown = !started ? null : phase === 0 ? it.wcss : it.wcssAfterUpdate;

  const cue = (key: string, s: number, e: number, em: string[] = []): CaptionCue => ({
    text: t[key],
    startFrame: s,
    endFrame: e,
    emphasis: em.map((phrase) => ({ phrase })),
  });
  const cues = [
    cue("ms.c1", 0, 52, ["No labels"]),
    cue("ms.c2", 56, MOTION_INTRO, ["random"]),
    cue("ms.c3", MOTION_INTRO, MOTION_INTRO + 38, ["nearest"]),
    cue("ms.c4", MOTION_INTRO + 38, MOTION_INTRO + MOTION_STEP, ["mean"]),
    cue("ms.c5", MOTION_INTRO + MOTION_STEP, MOTION_INTRO + (its.length - 1) * MOTION_STEP + 20, ["repeat"]),
    cue("ms.c6", MOTION_INTRO + its.length * MOTION_STEP - 10, 100000, ["converged"]),
  ];

  return (
    <AbsoluteFill>
      <Background />
      <Branding />
      <LessonRail stage="mechanism" stageProgress={Math.min(1, frame / motionSampleDuration())} stageLabel={t["stage.mechanism"]} />
      <CategoryLabel text={t.category} index={4} />
      <Title text={t["lesson.title"]} highlight={t["lesson.titleHighlight"]} />
      <div style={{ position: "absolute", top: 492, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        {doneT > 0 && lastStep ? (
          <Badge text={t["badge.converged"]} icon="check" opacity={Math.min(1, doneT)} scale={0.8 + 0.2 * doneT} />
        ) : (
          started && <StepCycle steps={[t["step.assign"], t["step.update"]]} active={phase} />
        )}
      </div>
      <Panel
        headerLeft={started ? <Metric label={t["hud.iteration"]} value={String(it.iteration + 1)} /> : <Metric label={t["hud.points"]} value={String(n)} />}
        headerRight={wcssShown !== null ? <Metric label={t["hud.wcss"]} value={fmt(wcssShown)} colour={colours.accent.brand} /> : null}
      >
        <ScatterPlot
          width={P.w}
          height={P.h}
          points={pts}
          domain={dom}
          reveal={reveal}
          assignments={started ? it.assignments : null}
          prevAssignments={prev}
          assignT={assignT}
          centroids={frame >= 56 ? it.updatedCentroids : undefined}
          prevCentroids={it.centroids}
          moveT={moveT}
          centroidReveal={Math.min(1, initT)}
          centroidTicks={ticks}
          connectors={connectors}
          voronoi={voronoi}
        />
      </Panel>
      <Caption cues={cues} />
    </AbsoluteFill>
  );
};
