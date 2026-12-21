import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { LessonSchema, Strings } from "../src/engine/schema";

export const ROOT = join(import.meta.dirname, "..");

/** Node-side loader (no bundler): reads lesson, data and strings from disk. */
export function loadFromDisk(lessonDir: string, lang: string) {
  const lessonFile = join(ROOT, "lessons", lessonDir, `${lessonDir}.lesson.json`);
  const lesson = LessonSchema.parse(JSON.parse(readFileSync(lessonFile, "utf8")));
  // A language variant of a data file (data/generated/<topic>.<lang>.json) replaces it when present.
  const pick = (p: string) => {
    const v = p.replace(/\.json$/, `.${lang}.json`);
    return existsSync(join(ROOT, v)) ? v : p;
  };
  const data = Object.fromEntries(Object.entries(lesson.data).map(([k, p]) => [k, JSON.parse(readFileSync(join(ROOT, pick(p)), "utf8"))]));
  const strings = JSON.parse(readFileSync(join(ROOT, "i18n", lang, `${lessonDir}.json`), "utf8")) as Strings;
  return { lesson, data, strings };
}
