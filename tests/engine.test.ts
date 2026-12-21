import { describe, expect, it } from "vitest";
import { evaluate, expand, prepare, TimedStep } from "../src/engine/animate";
import { resolveRef, formatNumber } from "../src/engine/refs";
import { buildTimeline, chunkCaption, toSrt, wrapLines } from "../src/engine/timeline";
import { loadFromDisk } from "../scripts/lib";
import { metricValue } from "../src/engine/registry";

const { lesson, data, strings } = loadFromDisk("kmeans", "en");

describe.each(["kmeans", "linreg", "gd", "pr", "dtree", "leak", "pca", "logreg", "scaling", "overfit", "knn", "forest", "cv", "cm", "gb", "neuron", "svm", "missing", "backprop", "nbayes", "encode", "optim", "normal", "roc", "cnn", "imbalance", "attention", "causation", "regularisation", "hypothesis", "tokenise", "timeseries", "drift", "generate", "regmetrics", "dbscan", "rag", "anomaly", "abtest", "fairness", "outliers", "confint", "explain", "loss", "vectors", "bayes", "meanmedian", "sampling", "features", "matrices", "gradients", "hclust", "finetune", "pipelines", "deploying", "gdpr", "fraud", "churn", "fashion", "lending"])("lesson definition: %s", (dir) => {
  const { lesson, data, strings } = loadFromDisk(dir, "en");
  it("every element/action reference resolves and every action targets a real element and cue", () => {
    for (const s of lesson.scenes) {
      const cueIds = new Set(s.cues.map((c) => c.id));
      for (const [id, el] of Object.entries(s.elements)) expect(() => resolveRef(el.props, data, strings, `${s.id}.${id}`)).not.toThrow();
      for (const a of s.actions) {
        expect(s.elements[a.target], `${s.id}: ${a.target}`).toBeDefined();
        expect(cueIds.has(a.at), `${s.id}: cue ${a.at}`).toBe(true);
        expect(() => resolveRef({ ...a.args, ...a.set }, data, strings, s.id)).not.toThrow();
        for (const v of Object.values(resolveRef(a.tween ?? {}, data, strings, s.id) as object)) expect(typeof v, `${s.id}: tween`).toBe("number");
      }
      for (const k of [s.labelKey, s.titleKey, s.titleHighlightKey].filter(Boolean)) expect(strings[k!], k).toBeDefined();
    }
  });
  it("cue ids are unique", () => {
    const ids = lesson.scenes.flatMap((s) => s.cues.map((c) => c.id));
    expect(new Set(ids).size).toBe(ids.length);
  });
  it("title highlight is a substring of the title", () => {
    for (const s of lesson.scenes) if (s.titleHighlightKey) expect(String(strings[s.titleKey])).toContain(String(strings[s.titleHighlightKey]));
  });
  it("builds a timeline with every placeholder filled", () => {
    expect(() => buildTimeline(lesson, strings, data, "en", 30)).not.toThrow();
  });
});

describe("linear regression readout", () => {
  const { data } = loadFromDisk("linreg", "en");
  const lr = data.linreg as any;
  it("the tilting total equals the sum of squared errors at every searched slope", () => {
    const parabola = { min: lr.fit.sse, centre: lr.fit.slope, k: lr.fit.sxx };
    for (const s of lr.search) expect(metricValue({ parabola, x: s.slope }) as number).toBeCloseTo(s.sse, 3);
  });
});

describe("language data variants", () => {
  it("Russian linear regression uses the rouble data and whole-rouble numbers", () => {
    const en = loadFromDisk("linreg", "en");
    const ru = loadFromDisk("linreg", "ru");
    expect((ru.data.linreg as any).fit.slope).toBeCloseTo(100 * (en.data.linreg as any).fit.slope, 3);
    const tl = buildTimeline(ru.lesson, ru.strings, ru.data, "ru", 30);
    const c = tl.cues.find((c) => c.id === "s6.c11")!;
    expect(c.say.replace(/\s/g, "")).toContain(String(Math.round((ru.data.linreg as any).fit.slope)));
  });
});

describe("timeline", () => {
  const tl = buildTimeline(lesson, strings, data, "en", 30);
  it("scenes and cues are contiguous and increasing", () => {
    tl.scenes.forEach((s, i) => {
      if (i) expect(s.startFrame).toBe(tl.scenes[i - 1].endFrame);
      s.cues.forEach((c) => expect(c.endFrame).toBeGreaterThan(c.startFrame));
    });
    expect(tl.durationInFrames).toBe(tl.scenes[tl.scenes.length - 1].endFrame);
  });
  it("spoken numbers come from the data", () => {
    const c = tl.cues.find((c) => c.id === "s5.c2")!;
    const it0 = (data.kmeans as any).demo.iterations[0];
    expect(c.say).toContain(String(Math.round(it0.wcss)));
    expect(c.say).toContain(String(Math.round(it0.wcssAfterUpdate)));
  });
  it("measured audio durations override estimates", () => {
    const audio = { "s1.c1": { file: "x.wav", durationSec: 10 } };
    const t2 = buildTimeline(lesson, strings, data, "en", 30, audio);
    expect(t2.cues[0].speechEndFrame - t2.cues[0].startFrame).toBe(300);
    expect(t2.cues[0].durationSource).toBe("audio");
  });
  it("SRT export is well-formed", () => {
    const srt = toSrt(tl);
    expect(srt.startsWith("1\n00:00:00,")).toBe(true);
    for (const block of srt.trim().split("\n\n")) {
      const lines = block.split("\n");
      expect(lines[1]).toMatch(/^\d\d:\d\d:\d\d,\d{3} --> \d\d:\d\d:\d\d,\d{3}$/);
      expect(lines.length).toBeLessThanOrEqual(4);
    }
  });
  it("captions chunk to ≤ 84 chars and wrap to ≤ 2 lines", () => {
    const long = "This is a deliberately long sentence, which has several clauses, so that it must be split into more than one caption chunk for display.";
    for (const c of chunkCaption(long)) {
      expect(c.length).toBeLessThanOrEqual(84);
      expect(wrapLines(c).split("\n").length).toBeLessThanOrEqual(2);
    }
  });
});

describe("animation evaluator", () => {
  const steps = (xs: Omit<TimedStep, "ease">[]): TimedStep[] => xs.map((x) => ({ ...x, ease: "linear" }));
  it("tweens from the value at the action start", () => {
    const st = steps([
      { startFrame: 0, endFrame: 10, tween: { a: 10 } },
      { startFrame: 20, endFrame: 30, tween: { a: 0 } },
    ]);
    const from = prepare({ a: 0 }, st);
    expect(evaluate({ a: 0 }, st, 5, from).a).toBe(5);
    expect(evaluate({ a: 0 }, st, 15, from).a).toBe(10);
    expect(evaluate({ a: 0 }, st, 25, from).a).toBe(5);
  });
  it("$prev copies the value at the moment the action starts", () => {
    const st = steps([{ startFrame: 5, endFrame: 6, ...expand({ macro: "recolour", args: { assignments: [1, 1] } } as any) }]);
    const out = evaluate({ assignments: [0, 0] }, st, 10);
    expect(out.prevAssignments).toEqual([0, 0]);
    expect(out.assignments).toEqual([1, 1]);
    expect(out.assignT).toBe(1);
  });
  it("is deterministic", () => {
    const st = steps([{ startFrame: 0, endFrame: 7, tween: { x: 3 } }]);
    expect(evaluate({ x: 0 }, st, 4)).toEqual(evaluate({ x: 0 }, st, 4));
  });
});

describe("number formatting by locale", () => {
  it("uses each language's decimal separator", () => {
    expect(formatNumber(1234.56, "fixed1", "en")).toBe("1,234.6");
    expect(formatNumber(89.3467, "fixed1", "de")).toBe("89,3");
    expect(formatNumber(89.3467, "fixed1", "fr")).toBe("89,3");
  });
});

describe("captions", () => {
  it("never split a decimal number", () => {
    const chunks = chunkCaption("After 32 steps, its slope is within £0.01 per m² of the exact answer from the formula. Then it stops.");
    expect(chunks.some((c) => c.includes("£0.01"))).toBe(true);
    expect(chunks.every((c) => !c.startsWith("01"))).toBe(true);
  });
});

describe("precision and recall readouts", () => {
  const { data } = loadFromDisk("pr", "en");
  const pr = data.pr as any;
  it("the table readout equals the true precision and recall at every sweep cut-off", () => {
    for (const c of pr.sweep) {
      expect(metricValue({ table: { x: pr.table.threshold, y: pr.table.precision }, x: c.threshold })).toBeCloseTo(c.precision, 9);
      expect(metricValue({ table: { x: pr.table.threshold, y: pr.table.recall }, x: c.threshold })).toBeCloseTo(c.recall, 9);
    }
  });
});
