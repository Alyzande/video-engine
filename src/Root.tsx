import React from "react";
import { Composition, Still } from "remotion";
import { BrandingOptions } from "./compositions/BrandingOptions";
import { calculateLessonMetadata, LessonVideo, LessonVideoProps } from "./compositions/LessonVideo";
import { StyleFrame, StyleFrameProps } from "./compositions/StyleFrame";
import { Thumbnail, ThumbnailProps } from "./compositions/Thumbnail";
import { video } from "./design/tokens";
import { LESSONS } from "./lessons";

// Narration: Google Gemini TTS only (decided 13/12). "alyzande" (own recordings) stays supported
// by audio/split_take.py; add it back here to render a recorded take.
const VOICES = ["google"];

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
    {/* Voiced versions: render once public/audio/<lang>/<lesson>/<voice>/manifest.json exists. */}
    {Object.entries(LESSONS).flatMap(([id, b]) =>
      Object.keys(b.strings).flatMap((lang) =>
        VOICES.map((voice) => (
          <Composition<any, LessonVideoProps>
            key={`${id}-${lang}-${voice}`}
            id={`${id.split(".").pop()}-${lang}-${voice}`}
            component={LessonVideo}
            calculateMetadata={calculateLessonMetadata}
            durationInFrames={300}
            fps={video.fps}
            width={video.width}
            height={video.height}
            defaultProps={{ lessonId: id, lang, voice }}
          />
        ))
      )
    )}
    {(["intro", "assign", "converged"] as const).map((variant) => (
      <Still key={variant} id={`StyleFrame-${variant}`} component={StyleFrame as React.FC<StyleFrameProps>} width={video.width} height={video.height} defaultProps={{ variant }} />
    ))}
    {Object.entries(LESSONS).flatMap(([id, b]) =>
      Object.keys(b.strings).map((lang) => (
        <Still key={`thumb-${id}-${lang}`} id={`${id.split(".").pop()}-${lang}-thumbnail`} component={Thumbnail as React.FC<ThumbnailProps>} width={video.width} height={video.height} defaultProps={{ lessonId: id, lang }} />
      ))
    )}
    <Still id="BrandingOptions" component={BrandingOptions} width={video.width} height={video.height} />
  </>
);
