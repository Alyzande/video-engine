/** Subtitle export (same timeline as the burned-in captions):  npx tsx scripts/export-srt.ts kmeans en */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildTimeline, toSrt } from "../src/engine/timeline";
import { loadFromDisk, ROOT } from "./lib";

const [lessonDir = "kmeans", lang = "en"] = process.argv.slice(2);
const { lesson, data, strings } = loadFromDisk(lessonDir, lang);
const out = join(ROOT, "out", "subtitles", `${lessonDir}-${lang}.srt`);
mkdirSync(join(ROOT, "out", "subtitles"), { recursive: true });
writeFileSync(out, toSrt(buildTimeline(lesson, strings, data, lang, 30)));
console.log(`wrote ${out}`);
