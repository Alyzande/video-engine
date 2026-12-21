/**
 * Timeline resolver: lesson + language (+ optional measured audio durations) → absolute frames.
 *
 * Every visual action is anchored to a narration cue, so when French or German narration
 * runs longer than English, scenes stretch and the animation stays in sync automatically.
 */
import { CueTextSchema, Lesson, Strings } from "./schema";
import { DataBag, fillPlaceholders, formatNumber, getPath, RefError } from "./refs";

/** Words per minute for duration estimates before real audio exists. Tune once voices are chosen. */
// Calibrated to typical neural-TTS narration (≈ 150 words/min overall once pauses are included).
// Replace with measured durations as soon as audio exists (audio always wins over estimates).
export const WPM: Record<string, number> = { en: 172, fr: 176, de: 155, ru: 150 };
export const CUE_GAP_S = 0.22;
export const CAPTION_MAX_CHARS = 84; // 2 lines × 42 characters
export const CAPTION_LINE_CHARS = 42;

export type AudioManifest = Record<string, { file: string; durationSec: number }>;

export type CaptionChunk = { text: string; startFrame: number; endFrame: number; emphasis: string[] };
export type ResolvedCue = {
  id: string;
  sceneId: string;
  say: string;
  caption: string;
  emphasis: string[];
  startFrame: number;
  /** End of speech. */
  speechEndFrame: number;
  /** End including hold. */
  endFrame: number;
  durationSource: "audio" | "estimate";
  chunks: CaptionChunk[];
  audioFile?: string;
};
export type ResolvedAction = { index: number; startFrame: number; endFrame: number };
export type ResolvedScene = {
  id: string;
  index: number;
  startFrame: number;
  endFrame: number;
  cues: ResolvedCue[];
  actions: ResolvedAction[];
};
export type Timeline = { fps: number; lang: string; durationInFrames: number; scenes: ResolvedScene[]; cues: ResolvedCue[] };

export function estimateSeconds(text: string, lang: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const commas = (text.match(/[,;:—–]/g) ?? []).length;
  const stops = (text.match(/[.!?](\s|$)/g) ?? []).length;
  const digits = (text.match(/\d/g) ?? []).length; // numbers are spoken more slowly
  return (words / (WPM[lang] ?? 160)) * 60 + commas * 0.12 + stops * 0.22 + digits * 0.06;
}

/** Split caption text into ≤ 2-line chunks, preferring sentence and clause boundaries. */
export function chunkCaption(text: string, max = CAPTION_MAX_CHARS): string[] {
  if (text.length <= max) return [text];
  // Sentence ends are punctuation followed by a space, so decimals such as "£0.01" stay whole.
  const sentences = text.split(/(?<=[.!?]["»”)]*)\s+/).map((s) => s.trim()).filter(Boolean);
  const out: string[] = [];
  for (const s of sentences) {
    if (s.length <= max) {
      out.push(s);
      continue;
    }
    // Split long sentences at commas/semicolons, then by words.
    const clauses = s.split(/(?<=[,;:])\s+/);
    let cur = "";
    for (const c of clauses) {
      if ((cur ? cur + " " : "") .length + c.length <= max) cur = cur ? `${cur} ${c}` : c;
      else {
        if (cur) out.push(cur);
        if (c.length <= max) cur = c;
        else {
          let line = "";
          for (const w of c.split(/\s+/)) {
            if ((line + " " + w).trim().length > max) {
              out.push(line.trim());
              line = w;
            } else line = `${line} ${w}`;
          }
          cur = line.trim();
        }
      }
    }
    if (cur) out.push(cur);
  }
  // Merge very short trailing chunks into the previous one when they fit.
  return out.reduce<string[]>((acc, c) => {
    const last = acc[acc.length - 1];
    if (last && last.length + c.length + 1 <= max && c.length < 18) acc[acc.length - 1] = `${last} ${c}`;
    else acc.push(c);
    return acc;
  }, []);
}

export function cueTexts(lesson: Lesson, strings: Strings, data: DataBag, lang: string) {
  const map: Record<string, { say: string; caption: string; emphasis: string[] }> = {};
  for (const scene of lesson.scenes) {
    for (const cue of scene.cues) {
      const raw = strings[cue.id];
      if (raw === undefined) throw new RefError(`cue ${cue.id}: missing in ${lang} strings`);
      const parsed = CueTextSchema.parse(typeof raw === "string" ? { say: raw } : raw);
      const values: Record<string, string> = {};
      for (const [name, v] of Object.entries(cue.vars)) {
        const val = getPath(data, v.ref.replace(/^\$data:/, ""));
        if (typeof val !== "number") throw new RefError(`cue ${cue.id}: {${name}} → ${v.ref} is not a number`);
        values[name] = formatNumber(val, v.formatByLang?.[lang] ?? v.format, lang);
      }
      const say = fillPlaceholders(parsed.say, values, cue.id);
      const caption = fillPlaceholders(parsed.caption ?? parsed.say, values, cue.id);
      map[cue.id] = { say, caption, emphasis: parsed.emphasis.map((e) => fillPlaceholders(e, values, cue.id)) };
    }
  }
  return map;
}

export function buildTimeline(
  lesson: Lesson,
  strings: Strings,
  data: DataBag,
  lang: string,
  fps: number,
  audio?: AudioManifest
): Timeline {
  const f = (s: number) => Math.round(s * fps);
  const texts = cueTexts(lesson, strings, data, lang);
  const scenes: ResolvedScene[] = [];
  const allCues: ResolvedCue[] = [];
  let t = 0; // frames

  lesson.scenes.forEach((scene, si) => {
    const start = t;
    t += f(scene.leadIn);
    const cues: ResolvedCue[] = [];
    scene.cues.forEach((cue, ci) => {
      const tx = texts[cue.id];
      const a = audio?.[cue.id];
      const speech = a ? a.durationSec : estimateSeconds(tx.say, lang);
      const s0 = t;
      const speechEnd = s0 + f(speech);
      const end = speechEnd + f(cue.hold) + (ci < scene.cues.length - 1 ? f(CUE_GAP_S) : 0);
      // Caption chunks share the speech time in proportion to their length.
      const parts = chunkCaption(tx.caption);
      const totalChars = parts.reduce((n, p) => n + p.length, 0);
      let c0 = s0;
      const chunks = parts.map((p, i) => {
        const c1 = i === parts.length - 1 ? end : c0 + Math.round(((speechEnd - s0) * p.length) / totalChars);
        const ch = { text: p, startFrame: c0, endFrame: c1, emphasis: tx.emphasis };
        c0 = c1;
        return ch;
      });
      const rc: ResolvedCue = {
        id: cue.id,
        sceneId: scene.id,
        ...tx,
        startFrame: s0,
        speechEndFrame: speechEnd,
        endFrame: end,
        durationSource: a ? "audio" : "estimate",
        chunks,
        audioFile: a?.file,
      };
      cues.push(rc);
      allCues.push(rc);
      t = end;
    });
    t += f(scene.padAfter);
    const byId = Object.fromEntries(cues.map((c) => [c.id, c]));
    const actions = scene.actions.map((a, index) => {
      const cue = byId[a.at];
      if (!cue) throw new RefError(`scene ${scene.id}: action anchored to unknown cue "${a.at}"`);
      const base = a.anchor === "end" ? cue.speechEndFrame : cue.startFrame;
      const startFrame = base + f(a.offset);
      return { index, startFrame, endFrame: startFrame + Math.max(1, f(a.dur)) };
    });
    // Scene must last until its last action finishes.
    const lastAction = Math.max(0, ...actions.map((a) => a.endFrame));
    if (lastAction + f(0.2) > t) t = lastAction + f(0.2);
    scenes.push({ id: scene.id, index: si, startFrame: start, endFrame: t, cues, actions });
  });

  return { fps, lang, durationInFrames: t, scenes, cues: allCues };
}

/** SubRip export: a pure function of the same timeline used for burned-in captions. */
export function toSrt(tl: Timeline): string {
  const ts = (frame: number) => {
    const ms = Math.round((frame / tl.fps) * 1000);
    const h = Math.floor(ms / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    const r = ms % 1000;
    const p = (n: number, w = 2) => String(n).padStart(w, "0");
    return `${p(h)}:${p(m)}:${p(s)},${p(r, 3)}`;
  };
  const chunks = tl.cues.flatMap((c) => c.chunks.map((ch) => ({ ...ch, end: Math.min(ch.endFrame, c.speechEndFrame + Math.round(0.6 * tl.fps)) })));
  return chunks.map((c, i) => `${i + 1}\n${ts(c.startFrame)} --> ${ts(Math.max(c.end, c.startFrame + 1))}\n${wrapLines(c.text)}\n`).join("\n");
}

/** Break a chunk into at most two balanced lines. */
export function wrapLines(text: string, max = CAPTION_LINE_CHARS): string {
  if (text.length <= max) return text;
  const words = text.split(" ");
  let best = text;
  let bestScore = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(" ");
    const b = words.slice(i).join(" ");
    const score = Math.max(a.length, b.length);
    if (score < bestScore) {
      bestScore = score;
      best = `${a}\n${b}`;
    }
  }
  return best;
}
