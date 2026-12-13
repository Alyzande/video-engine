import React from "react";
import { colours } from "../../design/tokens";
import { LossCurve, LossCurveProps } from "./LossCurve";
import { lerp } from "./scale";
import { ScatterPlot, ScatterPlotProps } from "./ScatterPlot";

/**
 * Data and line above, error curve below, driven by one `step`: the line's slope is the dot's position
 * on the curve, and the line pivots about the mean point (the best intercept for any slope).
 */
export const DescentView: React.FC<{
  width: number;
  height: number;
  plot: Omit<ScatterPlotProps, "width" | "height">;
  curve: Omit<LossCurveProps, "width" | "height">;
  meanPoint: readonly number[];
  step?: number;
  tangentT?: number;
  minT?: number;
  curveT?: number;
  /** Share of the height given to the data plot. */
  split?: number;
  idPrefix?: string;
  lang?: string;
}> = ({ width, height, plot, curve, meanPoint, step = 0, tangentT = 0, minT = 0, curveT = 1, split = 0.5, idPrefix = "dv", lang }) => {
  const steps = curve.steps ?? [];
  const i = Math.max(0, Math.min(Math.floor(step), steps.length - 1));
  const f = i >= steps.length - 1 ? 0 : step - i;
  const slope = steps.length ? lerp(steps[i], steps[Math.min(i + 1, steps.length - 1)], f) : 0;
  const top = Math.round(height * split);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 0, top: 0, width, height: top }}>
        <ScatterPlot {...plot} width={width} height={top} lineSlope={slope} lineIntercept={meanPoint[1] - slope * meanPoint[0]} idPrefix={`${idPrefix}-p`} lang={lang} />
      </div>
      <div style={{ position: "absolute", left: 24, right: 24, top, height: 1.5, background: colours.text.muted, opacity: 0.18 }} />
      <div style={{ position: "absolute", left: 0, top, width, height: height - top }}>
        <LossCurve {...curve} width={width} height={height - top} step={step} tangentT={tangentT} minT={minT} curveT={curveT} idPrefix={`${idPrefix}-c`} />
      </div>
    </div>
  );
};
