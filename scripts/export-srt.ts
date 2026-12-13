/**
 * Subtitle export (same timeline as the burned-in captions):
 *   npx tsx scripts/export-srt.ts kmeans en [voice]      voice defaults to "google"
 * With a voice, timing follows that narration's manifest; with "none", the WPM estimate.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { AudioManifest, buildTimeline, toSrt } from "../src/engine/timeline";
import { loadFromDisk, ROOT } from "./lib";

const [lessonDir = "kmeans", lang = "en", voice = "google"] = process.argv.slice(2);
const { lesson, data, strings } = loadFromDisk(lessonDir, lang);
let audio: AudioManifest | undefined;
if (voice !== "none") {
  const m = join(ROOT, "public", "audio", lang, lessonDir, voice, "manifest.json");
  if (!existsSync(m)) throw new Error(`No narration manifest at ${m}; generate the voice first, or pass "none".`);
  audio = JSON.parse(readFileSync(m, "utf8"));
}
const suffix = voice === "none" ? "" : `-${voice}`;
const out = join(ROOT, "out", "subtitles", `${lessonDir}-${lang}${suffix}.srt`);
mkdirSync(join(ROOT, "out", "subtitles"), { recursive: true });
writeFileSync(out, toSrt(buildTimeline(lesson, strings, data, lang, 30, audio)));
console.log(`wrote ${out}`);
