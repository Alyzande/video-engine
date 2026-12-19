import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01 } from "./scale";

const fs = type.minimum;
const AQUA = series[0].colour;
const CORAL = series[1].colour;
const DUSK = series[2].colour;
const PEACH = series[3].colour;
const LIME = series[4].colour;
const mono = { fontFamily: fonts.mono, fontWeight: 700, fontSize: fs } as const;
const plain = { fontFamily: fonts.mono, fontSize: fs } as const;
const sans = { fontFamily: fonts.sans, fontSize: 30, fontWeight: 600 } as const;
const GRID = "rgba(230,246,245,0.14)";
const FRAME = "rgba(230,246,245,0.45)";
const INK = "#061A1C";
const END = "<end>";

type Tok = [string, number];
type Step = { token: string; p: number; top: Tok[] };

const pct = (v: number, lang: string) => formatNumber(v, "percent0", lang);

function wrap(text: string, max: number): string[] {
  const out: string[] = [];
  let line = "";
  for (const w of text.split(" ")) {
    if ((line + " " + w).trim().length > max && line) {
      out.push(line);
      line = w;
    } else line = (line + " " + w).trim();
  }
  if (line) out.push(line);
  return out;
}

const shown = (t: string) => (t === END ? "⏹ end" : t.replace("_", " "));

/** A chat bubble pair: the customer's question, and the answer appearing word by word (`reveal`). */
const Bubble: React.FC<{ x: number; y: number; w: number; lines: string[]; fill: string; colour: string; right?: boolean }> = ({ x, y, w, lines, fill, colour, right }) => (
  <g>
    <rect x={x} y={y} width={w} height={lines.length * 44 + 36} rx={26} fill={fill} />
    {lines.map((l, i) => (
      <text key={i} x={right ? x + w - 28 : x + 28} y={y + 52 + i * 44} textAnchor={right ? "end" : "start"} {...sans} fill={colour}>{l}</text>
    ))}
  </g>
);

export const ChatView: React.FC<{
  width: number;
  question: string;
  answer: string;
  labels: { title: string; you: string; bot: string };
  reveal?: number;
  qT?: number;
}> = ({ width, question, answer, labels, reveal = 1, qT = 1 }) => {
  const words = answer.split(" ");
  const k = Math.round(clamp01(reveal) * words.length);
  const part = words.slice(0, k).join(" ");
  const qLines = wrap(question, 30);
  const aLines = wrap(part, 34);
  const aFull = wrap(answer, 34).length;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={50} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <line x1={60} x2={width - 60} y1={80} y2={80} stroke={GRID} strokeWidth={1.5} />
      <g opacity={clamp01(qT)}>
        <text x={width - 60} y={130} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.you}</text>
        <Bubble x={width - 60 - 600} y={146} w={600} lines={qLines} fill={withAlpha(AQUA, 0.9)} colour={INK} right />
      </g>
      <g opacity={k > 0 ? 1 : 0}>
        <text x={60} y={300} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.bot}</text>
        <rect x={60} y={316} width={680} height={aFull * 44 + 36} rx={26} fill="rgba(230,246,245,0.08)" stroke={FRAME} strokeWidth={1.5} />
        {aLines.map((l, i) => (
          <text key={i} x={88} y={368 + i * 44} {...sans} fill={colours.text.primary}>{l}</text>
        ))}
      </g>
    </svg>
  );
};

/** The text so far, then the most likely next tokens with their probabilities. */
export const NextBars: React.FC<{
  width: number;
  context: string;
  top: readonly Tok[];
  labels: { title: string; vocab: string };
  vocabSize: number;
  reveal?: number;
  lang?: string;
}> = ({ width, context, top, labels, vocabSize, reveal = 1, lang = "en" }) => {
  const x0 = 220, x1 = width - 140, y0 = 240, row = 62;
  const rv = clamp01(reveal);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <rect x={40} y={20} width={width - 80} height={wrap(context, 50).length * 44 + 46} rx={20} fill="rgba(230,246,245,0.06)" stroke={FRAME} strokeWidth={1.5} />
      {wrap(context, 50).map((l, i, arr) => (
        <text key={i} x={70} y={74 + i * 44} {...sans} fill={colours.text.primary}>
          {l}
          {i === arr.length - 1 && <tspan fill={AQUA}> ▌</tspan>}
        </text>
      ))}
      <text x={40} y={y0 - 50} {...mono} fill={colours.text.primary}>{labels.title}</text>
      {top.map(([t, p], i) => {
        const y = y0 + i * row;
        const tt = clamp01(rv * top.length - i);
        const w = Math.max(3, p * (x1 - x0) * tt);
        return (
          <g key={t} opacity={tt}>
            <text x={x0 - 20} y={y + 30} textAnchor="end" {...mono} fill={i === 0 ? AQUA : colours.text.primary}>"{shown(t)}"</text>
            <rect x={x0} y={y + 6} width={w} height={34} rx={6} fill={i === 0 ? AQUA : withAlpha(AQUA, 0.45)} />
            <text x={x0 + w + 14} y={y + 32} {...mono} fill={i === 0 ? AQUA : colours.text.muted}>{p < 0.01 ? "<1%" : pct(p, lang)}</text>
          </g>
        );
      })}
      <text x={40} y={y0 + top.length * row + 30} {...plain} fill={colours.text.muted} opacity={rv}>{labels.vocab.replace("{n}", String(vocabSize))}</text>
    </svg>
  );
};

/** The generation loop: text → model → probabilities → pick → append, with the answer growing step by step. */
export const LoopView: React.FC<{
  width: number;
  steps: readonly Step[];
  labels: { text: string; model: string; probs: string; pick: string; append: string; stop: string };
  reveal?: number;
  lang?: string;
}> = ({ width, steps, labels, reveal = 0, lang = "en" }) => {
  const n = steps.length;
  const k = Math.min(n, Math.floor(clamp01(reveal) * n + 1e-6));
  const box = (x: number, y: number, w: number, label: string, col: string, on: boolean) => (
    <g>
      <rect x={x} y={y} width={w} height={70} rx={16} fill={on ? withAlpha(col, 0.25) : "rgba(230,246,245,0.05)"} stroke={col} strokeWidth={2} />
      <text x={x + w / 2} y={y + 44} textAnchor="middle" {...mono} fill={col}>{label}</text>
    </g>
  );
  const phase = (clamp01(reveal) * n) % 1;
  const bw = 200, gap = (width - 80 - 4 * bw) / 3;
  const xs = [0, 1, 2, 3].map((i) => 40 + i * (bw + gap));
  const cur = k < n ? steps[k] : steps[n - 1];
  // chips
  const chips: { t: string; p: number; x: number; y: number; w: number }[] = [];
  let cx = 40, cy = 300;
  for (let i = 0; i < k; i++) {
    const t = shown(steps[i].token);
    const w = t.length * 16 + 28;
    if (cx + w > width - 40) {
      cx = 40;
      cy += 96;
    }
    chips.push({ t, p: steps[i].p, x: cx, y: cy, w });
    cx += w + 10;
  }
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {box(xs[0], 40, bw, labels.text, colours.text.primary, phase < 0.25)}
      {box(xs[1], 40, bw, labels.model, DUSK, phase >= 0.25 && phase < 0.5)}
      {box(xs[2], 40, bw, labels.probs, PEACH, phase >= 0.5 && phase < 0.75)}
      {box(xs[3], 40, bw, labels.pick, AQUA, phase >= 0.75)}
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${xs[i] + bw + 6},75 L${xs[i + 1] - 10},75`} stroke={FRAME} strokeWidth={2.5} markerEnd="url(#gArrow)" />
      ))}
      <path d={`M${xs[3] + bw / 2},112 L${xs[3] + bw / 2},170 L${xs[0] + bw / 2},170 L${xs[0] + bw / 2},120`} fill="none" stroke={AQUA} strokeWidth={2.5} strokeDasharray="8 6" markerEnd="url(#gArrowA)" />
      <text x={width / 2} y={204} textAnchor="middle" {...plain} fill={AQUA}>{labels.append}</text>
      <defs>
        <marker id="gArrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={FRAME} /></marker>
        <marker id="gArrowA" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={AQUA} /></marker>
      </defs>
      {chips.map((c, i) => (
        <g key={i}>
          <rect x={c.x} y={c.y} width={c.w} height={52} rx={10} fill={c.t.startsWith("⏹") ? withAlpha(CORAL, 0.3) : withAlpha(AQUA, i === k - 1 ? 0.45 : 0.18)} stroke={c.t.startsWith("⏹") ? CORAL : "none"} strokeWidth={2} />
          <text x={c.x + c.w / 2} y={c.y + 35} textAnchor="middle" {...mono} fill={colours.text.primary}>{c.t}</text>
          <text x={c.x + c.w / 2} y={c.y + 78} textAnchor="middle" {...plain} fontSize={fs - 6} fill={colours.text.muted}>{pct(c.p, lang)}</text>
        </g>
      ))}
      {k >= n && <text x={40} y={cy + 140} {...mono} fill={CORAL}>{labels.stop}</text>}
      {k < n && k > 0 && (
        <text x={40} y={cy + 140} {...plain} fill={colours.text.muted}>
          {cur.top.map(([t, p]) => `${shown(t)} ${pct(p, lang)}`).join("  ·  ")}
        </text>
      )}
    </svg>
  );
};

/** The first answer word's probabilities at three temperatures, each with an example answer. `reveal` 0..3. */
export const TempView: React.FC<{
  width: number;
  temps: readonly { t: number; top: Tok[]; mode: string; modeCount: number; variant: string; wanderExample: string }[];
  nSamples: number;
  labels: { temp: string; low: string; mid: string; high: string; same: string };
  reveal?: number;
  lang?: string;
}> = ({ width, temps, nSamples, labels, reveal = 3, lang = "en" }) => {
  const rowH = 226, top = 20;
  const names = [labels.low, labels.mid, labels.high];
  const cols = [AQUA, PEACH, CORAL];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {temps.map((t, k) => {
        const y = top + k * rowH;
        const o = clamp01(reveal - k);
        const ex = k === 0 ? t.mode : k === 1 ? t.variant : t.wanderExample;
        const lines = wrap(`“${ex}”`, 44).slice(0, 2);
        return (
          <g key={k} opacity={o} transform={`translate(0, ${(1 - o) * 12})`}>
            <text x={40} y={y + 34} {...mono} fill={cols[k]}>{labels.temp} {formatNumber(t.t, "fixed1", lang)} · {names[k]}</text>
            {t.top.slice(0, 3).map(([tok, p], i) => {
              const x = 40 + i * 290;
              return (
                <g key={tok}>
                  <text x={x} y={y + 80} {...plain} fill={colours.text.primary}>{shown(tok)}</text>
                  <rect x={x} y={y + 92} width={260} height={14} rx={7} fill="rgba(230,246,245,0.1)" />
                  <rect x={x} y={y + 92} width={260 * p} height={14} rx={7} fill={cols[k]} />
                  <text x={x + 260} y={y + 80} textAnchor="end" {...mono} fill={cols[k]}>{pct(p, lang)}</text>
                </g>
              );
            })}
            {lines.map((l, i) => (
              <text key={i} x={40} y={y + 148 + i * 34} fontFamily={fonts.sans} fontSize={26} fontStyle="italic" fill={colours.text.muted}>{l}</text>
            ))}
            {k === 0 && (
              <text x={width - 40} y={y + 34} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>
                {labels.same.replace("{k}", String(t.modeCount)).replace("{n}", String(nSamples))}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};

/** Top-p: sorted probabilities with the running total; tokens past the cut are dropped. */
export const TopPView: React.FC<{
  width: number;
  topP: { t: number; top: Tok[]; kept: number; keptMass: number; dropped: number; tailMass: number; wanderWithout: number; wanderWith: number };
  cut: number;
  nSamples: number;
  labels: { title: string; keep: string; drop: string; wander: string; without: string; with: string };
  cutT?: number;
  countT?: number;
  lang?: string;
}> = ({ width, topP, cut, nSamples, labels, cutT = 0, countT = 0, lang = "en" }) => {
  const x0 = 60, x1 = width - 40, y0 = 100, y1 = 400;
  const n = topP.top.length;
  const bw = (x1 - x0) / n;
  const sy = (v: number) => y1 - v * (y1 - y0);
  const ct = clamp01(cutT), nt = clamp01(countT);
  let cum = 0;
  const cums = topP.top.map(([, p]) => (cum += p));
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={x0} y={46} {...mono} fill={colours.text.primary}>{labels.title.replace("{t}", formatNumber(topP.t, "fixed1", lang))}</text>
      <line x1={x0} x2={x1} y1={y1} y2={y1} stroke={FRAME} strokeWidth={2} />
      <line x1={x0} x2={x1} y1={sy(cut)} y2={sy(cut)} stroke={FRAME} strokeWidth={1.5} strokeDasharray="6 8" opacity={ct} />
      <text x={x1} y={sy(cut) - 12} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted} opacity={ct}>{pct(cut, lang)}</text>
      {topP.top.map(([t, p], i) => {
        const drop = i >= topP.kept;
        return (
          <g key={t + i}>
            <rect x={x0 + i * bw + 6} y={sy(p)} width={bw - 12} height={y1 - sy(p)} rx={4} fill={drop ? withAlpha(CORAL, 0.8 - 0.55 * ct) : AQUA} />
            <text transform={`translate(${x0 + i * bw + bw / 2 + 8}, ${y1 + 18}) rotate(60)`} {...plain} fontSize={fs - 6} fill={drop && ct > 0.5 ? withAlpha(CORAL, 0.6) : colours.text.muted}>{shown(t)}</text>
            <circle cx={x0 + i * bw + bw / 2} cy={sy(cums[i])} r={5} fill={colours.text.primary} opacity={ct} />
          </g>
        );
      })}
      <path d={cums.map((c, i) => `${i ? "L" : "M"}${x0 + i * bw + bw / 2},${sy(c)}`).join("")} fill="none" stroke={colours.text.primary} strokeWidth={2} opacity={ct * 0.8} />
      <g opacity={ct}>
        <text x={x0} y={y1 + 130} {...mono} fill={AQUA}>{labels.keep.replace("{k}", String(topP.kept)).replace("{m}", pct(topP.keptMass, lang))}</text>
        <text x={x0} y={y1 + 168} {...mono} fill={CORAL}>{labels.drop.replace("{k}", String(topP.dropped)).replace("{m}", pct(topP.tailMass, lang))}</text>
      </g>
      <g opacity={nt}>
        <text x={x0} y={y1 + 220} {...plain} fill={colours.text.muted}>{labels.wander}</text>
        <text x={x0} y={y1 + 256} {...mono} fill={CORAL}>{labels.without} {topP.wanderWithout} / {nSamples}</text>
        <text x={x0 + 420} y={y1 + 256} {...mono} fill={AQUA}>{labels.with} {topP.wanderWith} / {nSamples}</text>
      </g>
    </svg>
  );
};

/** Training: a window slides along a conversation predicting each next word; the loss falls; then a second stage. */
export const TrainView: React.FC<{
  width: number;
  sample: readonly string[];
  window: number;
  loss: readonly number[];
  nDialogues: number;
  nExamples: number;
  labels: { title: string; next: string; loss: string; ours: string; real: string; stage2: string };
  slide?: number;
  lossT?: number;
  stage2T?: number;
  lang?: string;
}> = ({ width, sample, window: W, loss, nDialogues, nExamples, labels, slide = 0, lossT = 0, stage2T = 0, lang = "en" }) => {
  const toks = sample.filter((t) => t !== END);
  const pos = Math.min(toks.length - 1, 3 + Math.floor(clamp01(slide) * (toks.length - 4)));
  const lo = Math.max(0, pos - W);
  // lay out tokens in rows
  const items: { t: string; x: number; y: number; w: number; i: number }[] = [];
  let x = 40, y = 90;
  toks.forEach((t, i) => {
    const w = shown(t).length * 16 + 22;
    if (x + w > width - 40) {
      x = 40;
      y += 64;
    }
    items.push({ t: shown(t), x, y, w, i });
    x += w + 8;
  });
  const lx0 = 100, lx1 = width - 40, ly0 = 320, ly1 = 460;
  const lmax = Math.max(...loss);
  const lk = Math.round(clamp01(lossT) * loss.length);
  const st = clamp01(stage2T);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={40} y={46} {...mono} fill={colours.text.primary}>{labels.title}</text>
      {items.map((it) => {
        const inCtx = it.i >= lo && it.i < pos;
        const isNext = it.i === pos;
        return (
          <g key={it.i}>
            <rect x={it.x} y={it.y} width={it.w} height={46} rx={8} fill={isNext ? PEACH : inCtx ? withAlpha(AQUA, 0.3) : "rgba(230,246,245,0.05)"} />
            <text x={it.x + it.w / 2} y={it.y + 32} textAnchor="middle" {...plain} fill={isNext ? INK : colours.text.primary}>{it.t}</text>
          </g>
        );
      })}
      <text x={width - 40} y={y + 90} textAnchor="end" {...plain} fontSize={fs - 4} fill={PEACH}>{labels.next}</text>
      <g opacity={clamp01(lossT * 4)}>
        <text x={lx0} y={ly0 - 20} {...mono} fill={colours.text.primary}>{labels.loss}</text>
        <line x1={lx0} x2={lx1} y1={ly1} y2={ly1} stroke={GRID} strokeWidth={1.5} />
        <path d={loss.slice(0, lk).map((v, i) => `${i ? "L" : "M"}${lx0 + (i / (loss.length - 1)) * (lx1 - lx0)},${ly1 - (v / lmax) * (ly1 - ly0)}`).join("")} fill="none" stroke={LIME} strokeWidth={4} />
        <text x={lx0} y={ly1 + 46} {...plain} fill={colours.text.muted}>{labels.ours.replace("{d}", formatNumber(nDialogues, "int", lang)).replace("{e}", formatNumber(nExamples, "int", lang))}</text>
        <text x={lx0} y={ly1 + 82} {...plain} fill={colours.text.muted}>{labels.real}</text>
      </g>
      <g opacity={st} transform={`translate(0, ${(1 - st) * 12})`}>
        <rect x={40} y={590} width={width - 80} height={76} rx={16} fill={withAlpha(DUSK, 0.2)} stroke={DUSK} strokeWidth={2} />
        <text x={width / 2} y={638} textAnchor="middle" {...mono} fill={DUSK}>{labels.stage2}</text>
      </g>
    </svg>
  );
};

/** A plant it never saw: a fluent, confident answer, each word's probability shown; then the fix. */
export const WrongView: React.FC<{
  width: number;
  question: string;
  steps: readonly Step[];
  labels: { you: string; bot: string; conf: string; fixTitle: string; fix: string };
  reveal?: number;
  fixT?: number;
  lang?: string;
}> = ({ width, question, steps, labels, reveal = 1, fixT = 0, lang = "en" }) => {
  const toks = steps.filter((s) => s.token !== END);
  const k = Math.round(clamp01(reveal) * toks.length);
  const items: { t: string; p: number; x: number; y: number; w: number }[] = [];
  let x = 60, y = 200;
  toks.slice(0, k).forEach((s) => {
    const t = shown(s.token);
    const w = t.length * 16 + 22;
    if (x + w > width - 60) {
      x = 60;
      y += 78;
    }
    items.push({ t, p: s.p, x, y, w });
    x += w + 8;
  });
  const ft = clamp01(fixT);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width - 60} y={40} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.you}</text>
      <Bubble x={width - 60 - 600} y={56} w={600} lines={[question]} fill={withAlpha(AQUA, 0.9)} colour={INK} right />
      <text x={60} y={180} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.bot}</text>
      {items.map((it, i) => (
        <g key={i} opacity={1 - 0.6 * ft}>
          <rect x={it.x} y={it.y} width={it.w} height={46} rx={8} fill={withAlpha(CORAL, 0.15 + 0.5 * it.p)} />
          <text x={it.x + it.w / 2} y={it.y + 32} textAnchor="middle" {...plain} fill={colours.text.primary}>{it.t}</text>
          <text x={it.x + it.w / 2} y={it.y + 70} textAnchor="middle" {...plain} fontSize={fs - 8} fill={colours.text.muted}>{pct(it.p, lang)}</text>
        </g>
      ))}
      <text x={60} y={y + 116} {...mono} fill={CORAL} opacity={k >= toks.length ? 1 - 0.6 * ft : 0}>{labels.conf}</text>
      <g opacity={ft} transform={`translate(0, ${(1 - ft) * 12})`}>
        <rect x={40} y={y + 150} width={width - 80} height={140} rx={18} fill={withAlpha(LIME, 0.12)} stroke={LIME} strokeWidth={2} />
        <text x={70} y={y + 194} {...mono} fill={LIME}>{labels.fixTitle}</text>
        {wrap(labels.fix, 46).map((l, i) => (
          <text key={i} x={70} y={y + 236 + i * 36} {...sans} fontSize={28} fill={colours.text.primary}>{l}</text>
        ))}
      </g>
    </svg>
  );
};
