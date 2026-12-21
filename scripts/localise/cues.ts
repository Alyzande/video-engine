import { readFileSync } from "node:fs";
import { buildTimeline } from "../../src/engine/timeline";
import { loadFromDisk } from "../lib";
const dir = process.argv[2]; const lang = process.argv[3] ?? "en";
const { lesson, strings, data } = loadFromDisk(dir, lang) as any;
const audio = JSON.parse(readFileSync(`public/audio/${lang}/${dir}/google/manifest.json`, "utf8"));
const tl: any = buildTimeline(lesson, strings, data, lang, 30, audio);
for (const c of tl.cues ?? tl.allCues ?? []) console.log(c.id, (c.startFrame / 30).toFixed(1), (c.speechEndFrame / 30).toFixed(1));
console.log("total", (tl.totalFrames ?? tl.durationInFrames) / 30);
