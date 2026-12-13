/**
 * Evaluates an element's props at a frame from its initial props and its actions.
 * Pure and deterministic: the same frame always yields the same props.
 *
 * - set:   values applied instantly at the action start.
 * - tween: numbers interpolated from their value at the action start to the target.
 * - macro: shorthand expanded into set + tween (see MACROS).
 * "$prev:<prop>" in a set copies the element's current value of <prop> at that moment.
 */
import { ease, EaseName } from "../animation";
import { ActionSpec } from "./schema";

type Props = Record<string, unknown>;
type Step = { set?: Props; tween?: Record<string, number> };

export const MACROS: Record<string, (args: Props) => Step> = {
  fadeIn: () => ({ tween: { opacity: 1 } }),
  fadeOut: () => ({ tween: { opacity: 0 } }),
  /** ScatterPlot: recolour points to new assignments (blending from current). */
  recolour: (a) => ({
    set: { prevAssignments: "$prev:assignments", assignments: a.assignments, assignT: 0, ...(a.stagger !== undefined ? { assignStagger: a.stagger } : {}) },
    tween: { assignT: 1 },
  }),
  /** ScatterPlot: move centroids from where they are to new positions. */
  moveCentroids: (a) => ({ set: { prevCentroids: "$prev:centroids", centroids: a.centroids, moveT: 0 }, tween: { moveT: 1 } }),
  /** ScatterPlot: spawn centroids (fade/scale in with radiating ticks). */
  spawnCentroids: (a) => ({ set: { centroids: a.centroids, prevCentroids: null, moveT: 1, centroidReveal: 0, centroidTicks: 0 }, tween: { centroidReveal: 1, centroidTicks: 1 } }),
};

/** Expects resolved values: tween targets are numbers by now (references resolved by the caller). */
export function expand(action: Omit<ActionSpec, "tween"> & { tween?: Record<string, number> }): Step {
  if (action.macro) {
    const m = MACROS[action.macro];
    if (!m) throw new Error(`unknown macro "${action.macro}"`);
    const step = m(action.args ?? {});
    return { set: { ...step.set, ...action.set }, tween: { ...step.tween, ...action.tween } };
  }
  return { set: action.set, tween: action.tween };
}

export type TimedStep = Step & { startFrame: number; endFrame: number; ease: EaseName };

function applySet(state: Props, set: Props | undefined) {
  if (!set) return;
  const snapshot = { ...state };
  for (const [k, v] of Object.entries(set)) {
    state[k] = typeof v === "string" && v.startsWith("$prev:") ? snapshot[v.slice(6)] ?? null : v;
  }
}

/**
 * Precompute, for every step, the state just before its tween runs (after its own `set`).
 * O(n²) once per element; evaluation per frame is then O(n).
 */
export function prepare(initial: Props, steps: readonly TimedStep[]): Props[] {
  const from: Props[] = [];
  steps.forEach((st, i) => {
    const s = evalWith(initial, steps, from, st.startFrame, i);
    applySet(s, st.set);
    from.push(s);
  });
  return from;
}

function evalWith(initial: Props, steps: readonly TimedStep[], from: Props[], frame: number, limit: number): Props {
  const state: Props = { ...initial };
  for (let i = 0; i < limit; i++) {
    const st = steps[i];
    if (st.startFrame > frame) break;
    applySet(state, st.set);
    if (st.tween) {
      const p = progressOf(st, frame);
      for (const [k, to] of Object.entries(st.tween)) state[k] = lerpAny(from[i][k], to, p);
    }
  }
  return state;
}

/** Props at `frame`. Steps must be sorted by startFrame (stable). Pass `prepared` to avoid recomputation. */
export function evaluate(initial: Props, steps: readonly TimedStep[], frame: number, prepared?: Props[]): Props {
  const from = prepared ?? prepare(initial, steps);
  return evalWith(initial, steps, from, frame, steps.length);
}

function progressOf(st: TimedStep, frame: number): number {
  if (frame >= st.endFrame) return 1;
  if (frame <= st.startFrame) return 0;
  return ease[st.ease]((frame - st.startFrame) / (st.endFrame - st.startFrame));
}

function lerpAny(from: unknown, to: number, p: number): number {
  const a = typeof from === "number" ? from : 0;
  return a + (to - a) * p;
}
