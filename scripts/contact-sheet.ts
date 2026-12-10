/**
 * Storyboard / contact sheet: one still per narration cue (mid-speech), tiled into one image.
 *   npx tsx scripts/contact-sheet.ts kmeans en [--scale 0.5]
 * Output: review/<lesson>/<lang>/contact-sheet.png (+ individual frames in out/review/…)
 */
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { buildTimeline } from "../src/engine/timeline";
import { loadFromDisk, ROOT } from "./lib";

const args = process.argv.slice(2);
const [lessonDir = "kmeans", lang = "en"] = args.filter((a) => !a.startsWith("--"));
const scale = Number(args[args.indexOf("--scale") + 1]) || 0.4;
const browserExecutable = process.env.REMOTION_BROWSER || null;

const { lesson, data, strings } = loadFromDisk(lessonDir, lang);
const tl = buildTimeline(lesson, strings, data, lang, 30);
const frames = tl.cues.map((c) => ({ id: c.id, frame: Math.round((c.startFrame + c.speechEndFrame) / 2) }));
// Plus the very end of each scene (final state after all animations).
for (const s of tl.scenes) frames.push({ id: `${lesson.scenes[s.index].id}.end`, frame: s.endFrame - 2 });
frames.sort((a, b) => a.frame - b.frame);

const outDir = join(ROOT, "out", "review", lessonDir, lang);
mkdirSync(outDir, { recursive: true });
const serveUrl = await bundle({ entryPoint: join(ROOT, "src", "index.ts") });
const id = `${lessonDir}-${lang}`;
const composition = await selectComposition({ serveUrl, id, inputProps: {}, browserExecutable });
const files: string[] = [];
for (const [i, f] of frames.entries()) {
  const output = join(outDir, `${String(i).padStart(2, "0")}-${f.id}.png`);
  await renderStill({ composition, serveUrl, frame: f.frame, output, scale, browserExecutable });
  files.push(output);
  process.stdout.write(`\r${i + 1}/${frames.length}`);
}
const cols = 6;
const reviewDir = join(ROOT, "review", lessonDir, lang);
mkdirSync(reviewDir, { recursive: true });
const sheet = join(reviewDir, "contact-sheet.png");
const inputs = files.flatMap((f) => ["-i", f]);
const rows = Math.ceil(files.length / cols);
const layout = files.map((_, i) => `${(i % cols) === 0 ? "0" : Array.from({ length: i % cols }, (_, k) => `w${k}`).join("+")}_${Math.floor(i / cols) === 0 ? "0" : Array.from({ length: Math.floor(i / cols) }, (_, k) => `h${k * cols}`).join("+")}`).join("|");
execFileSync("ffmpeg", ["-loglevel", "error", "-y", ...inputs, "-filter_complex", `xstack=inputs=${files.length}:layout=${layout}:fill=black`, sheet]);
console.log(`\nwrote ${sheet} (${files.length} frames, ${rows}×${cols})`);
