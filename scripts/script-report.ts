/**
 * Narration script report for human review:  npx tsx scripts/script-report.ts kmeans en
 * Writes review/<lesson>/<lang>/script.md and prints a summary. Exit code 1 on hard failures.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildTimeline, CAPTION_LINE_CHARS, wrapLines } from "../src/engine/timeline";
import { loadFromDisk, ROOT } from "./lib";

const [lessonDir = "kmeans", lang = "en"] = process.argv.slice(2);
const FPS = 30;
const { lesson, data, strings } = loadFromDisk(lessonDir, lang);
const tl = buildTimeline(lesson, strings, data, lang, FPS);
const sec = (f: number) => (f / FPS).toFixed(1);

const warnings: string[] = [];
const lines: string[] = [];
const words = tl.cues.reduce((n, c) => n + c.say.split(/\s+/).length, 0);
lines.push(`# Narration script: ${lesson.id} (${lang})`, "");
lines.push(`Estimated length **${sec(tl.durationInFrames)} s** (target ${lesson.targetDurationSec.join("–")} s) · ${words} spoken words · timings are estimates until audio is recorded.`, "");
lines.push("Spoken text is shown first; if the on-screen caption differs it is shown underneath.", "");

for (const s of tl.scenes) {
  const spec = lesson.scenes[s.index];
  lines.push(`## ${s.index + 1}. ${strings[spec.titleKey]}  _(${spec.stage}, ${sec(s.startFrame)}–${sec(s.endFrame)} s)_`, "");
  for (const c of s.cues) {
    lines.push(`- **${sec(c.startFrame)} s** · ${c.say}`);
    if (c.caption !== c.say) lines.push(`  - caption: _${c.caption}_`);
    for (const ch of c.chunks) {
      const dur = (Math.min(ch.endFrame, c.speechEndFrame) - ch.startFrame) / FPS;
      const cps = ch.text.length / Math.max(dur, 0.01);
      if (cps > 20) warnings.push(`${c.id}: caption reading speed ${cps.toFixed(1)} chars/s (> 20)`);
      if (dur < 1.0) warnings.push(`${c.id}: caption on screen only ${dur.toFixed(2)} s`);
      for (const ln of wrapLines(ch.text).split("\n")) if (ln.length > CAPTION_LINE_CHARS + 4) warnings.push(`${c.id}: caption line too long (${ln.length} chars)`);
    }
  }
  lines.push("");
}
const total = tl.durationInFrames / FPS;
if (total < lesson.targetDurationSec[0] || total > lesson.targetDurationSec[1]) warnings.push(`Estimated length ${total.toFixed(1)} s is outside target ${lesson.targetDurationSec.join("–")} s`);
lines.push("## Automated checks", "", ...(warnings.length ? warnings.map((w) => `- ⚠ ${w}`) : ["- ✓ no issues"]), "");

const outDir = join(ROOT, "review", lessonDir, lang);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "script.md"), lines.join("\n"));
console.log(`${lesson.id} [${lang}] ≈ ${total.toFixed(1)} s, ${words} words, ${tl.scenes.length} scenes, ${tl.cues.length} cues`);
for (const s of tl.scenes) console.log(`  ${lesson.scenes[s.index].id.padEnd(4)} ${sec(s.startFrame).padStart(6)}–${sec(s.endFrame).padStart(6)} s`);
console.log(warnings.length ? warnings.map((w) => "  ⚠ " + w).join("\n") : "  ✓ checks passed");
console.log(`wrote ${join("review", lessonDir, lang, "script.md")}`);
