/**
 * Phase 2 sign-off: style frames and a short motion sample, built from the real
 * component library and the real K-means data. Not part of the final lesson pipeline
 * (that is LessonVideo, Phase 5), but uses exactly the same pieces.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { Background } from "../components/chrome/Background";
import { Caption, CaptionCue } from "../components/chrome/Caption";
import { Branding, BrandingVariant, CategoryLabel, LessonRail, Title } from "../components/chrome/Header";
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

export type StyleFrameProps = { variant: "intro" | "assign" | "converged"; brand?: BrandingVariant };
const BrandContext = React.createContext<BrandingVariant | undefined>(undefined);

const Shell: React.FC<{ stage: LessonStage; stageProgress?: number; children: React.ReactNode }> = ({ stage, stageProgress = 0.5, children }) => (
  <AbsoluteFill>
    <Background />
    <BrandContext.Consumer>{(b) => <Branding variant={b} />}</BrandContext.Consumer>
    <LessonRail stage={stage} stageProgress={stageProgress} stageLabel={t[`stage.${stage}`]} />
    {children}
  </AbsoluteFill>
);

const still = (text: string, emphasis: string[] = []): CaptionCue[] => [
  { text, startFrame: -100, endFrame: 100000, emphasis: emphasis.map((phrase) => ({ phrase })) },
];

export const StyleFrame: React.FC<StyleFrameProps> = (props) => (
  <BrandContext.Provider value={props.brand}>
    <StyleFrameInner {...props} />
  </BrandContext.Provider>
);

const StyleFrameInner: React.FC<StyleFrameProps> = ({ variant }) => {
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
  const history = [...its.map((i) => i.centroids), last.updatedCentroids];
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
        <ScatterPlot width={P.w} height={P.h} points={pts} domain={dom} assignments={last.assignments} centroids={last.updatedCentroids} connectors={1} voronoi={1} trails={1} centroidHistory={history} />
      </Panel>
      <Caption cues={still(t["sf.converged.caption"], t["sf.converged.emphasis"])} />
    </Shell>
  );
};

