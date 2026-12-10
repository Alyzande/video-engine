import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/** Determinism rules enforced on all source files. */
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? files(p) : /\.tsx?$/.test(p) ? [p] : []; });

describe("source rules", () => {
  for (const f of files("src")) {
    const src = readFileSync(f, "utf8");
    it(`${f}: no Math.random / Date.now / CSS transitions or keyframes`, () => {
      expect(src).not.toMatch(/Math\.random\(|Date\.now\(|new Date\(|transition\s*:|@keyframes|animation\s*:/);
    });
  }
});
