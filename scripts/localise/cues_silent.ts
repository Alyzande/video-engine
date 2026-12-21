import { buildTimeline } from "../../src/engine/timeline";
import { loadFromDisk } from "../lib";
const [dir, lang] = [process.argv[2], process.argv[3]];
const { lesson, strings, data } = loadFromDisk(dir, lang) as any;
const tl: any = buildTimeline(lesson, strings, data, lang, 30);
for (const s of tl.scenes) { const c = s.cues[s.cues.length - 1]; console.log(Math.round(c.startFrame * 0.3 + c.endFrame * 0.7)); }
