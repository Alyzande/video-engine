/**
 * Voiceover scripts:  npx tsx scripts/voiceover.ts kmeans en
 *
 * Writes, under review/<lesson>/<lang>/:
 *   voiceover-alyzande.md  one-take recording script for a human narrator
 *   voiceover-google.md    the same lines as they will be sent to Google Cloud TTS
 *   tts-input.json         machine-readable cue list (id, text) for the TTS and splitter tools
 *
 * Both scripts come from the same timeline as the video, so the spoken numbers
 * always match the maths. In English, numbers are spelled out the way they should be read.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildTimeline } from "../src/engine/timeline";
import { loadFromDisk, ROOT } from "./lib";

const [lessonDir = "kmeans", lang = "en"] = process.argv.slice(2);
const FPS = 30;
const { lesson, data, strings } = loadFromDisk(lessonDir, lang);
const tl = buildTimeline(lesson, strings, data, lang, FPS);

// ---------- en-GB number words ----------
const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
function under1000(n: number): string {
  const h = Math.floor(n / 100), r = n % 100;
  const rest = r === 0 ? "" : r < 20 ? ONES[r] : TENS[Math.floor(r / 10)] + (r % 10 ? "-" + ONES[r % 10] : "");
  if (!h) return rest || "zero";
  return ONES[h] + " hundred" + (rest ? " and " + rest : "");
}
export function numberWordsEnGB(s: string): string {
  const [i, d] = s.replace(/,/g, "").split(".");
  let n = parseInt(i, 10);
  let words = "";
  if (n >= 1000) { words = under1000(Math.floor(n / 1000)) + " thousand"; n %= 1000; if (n) words += (n < 100 ? " and " : " ") + under1000(n); }
  else words = under1000(n);
  if (d) words += " point " + d.split("").map((c) => ONES[+c]).join(" ");
  return words;
}
const spell = (t: string) => (lang === "en" ? t.replace(/\d[\d,]*(\.\d+)?/g, (m) => numberWordsEnGB(m)) : t);

// ---------- pronunciation notes (only shown when the term appears) ----------
const NOTES: Record<string, [RegExp, string][]> = {
  en: [
    [/\bK-means\b/i, "**K-means** — “kay-means”."],
    [/\bK\b/, "**K** on its own — the letter “kay”."],
    [/plus plus/, "**k-means plus plus** — say it as written; the screen shows “k-means++”."],
    [/centroid/, "**centroid** — “SEN-troyd”."],
    [/total squared distance/, "**total squared distance** — the screen shows Σd²; never read the symbol."],
    [/\d/, "**Numbers** are written out below exactly as they should be read."],
    [/Standardise/, "**Standardise** — British spelling, normal pronunciation."],
  ],
};

const sec = (f: number) => (f / FPS).toFixed(1);
const words = tl.cues.reduce((n, c) => n + c.say.split(/\s+/).length, 0);
const est = tl.durationInFrames / FPS;
const allText = tl.cues.map((c) => c.say).join(" ");
const notes = (NOTES[lang] ?? []).filter(([re]) => re.test(allText)).map(([, n]) => `- ${n}`);

// ---------- 1. Recording script (human, one take) ----------
const rec: string[] = [];
rec.push(`# Voiceover script — ${strings[lesson.titleKey]} (${lang}) — Alyzande`, "");
rec.push(`Version ${lesson.version} · ${tl.cues.length} lines · ${words} words · about ${Math.round(est)} s of video.`, "");
rec.push("## Before you press record", "");
rec.push(
  "1. **Audacity settings:** Project Rate **48000 Hz**, recording channels **1 (Mono)**. Input level so your loudest words peak around **−12 dB** (the meter should never hit 0).",
  "2. Quiet room, phone on silent, a glass of water. Soft furnishings help.",
  "3. Microphone about a hand-span (15–20 cm) from your mouth, slightly off to the side.",
  "4. Press record, then stay silent for **3 seconds** (room tone — the tool uses it to measure background noise).",
  "",
);
rec.push("## How to read it", "");
rec.push(
  "- Read in **one take**, top to bottom, at a relaxed teaching pace.",
  "- **⏸** means pause: **count two in your head** (about 1.5 s). The splitting tool cuts the recording at these pauses, so please don't skip them — and try not to pause that long mid-line.",
  "- **⏸⏸** between scenes: pause a little longer (count three).",
  "- **Mistake?** Stop, pause (count three), and say the **whole line again** from its start. Keep going. You can either delete the bad attempt in Audacity afterwards, or leave it and tell me the line number; I'll cut it out.",
  "- Commas are breaths, not pauses.",
  "- End with 3 seconds of silence, then stop.",
  "",
);
if (notes.length) rec.push("## Pronunciation", "", ...notes, "");
rec.push("## Export", "", "File → Export → Export as WAV, **signed 16-bit PCM**, mono. Name it:", "", `\`${lesson.id.split(".").pop()}-${lang}-alyzande-take1.wav\``, "", "No noise reduction or effects needed — the tool normalises the loudness.", "");
rec.push("---", "", "## Script", "");
rec.push("*(3 seconds of silence)*", "");
let line = 0;
for (const s of tl.scenes) {
  const spec = lesson.scenes[s.index];
  rec.push(`### Scene ${s.index + 1} · ${strings[spec.titleKey]}`, "");
  s.cues.forEach((c, i) => {
    line++;
    rec.push(`**${line}.** ${spell(c.say)}  <sub>\`${c.id}\`</sub>`, "");
    rec.push(i === s.cues.length - 1 ? "⏸⏸" : "⏸", "");
  });
}
rec.push("*(3 seconds of silence, then stop)*", "");

// ---------- 2. Google TTS script ----------
const tts = tl.cues.map((c) => ({ id: c.id, text: spell(c.say) }));
const g: string[] = [];
g.push(`# Google Cloud TTS script — ${strings[lesson.titleKey]} (${lang})`, "");
g.push(
  "Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.",
  "",
  "**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.",
  "",
  "**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.",
  "",
  "Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).",
  "",
  "| # | Cue | Text sent to TTS |",
  "|---|-----|------------------|",
  ...tts.map((t, i) => `| ${i + 1} | \`${t.id}\` | ${t.text} |`),
  "",
);

const outDir = join(ROOT, "review", lessonDir, lang);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "voiceover-alyzande.md"), rec.join("\n"));
writeFileSync(join(outDir, "voiceover-google.md"), g.join("\n"));
writeFileSync(join(outDir, "tts-input.json"), JSON.stringify({ lesson: lesson.id, lang, version: lesson.version, cues: tts }, null, 1) + "\n");
console.log(`wrote voiceover-alyzande.md, voiceover-google.md, tts-input.json to ${join("review", lessonDir, lang)} (${tl.cues.length} lines, ${words} words)`);
