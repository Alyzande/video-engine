import React from "react";
import { Composition, Still } from "remotion";
import { MotionSample, motionSampleDuration, StyleFrame, StyleFrameProps } from "./compositions/StyleFrame";
import { video } from "./design/tokens";

export const RemotionRoot: React.FC = () => (
  <>
    {(["intro", "assign", "converged"] as const).map((variant) => (
      <Still
        key={variant}
        id={`StyleFrame-${variant}`}
        component={StyleFrame as React.FC<StyleFrameProps>}
        width={video.width}
        height={video.height}
        defaultProps={{ variant }}
      />
    ))}
    <Composition
      id="MotionSample"
      component={MotionSample}
      durationInFrames={motionSampleDuration()}
      fps={video.fps}
      width={video.width}
      height={video.height}
    />
  </>
);
