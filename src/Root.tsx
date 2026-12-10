import React from "react";
import { Composition, Still } from "remotion";
import { BrandingOptions } from "./compositions/BrandingOptions";
import { calculateLessonMetadata, LessonVideo, LessonVideoProps } from "./compositions/LessonVideo";
import { StyleFrame, StyleFrameProps } from "./compositions/StyleFrame";
import { video } from "./design/tokens";
import { LESSONS } from "./lessons";

/** One LessonVideo composition per (lesson, language) that has a language file. */
export const RemotionRoot: React.FC = () => (
  <>
    {Object.entries(LESSONS).flatMap(([id, b]) =>
      Object.keys(b.strings).map((lang) => (
        <Composition<any, LessonVideoProps>
          key={`${id}-${lang}`}
          id={`${id.split(".").pop()}-${lang}`}
          component={LessonVideo}
          calculateMetadata={calculateLessonMetadata}
          durationInFrames={300}
          fps={video.fps}
          width={video.width}
          height={video.height}
          defaultProps={{ lessonId: id, lang }}
        />
      ))
    )}
    {(["intro", "assign", "converged"] as const).map((variant) => (
      <Still key={variant} id={`StyleFrame-${variant}`} component={StyleFrame as React.FC<StyleFrameProps>} width={video.width} height={video.height} defaultProps={{ variant }} />
    ))}
    <Still id="BrandingOptions" component={BrandingOptions} width={video.width} height={video.height} />
  </>
);
