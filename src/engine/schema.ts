/**
 * Lesson definition schema (language-neutral). Validated with zod at load time and in tests.
 *
 * Reference syntax inside props / args:
 *   "$data:<name>.<path>"   → value from generated maths JSON, e.g. "$data:kmeans.demo.iterations[1].assignments"
 *   "$t:<key>"              → localised string from i18n/<lang>/<lesson>.json
 *   "$prev:<prop>"          → (actions only) the element's current value of <prop> when the action starts
 */
import { z } from "zod";
import { lessonStages } from "../design/tokens";

export const SLOTS = ["sub", "panel", "panelHeaderLeft", "panelHeaderRight", "overlay"] as const;
export const EASES = ["linear", "inOutCubic", "outCubic", "outBack", "inOutSine"] as const;

export const ElementSchema = z.object({
  type: z.string(),
  slot: z.enum(SLOTS),
  props: z.record(z.string(), z.any()).default({}),
});

export const ActionSchema = z
  .object({
    target: z.string(),
    /** Cue id this action is anchored to. Timing follows narration in every language. */
    at: z.string(),
    /** "start" (default) or "end" of the cue. */
    anchor: z.enum(["start", "end"]).default("start"),
    offset: z.number().default(0),
    dur: z.number().min(0).default(0.8),
    ease: z.enum(EASES).default("inOutCubic"),
    set: z.record(z.string(), z.any()).optional(),
    /** Target values: numbers, or "$data:" references that resolve to numbers. */
    tween: z.record(z.string(), z.union([z.number(), z.string().startsWith("$data:")])).optional(),
    macro: z.string().optional(),
    args: z.record(z.string(), z.any()).optional(),
  })
  .refine((a) => a.set || a.tween || a.macro, { message: "action needs set, tween or macro" });

export const CueSchema = z.object({
  id: z.string(),
  /** Extra seconds held after the narration (to let an animation finish). */
  hold: z.number().min(0).default(0),
  /** Placeholders used in the cue text, bound to data so spoken numbers always match the maths. */
  vars: z
    .record(
      z.string(),
      z.object({
        ref: z.string(),
        format: z.enum(["int", "fixed1", "fixed2", "percent0", "percent1"]).default("fixed1"),
        /** Format for one language, e.g. { ru: "int" } for whole roubles where English shows pence. */
        formatByLang: z.record(z.string(), z.enum(["int", "fixed1", "fixed2", "percent0", "percent1"])).optional(),
      }),
    )
    .default({}),
});

export const SceneSchema = z.object({
  id: z.string(),
  stage: z.enum(lessonStages),
  labelKey: z.string(),
  titleKey: z.string(),
  titleHighlightKey: z.string().optional(),
  /** Accent for label + title highlight: a series name (aqua, coral, …) or "brand". */
  accent: z.string().default("brand"),
  panel: z.boolean().default(true),
  leadIn: z.number().default(0.35),
  padAfter: z.number().default(0.45),
  cues: z.array(CueSchema).min(1),
  elements: z.record(z.string(), ElementSchema).default({}),
  actions: z.array(ActionSchema).default([]),
});

export const LessonSchema = z.object({
  id: z.string(),
  version: z.number().int(),
  titleKey: z.string(),
  titleHighlightKey: z.string().optional(),
  categoryKey: z.string(),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]),
  prerequisites: z.array(z.string()).default([]),
  objectiveKeys: z.array(z.string()).default([]),
  targetDurationSec: z.tuple([z.number(), z.number()]),
  data: z.record(z.string(), z.string()),
  references: z.array(z.object({ title: z.string(), url: z.string().optional() })).default([]),
  linkedinPostKey: z.string().optional(),
  thumbnail: z.object({ scene: z.string(), cue: z.string(), titleKey: z.string().optional() }),
  scenes: z.array(SceneSchema).min(1),
});

export type ElementSpec = z.infer<typeof ElementSchema>;
export type ActionSpec = z.infer<typeof ActionSchema>;
export type CueSpec = z.infer<typeof CueSchema>;
export type SceneSpec = z.infer<typeof SceneSchema>;
export type Lesson = z.infer<typeof LessonSchema>;

/** A cue's localised text. `caption` defaults to `say`. */
export const CueTextSchema = z.object({
  say: z.string(),
  caption: z.string().optional(),
  emphasis: z.array(z.string()).default([]),
});
export type CueText = z.infer<typeof CueTextSchema>;
export type Strings = Record<string, unknown>;
