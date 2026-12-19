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
const sans = { fontFamily: fonts.sans, fontSize: 28, fontWeight: 600 } as const;
const FRAME = "rgba(230,246,245,0.45)";
const INK = "#061A1C";

const TOPIC_COL: Record<string, string> = { exams: AQUA, fees: PEACH, library: CORAL, housing: LIME, wellbeing: DUSK, it: "rgba(230,246,245,0.7)" };

type Chunk = { id: string; section: string; topic: string; title: string; text: string; x: number; y: number };
type Hit = { id: string; s: number };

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

const fmt2 = (v: number, lang: string) => formatNumber(v, "fixed2", lang);

const Bubble: React.FC<{ x: number; y: number; w: number; lines: string[]; fill: string; colour: string; right?: boolean; stroke?: string }> = ({ x, y, w, lines, fill, colour, right, stroke }) => (
  <g>
    <rect x={x} y={y} width={w} height={lines.length * 40 + 34} rx={24} fill={fill} stroke={stroke ?? "none"} strokeWidth={2} />
    {lines.map((l, i) => (
      <text key={i} x={right ? x + w - 26 : x + 26} y={y + 48 + i * 40} textAnchor={right ? "end" : "start"} {...sans} fill={colour}>{l}</text>
    ))}
  </g>
);

/** A student's question and the chatbot's reply, with a tag under the reply. */
export const RagChat: React.FC<{
  width: number;
  question: string;
  answer: string;
  labels: { title: string; you: string; bot: string; tag: string };
  tagColour?: string;
  qT?: number;
  answerT?: number;
  tagT?: number;
}> = ({ width, question, answer, labels, tagColour = CORAL, qT = 1, answerT = 1, tagT = 0 }) => {
  const ql = wrap(question, 30), al = wrap(answer, 36);
  const ay = 120 + ql.length * 40 + 110;
  const words = answer.split(" ");
  const k = Math.round(clamp01(answerT) * words.length);
  const shown = wrap(words.slice(0, k).join(" "), 36);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <g opacity={clamp01(qT)}>
        <text x={width - 50} y={104} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.you}</text>
        <Bubble x={width - 50 - 600} y={118} w={600} lines={ql} fill={withAlpha(AQUA, 0.9)} colour={INK} right />
      </g>
      <g opacity={k > 0 ? 1 : 0}>
        <text x={50} y={ay - 16} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.bot}</text>
        <rect x={50} y={ay} width={680} height={al.length * 40 + 34} rx={24} fill="rgba(230,246,245,0.08)" stroke={FRAME} strokeWidth={1.5} />
        {shown.map((l, i) => (
          <text key={i} x={76} y={ay + 48 + i * 40} {...sans} fill={colours.text.primary}>{l}</text>
        ))}
      </g>
      <text x={50} y={ay + al.length * 40 + 90} {...mono} fill={tagColour} opacity={clamp01(tagT)}>{labels.tag}</text>
    </svg>
  );
};

/** Question → search the handbook → top passages → model → answer with a source. `reveal` 0..5. */
export const RagFlow: React.FC<{ width: number; labels: { steps: readonly string[]; subs: readonly string[] }; reveal?: number }> = ({ width, labels, reveal = 5 }) => {
  const cols = [colours.text.primary, PEACH, PEACH, DUSK, AQUA];
  const bh = 92, gap = 34, top = 20, x = 120, w = width - 240;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <marker id="rfArrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={FRAME} /></marker>
      </defs>
      {labels.steps.map((s, i) => {
        const t = clamp01(reveal - i);
        const y = top + i * (bh + gap);
        return (
          <g key={i} opacity={t} transform={`translate(0, ${(1 - t) * 10})`}>
            <rect x={x} y={y} width={w} height={bh} rx={18} fill={withAlpha(cols[i] === colours.text.primary ? AQUA : cols[i], 0.12)} stroke={cols[i]} strokeWidth={2} />
            <text x={width / 2} y={y + 40} textAnchor="middle" {...mono} fill={cols[i]}>{s}</text>
            <text x={width / 2} y={y + 72} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.subs[i]}</text>
            {i > 0 && <line x1={width / 2} x2={width / 2} y1={y - gap + 4} y2={y - 6} stroke={FRAME} strokeWidth={2.5} markerEnd="url(#rfArrow)" />}
          </g>
        );
      })}
    </svg>
  );
};

/**
 * The handbook cut into chunks (`cutT`), then each chunk as a dot on a map of meaning (`mapT`), coloured by
 * topic. `queryT` adds the question as a dot; `matchT` draws lines to the closest chunks with their scores;
 * `cardT` shows the best match's text.
 */
export const ChunkMap: React.FC<{
  width: number;
  chunks: readonly Chunk[];
  topics: Record<string, number[]>;
  query?: readonly number[];
  top?: readonly Hit[];
  labels: { handbook: string; title: string; names: Record<string, string>; question: string; best: string };
  cutT?: number;
  mapT?: number;
  queryT?: number;
  matchT?: number;
  cardT?: number;
  lang?: string;
}> = ({ width, chunks, topics, query = [0, 0], top = [], labels, cutT = 1, mapT = 1, queryT = 0, matchT = 0, cardT = 0, lang = "en" }) => {
  const ct = clamp01(cutT), mt = clamp01(mapT), qt = clamp01(queryT), at = clamp01(matchT), kt = clamp01(cardT);
  const bx = 40, by = 70, bw = width - 80, bh = 470;
  const sx = (v: number) => bx + 30 + v * (bw - 60);
  const sy = (v: number) => by + bh - 24 - v * (bh - 48);
  const byId = Object.fromEntries(chunks.map((c) => [c.id, c]));
  const best = top.length ? byId[top[0].id] : undefined;
  // handbook page
  const pw = 380, px = width / 2 - pw / 2, py = 90;
  const stripes = chunks.slice(0, 10);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <g opacity={1 - mt}>
        <text x={width / 2} y={50} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.handbook}</text>
        {stripes.map((c, i) => {
          const y = py + i * (46 + 14 * ct);
          return (
            <g key={c.id} transform={`translate(${ct * (i % 2 ? 30 : -30)}, 0)`}>
              <rect x={px} y={y} width={pw} height={42} rx={ct * 8} fill={withAlpha(TOPIC_COL[c.topic], 0.12 + 0.2 * ct)} stroke={ct > 0.3 ? TOPIC_COL[c.topic] : "none"} strokeWidth={1.5} />
              {[0, 1].map((l) => (
                <rect key={l} x={px + 16} y={y + 10 + l * 14} width={(pw - 40) * (l ? 0.6 : 0.9)} height={6} rx={3} fill="rgba(230,246,245,0.35)" />
              ))}
            </g>
          );
        })}
      </g>
      <g opacity={mt}>
        <text x={bx} y={50} {...mono} fill={colours.text.primary}>{labels.title}</text>
        <rect x={bx} y={by} width={bw} height={bh} rx={16} fill="rgba(230,246,245,0.03)" stroke={FRAME} strokeWidth={1.2} />
        {Object.entries(topics).map(([k, p]) => (
          <text key={k} x={sx(p[0])} y={sy(p[1]) - 58} textAnchor="middle" {...plain} fontSize={fs - 4} fill={TOPIC_COL[k]} opacity={0.9 - 0.5 * at}>{labels.names[k]}</text>
        ))}
        {chunks.map((c) => {
          const hit = top.findIndex((h) => h.id === c.id);
          return <circle key={c.id} cx={sx(c.x)} cy={sy(c.y)} r={hit >= 0 && at > 0 ? 11 : 8} fill={TOPIC_COL[c.topic]} opacity={hit >= 0 || at === 0 ? 1 : 1 - 0.6 * at} />;
        })}
        {top.map((h, i) => {
          const c = byId[h.id];
          return (
            <g key={h.id} opacity={clamp01(at * 3 - i)}>
              <line x1={sx(query[0])} y1={sy(query[1])} x2={sx(c.x)} y2={sy(c.y)} stroke={colours.text.primary} strokeWidth={i === 0 ? 3 : 1.6} strokeDasharray={i === 0 ? "none" : "6 6"} />
              <rect x={sx(c.x) + 14} y={sy(c.y) - 40} width={80} height={32} rx={8} fill="rgba(6,26,28,0.9)" />
              <text x={sx(c.x) + 54} y={sy(c.y) - 17} textAnchor="middle" {...mono} fontSize={fs - 2} fill={i === 0 ? AQUA : colours.text.muted}>{fmt2(h.s, lang)}</text>
            </g>
          );
        })}
        <g opacity={qt}>
          <rect x={sx(query[0]) - 12} y={sy(query[1]) - 12} width={24} height={24} transform={`rotate(45 ${sx(query[0])} ${sy(query[1])})`} fill={colours.text.primary} />
          <text x={sx(query[0]) - 22} y={sy(query[1]) + 9} textAnchor="end" {...mono} fill={colours.text.primary}>{labels.question}</text>
        </g>
        {best && (
          <g opacity={kt} transform={`translate(0, ${(1 - kt) * 10})`}>
            <rect x={bx} y={by + bh + 18} width={bw} height={118} rx={16} fill={withAlpha(AQUA, 0.1)} stroke={AQUA} strokeWidth={2} />
            <text x={bx + 24} y={by + bh + 54} {...mono} fill={AQUA}>{labels.best.replace("{s}", best.section)} · {best.title}</text>
            {wrap(best.text, 64).slice(0, 2).map((l, i) => (
              <text key={i} x={bx + 24} y={by + bh + 90 + i * 32} fontFamily={fonts.sans} fontSize={24} fill={colours.text.primary}>{l}</text>
            ))}
          </g>
        )}
      </g>
    </svg>
  );
};

/** The prompt the model receives: instruction, the top passages and the question; then the answer with its source. */
export const PromptView: React.FC<{
  width: number;
  chunks: readonly Chunk[];
  top: readonly Hit[];
  question: string;
  labels: { prompt: string; instruction: string; passages: string; q: string; answer: string; source: string };
  promptT?: number;
  answerT?: number;
}> = ({ width, chunks, top, question, labels, promptT = 1, answerT = 0 }) => {
  const byId = Object.fromEntries(chunks.map((c) => [c.id, c]));
  const pt = clamp01(promptT), at = clamp01(answerT);
  const x = 40, w = width - 80;
  const passages = top.slice(0, 2).map((h) => byId[h.id]);
  let y = 70;
  const lines: React.ReactNode[] = [];
  const add = (node: React.ReactNode, h: number) => {
    lines.push(<g key={lines.length} opacity={clamp01(pt * 4 - lines.length)}>{node}</g>);
    y += h;
  };
  add(<text x={x + 24} y={y + 30} {...mono} fill={LIME}>{labels.instruction}</text>, 56);
  add(<text x={x + 24} y={y + 26} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.passages}</text>, 36);
  passages.forEach((c) => {
    const tl = wrap(`[${c.section}] ${c.text}`, 58).slice(0, 2);
    add(
      <g>
        <rect x={x + 20} y={y} width={w - 40} height={tl.length * 30 + 20} rx={10} fill={withAlpha(TOPIC_COL[c.topic], 0.12)} />
        {tl.map((l, i) => <text key={i} x={x + 36} y={y + 32 + i * 30} fontFamily={fonts.sans} fontSize={22} fill={colours.text.primary}>{l}</text>)}
      </g>,
      tl.length * 30 + 32,
    );
  });
  add(<text x={x + 24} y={y + 28} {...mono} fill={AQUA}>{labels.q} <tspan fontFamily={fonts.sans} fontWeight={600} fontSize={24} fill={colours.text.primary}>{question}</tspan></text>, 50);
  const boxH = y - 70 + 10;
  const al = wrap(labels.answer, 40);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={x} y={50} {...mono} fill={colours.text.primary}>{labels.prompt}</text>
      <rect x={x} y={70} width={w} height={boxH} rx={16} fill="rgba(230,246,245,0.04)" stroke={FRAME} strokeWidth={1.5} />
      {lines}
      <g opacity={at} transform={`translate(0, ${(1 - at) * 10})`}>
        <rect x={x} y={y + 30} width={w} height={al.length * 38 + 82} rx={22} fill="rgba(230,246,245,0.08)" stroke={AQUA} strokeWidth={2} />
        {al.map((l, i) => <text key={i} x={x + 26} y={y + 76 + i * 38} {...sans} fill={colours.text.primary}>{l}</text>)}
        <text x={x + 26} y={y + 76 + al.length * 38 + 10} {...mono} fontSize={fs - 2} fill={AQUA}>{labels.source}</text>
      </g>
    </svg>
  );
};

/** Three cards: up to date, your own documents, checkable. `reveal` 0..3. */
export const BenefitCards: React.FC<{ width: number; labels: { titles: readonly string[]; subs: readonly string[] }; reveal?: number }> = ({ width, labels, reveal = 3 }) => {
  const cols = [LIME, PEACH, AQUA];
  const icons = ["01", "02", "03"];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {labels.titles.map((t, i) => {
        const o = clamp01(reveal - i);
        const y = 20 + i * 220;
        return (
          <g key={i} opacity={o} transform={`translate(0, ${(1 - o) * 12})`}>
            <rect x={40} y={y} width={width - 80} height={190} rx={20} fill={withAlpha(cols[i], 0.1)} stroke={cols[i]} strokeWidth={2} />
            <text x={100} y={y + 112} textAnchor="middle" fontFamily={fonts.mono} fontSize={48} fontWeight={700} fill={cols[i]}>{icons[i]}</text>
            <text x={170} y={y + 72} {...mono} fontSize={fs + 4} fill={cols[i]}>{t}</text>
            {wrap(labels.subs[i], 40).map((l, k) => (
              <text key={k} x={170} y={y + 116 + k * 34} fontFamily={fonts.sans} fontSize={26} fill={colours.text.primary}>{l}</text>
            ))}
          </g>
        );
      })}
    </svg>
  );
};

/**
 * A retrieval failure: the resit-cost question lands nearer the library-fines chunk, so the answer is wrong.
 * Then (`testT`) a table of known questions, and (`noneT`) a question with nothing close enough.
 */
export const FailView: React.FC<{
  width: number;
  chunks: readonly Chunk[];
  failQuery: readonly number[];
  fail: readonly Hit[];
  failQuestion: string;
  tests: readonly { q: string; want: string; got: string; s: number; ok: boolean }[];
  noAnswerQuestion: string;
  noneBest: Hit;
  threshold: number;
  labels: { wrong: string; wrongAnswer: string; got: string; tests: string; none: string; noneAnswer: string };
  aT?: number;
  testT?: number;
  noneT?: number;
  lang?: string;
}> = ({ width, chunks, failQuery, fail, failQuestion, tests, noAnswerQuestion, noneBest, threshold, labels, aT = 1, testT = 0, noneT = 0, lang = "en" }) => {
  const byId = Object.fromEntries(chunks.map((c) => [c.id, c]));
  const at = clamp01(aT) * (1 - clamp01(testT)), tt = clamp01(testT), nt = clamp01(noneT);
  // zoomed map around the fees / library area
  const bx = 40, by = 110, bw = width - 80, bh = 300;
  const vx0 = 0.5, vx1 = 0.95, vy0 = 0.3, vy1 = 0.8;
  const sx = (v: number) => bx + ((v - vx0) / (vx1 - vx0)) * bw;
  const sy = (v: number) => by + bh - ((v - vy0) / (vy1 - vy0)) * bh;
  const got = byId[fail[0].id];
  const right = byId["resitfee"];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <g opacity={at}>
        <text x={bx} y={44} {...mono} fill={colours.text.primary}>“{failQuestion}”</text>
        <text x={bx} y={86} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.got.replace("{t}", got.title).replace("{s}", fmt2(fail[0].s, lang))}</text>
        <rect x={bx} y={by} width={bw} height={bh} rx={16} fill="rgba(230,246,245,0.03)" stroke={FRAME} strokeWidth={1.2} />
        {chunks.filter((c) => c.x > vx0 && c.x < vx1 && c.y > vy0 && c.y < vy1).map((c) => (
          <g key={c.id}>
            <circle cx={sx(c.x)} cy={sy(c.y)} r={c.id === got.id || c.id === right.id ? 12 : 8} fill={TOPIC_COL[c.topic]} opacity={c.id === got.id || c.id === right.id ? 1 : 0.45} />
            {(c.id === got.id || c.id === right.id) && (
              <text x={sx(c.x) + (c.id === right.id ? 20 : -20)} y={sy(c.y) + 8} textAnchor={c.id === right.id ? "start" : "end"} {...plain} fontSize={fs - 4} fill={TOPIC_COL[c.topic]}>{c.title}</text>
            )}
          </g>
        ))}
        <line x1={sx(failQuery[0])} y1={sy(failQuery[1])} x2={sx(got.x)} y2={sy(got.y)} stroke={CORAL} strokeWidth={3} />
        <line x1={sx(failQuery[0])} y1={sy(failQuery[1])} x2={sx(right.x)} y2={sy(right.y)} stroke={PEACH} strokeWidth={1.6} strokeDasharray="6 6" />
        <rect x={sx(failQuery[0]) - 11} y={sy(failQuery[1]) - 11} width={22} height={22} transform={`rotate(45 ${sx(failQuery[0])} ${sy(failQuery[1])})`} fill={colours.text.primary} />
        <Bubble x={bx} y={by + bh + 30} w={bw} lines={wrap(labels.wrongAnswer, 46)} fill="rgba(230,246,245,0.08)" colour={colours.text.primary} stroke={CORAL} />
        <text x={bx} y={by + bh + 30 + wrap(labels.wrongAnswer, 46).length * 40 + 80} {...mono} fill={CORAL}>{labels.wrong}</text>
      </g>
      <g opacity={tt}>
        <text x={bx} y={44} {...mono} fill={colours.text.primary}>{labels.tests}</text>
        {tests.map((t, i) => {
          const y = 80 + i * 78;
          return (
            <g key={i}>
              <rect x={bx} y={y} width={bw} height={64} rx={12} fill={t.ok ? "rgba(230,246,245,0.05)" : withAlpha(CORAL, 0.15)} />
              <text x={bx + 20} y={y + 41} fontFamily={fonts.sans} fontSize={24} fill={colours.text.primary}>{t.q}</text>
              <text x={bx + bw - 24} y={y + 43} textAnchor="end" {...mono} fontSize={fs + 4} fill={t.ok ? LIME : CORAL}>{t.ok ? "✓" : "✗"}</text>
            </g>
          );
        })}
        <g opacity={nt}>
          <rect x={bx} y={500} width={bw} height={150} rx={16} fill="rgba(230,246,245,0.05)" stroke={LIME} strokeWidth={2} />
          <text x={bx + 20} y={540} fontFamily={fonts.sans} fontSize={24} fill={colours.text.primary}>“{noAnswerQuestion}”</text>
          <text x={bx + 20} y={580} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.none.replace("{s}", fmt2(noneBest.s, lang)).replace("{t}", fmt2(threshold, lang))}</text>
          <text x={bx + 20} y={626} {...mono} fill={LIME}>{labels.noneAnswer}</text>
        </g>
      </g>
    </svg>
  );
};
