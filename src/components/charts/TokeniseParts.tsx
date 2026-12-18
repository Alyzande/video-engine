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
const CHAR_W = 0.6; // monospace advance, as a share of the font size

type Chip = { text: string; x: number; y: number; w: number; i: number };

/**
 * Lay out chips left to right, wrapping at `maxW`. `gapAfter[i]` is the space after chip i
 * (small inside a word, larger between words).
 */
const flow = (texts: readonly string[], maxW: number, size: number, gapAfter: (i: number) => number, rowH: number, pad = 12): { chips: Chip[]; rows: number } => {
  const chips: Chip[] = [];
  let x = 0, y = 0;
  texts.forEach((t, i) => {
    const w = Math.max(t.length, 1) * size * CHAR_W + pad * 2;
    if (x + w > maxW && x > 0) { x = 0; y += rowH; }
    chips.push({ text: t, x, y, w, i });
    x += w + gapAfter(i);
  });
  return { chips, rows: Math.round(y / rowH) + 1 };
};

const PALETTE = [AQUA, PEACH, LIME, DUSK, CORAL];

/** Render a row of token chips, coloured in turn, revealed one by one (`reveal`). */
const Chips: React.FC<{
  texts: readonly string[];
  ends?: readonly boolean[];
  x0: number;
  y0: number;
  maxW: number;
  size?: number;
  reveal?: number;
  colour?: (i: number) => string;
  ids?: readonly number[];
  idT?: number;
  rowH?: number;
  lang?: string;
}> = ({ texts, ends, x0, y0, maxW, size = fs + 2, reveal = 1, colour, ids, idT = 0, rowH, lang = "en" }) => {
  const h = size + 22;
  const rh = rowH ?? (ids ? h + 50 : h + 14);
  const { chips } = flow(texts, maxW, size, (i) => (ends ? (ends[i] ? 14 : 3) : 8), rh);
  const n = texts.length;
  return (
    <g>
      {chips.map((c) => {
        const o = clamp01(reveal * n - c.i);
        const col = colour ? colour(c.i) : PALETTE[c.i % PALETTE.length];
        return (
          <g key={c.i} opacity={o}>
            <rect x={x0 + c.x} y={y0 + c.y} width={c.w} height={h} rx={8} fill={withAlpha(col, 0.16)} stroke={withAlpha(col, 0.8)} strokeWidth={2} />
            <text x={x0 + c.x + c.w / 2} y={y0 + c.y + h / 2 + size * 0.36} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={size}
              fill={colours.text.warm} style={{ whiteSpace: "pre" }}>{c.text}</text>
            {ids && (
              <text x={x0 + c.x + c.w / 2} y={y0 + c.y + h + 32} textAnchor="middle" {...mono} fontSize={fs - 2} fill={col} opacity={clamp01(idT * n - c.i)}>
                {formatNumber(ids[c.i], "int", lang)}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
};

/** The review as plain text, with the problem: a model only reads numbers (`questionT`). */
export const ReviewCard: React.FC<{
  width: number;
  review: string;
  labels: { from: string; stars: string; question: string };
  reveal?: number;
  questionT?: number;
}> = ({ width, review, labels, reveal = 1, questionT = 0 }) => {
  const rv = clamp01(reveal), qt = clamp01(questionT);
  const shown = review.slice(0, Math.round(rv * review.length));
  const words = shown.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > 26) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim();
  }
  if (cur) lines.push(cur);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <rect x={60} y={80} width={width - 120} height={330} rx={20} fill={withAlpha(PEACH, 0.06)} stroke={withAlpha(PEACH, 0.7)} strokeWidth={2.5} opacity={clamp01(rv * 4)} />
      <text x={100} y={140} {...mono} fill={PEACH} opacity={clamp01(rv * 4)}>{labels.from}</text>
      <text x={width - 100} y={140} textAnchor="end" {...mono} fill={PEACH} opacity={clamp01(rv * 4)}>{labels.stars}</text>
      {lines.map((l, i) => (
        <text key={i} x={100} y={220 + i * 60} fontFamily={fonts.sans} fontWeight={700} fontSize={fs + 16} fill={colours.text.warm}>{l}</text>
      ))}
      <g opacity={qt}>
        <text x={width / 2} y={500} textAnchor="middle" fontFamily={fonts.sans} fontWeight={800} fontSize={fs + 10} fill={AQUA}>{labels.question}</text>
        <text x={width / 2} y={580} textAnchor="middle" {...mono} fontSize={fs + 6} fill={colours.text.muted}>? ? ? ? ? ? ? ?</text>
      </g>
    </svg>
  );
};

/**
 * Two simple options. Whole words (`wordT`): words never seen in training become UNKNOWN, including a new word.
 * Single letters (`charT`): nothing unknown, but many more tokens.
 */
export const TwoOptions: React.FC<{
  width: number;
  words: readonly string[];
  known: readonly boolean[];
  newWord: string;
  chars: readonly string[];
  labels: { words: string; letters: string; unknown: string; tokens: string };
  wordT?: number;
  charT?: number;
  lang?: string;
}> = ({ width, words, known, newWord, chars, labels, wordT = 0, charT = 0, lang = "en" }) => {
  const wt = clamp01(wordT), ct = clamp01(charT);
  const unk = labels.unknown;
  const texts = [...words.map((w, i) => (known[i] ? w : unk)), unk];
  const colour = (i: number) => (i < words.length ? (known[i] ? AQUA : CORAL) : CORAL);
  const charTexts = chars.map((c) => (c === " " ? "·" : c));
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <g opacity={clamp01(wt * 4)}>
        <text x={50} y={50} {...mono} fill={AQUA}>{labels.words}</text>
        <Chips texts={texts} x0={50} y0={74} maxW={width - 100} reveal={wt} colour={colour} />
        <text x={width - 50} y={300} textAnchor="end" {...plain} fill={CORAL} opacity={clamp01(wt * 3 - 2)}>{unk} = "{words.filter((_, i) => !known[i]).join("\", \"")}", "{newWord}"</text>
      </g>
      <g opacity={clamp01(ct * 4)}>
        <text x={50} y={370} {...mono} fill={PEACH}>{labels.letters}</text>
        <text x={width - 50} y={370} textAnchor="end" {...mono} fontSize={fs + 4} fill={PEACH}>{formatNumber(Math.round(ct * chars.length), "int", lang)} {labels.tokens}</text>
        <Chips texts={charTexts} x0={50} y0={392} maxW={width - 100} size={fs - 2} reveal={ct} colour={() => PEACH} rowH={58} />
      </g>
    </svg>
  );
};

/** The review as subword tokens (`reveal`), then a new word split into familiar parts (`newT`). */
export const SubwordView: React.FC<{
  width: number;
  tokens: readonly string[];
  ends: readonly boolean[];
  newWord: string;
  newTokens: readonly string[];
  labels: { title: string; split: string; newTitle: string };
  reveal?: number;
  newT?: number;
}> = ({ width, tokens, ends, newWord, newTokens, labels, reveal = 1, newT = 0 }) => {
  // colour by word: pieces of one word share a colour
  const wordOf: number[] = [];
  let w = 0;
  tokens.forEach((_, i) => { wordOf.push(w); if (ends[i]) w++; });
  const multi = new Set<number>();
  wordOf.forEach((wi, i) => { if (wordOf.filter((x) => x === wi).length > 1) multi.add(i); });
  const colour = (i: number) => (multi.has(i) ? LIME : AQUA);
  const nt = clamp01(newT);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={50} y={60} {...mono} fill={colours.text.primary}>{labels.title}</text>
      <Chips texts={tokens} ends={ends} x0={50} y0={90} maxW={width - 100} size={fs + 6} reveal={reveal} colour={colour} />
      <g opacity={clamp01(reveal * 2 - 1)}>
        <rect x={50} y={330} width={24} height={24} rx={5} fill={withAlpha(LIME, 0.4)} stroke={LIME} strokeWidth={2} />
        <text x={88} y={350} {...plain} fill={LIME}>{labels.split}</text>
      </g>
      <g opacity={nt}>
        <text x={50} y={450} {...mono} fill={colours.text.primary}>{labels.newTitle} "{newWord}"</text>
        <Chips texts={newTokens} ends={newTokens.map((_, i) => i === newTokens.length - 1)} x0={50} y0={480} maxW={width - 100} size={fs + 14} reveal={nt} colour={() => LIME} />
      </g>
    </svg>
  );
};

/**
 * Byte-pair encoding: the first merges (most frequent neighbouring pairs), one by one (`reveal`),
 * then the totals (`totalT`).
 */
export const MergeSteps: React.FC<{
  width: number;
  merges: readonly { a: string; b: string; count: number; merged: string }[];
  nMerges: number;
  vocabSize: number;
  cottageStep: number;
  labels: { title: string; times: string; step: string; total: string; vocab: string; cottage: string };
  reveal?: number;
  totalT?: number;
  lang?: string;
}> = ({ width, merges, nMerges, vocabSize, cottageStep, labels, reveal = 1, totalT = 0, lang = "en" }) => {
  const n = merges.length;
  const tt = clamp01(totalT);
  const rowH = 52;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={60} y={50} {...mono} fill={colours.text.primary}>{labels.title}</text>
      {merges.map((m, i) => {
        const o = clamp01(reveal * n - i);
        const y = 110 + i * rowH;
        return (
          <g key={i} opacity={o}>
            <text x={60} y={y} {...plain} fill={colours.text.muted}>{labels.step} {i + 1}</text>
            <text x={250} y={y} {...mono} fontSize={fs + 4} fill={PEACH}>{m.a}</text>
            <text x={320} y={y} {...plain} fill={colours.text.muted}>+</text>
            <text x={360} y={y} {...mono} fontSize={fs + 4} fill={PEACH}>{m.b}</text>
            <text x={430} y={y} {...plain} fill={colours.text.muted}>→</text>
            <text x={480} y={y} {...mono} fontSize={fs + 4} fill={LIME}>{m.merged}</text>
            <text x={width - 60} y={y} textAnchor="end" {...plain} fill={colours.text.muted}>{formatNumber(m.count, "int", lang)} {labels.times}</text>
          </g>
        );
      })}
      <g opacity={tt}>
        <text x={60} y={110 + n * rowH} {...plain} fill={colours.text.muted}>…</text>
        <text x={60} y={110 + (n + 1) * rowH} {...plain} fill={colours.text.muted}>{labels.step} {cottageStep}</text>
        <text x={250} y={110 + (n + 1) * rowH} {...mono} fontSize={fs + 4} fill={LIME}>{labels.cottage}</text>
        <rect x={60} y={110 + (n + 1.6) * rowH} width={width - 120} height={64} rx={12} fill={colours.bg.base} stroke={AQUA} strokeWidth={2.5} />
        <text x={width / 2} y={110 + (n + 1.6) * rowH + 42} textAnchor="middle" {...mono} fill={AQUA}>
          {formatNumber(nMerges, "int", lang)} {labels.total} → {formatNumber(vocabSize, "int", lang)} {labels.vocab}
        </text>
      </g>
    </svg>
  );
};

/** The review's tokens with their IDs from the vocabulary (`idT`), then the list of numbers the model reads (`listT`). */
export const TokenIds: React.FC<{
  width: number;
  tokens: readonly string[];
  ends: readonly boolean[];
  ids: readonly number[];
  labels: { title: string; reads: string };
  idT?: number;
  listT?: number;
  lang?: string;
}> = ({ width, tokens, ends, ids, labels, idT = 0, listT = 0, lang = "en" }) => {
  const lt = clamp01(listT);
  const list = ids.map((v) => formatNumber(v, "int", lang));
  const half = Math.ceil(list.length / 2);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={50} y={60} {...mono} fill={colours.text.primary}>{labels.title}</text>
      <Chips texts={tokens} ends={ends} x0={50} y0={90} maxW={width - 100} size={fs + 4} ids={ids} idT={idT} />
      <g opacity={lt}>
        <text x={50} y={470} {...mono} fill={AQUA}>{labels.reads}</text>
        <text x={50} y={530} {...mono} fontSize={fs + 4} fill={colours.text.warm}>[{list.slice(0, half).join(", ")},</text>
        <text x={66} y={580} {...mono} fontSize={fs + 4} fill={colours.text.warm}>{list.slice(half).join(", ")}]</text>
      </g>
    </svg>
  );
};

/** The same review in English and German, and a price, with their token counts. `enT`, `deT`, `priceT` reveal each. */
export const TokenCost: React.FC<{
  width: number;
  en: readonly string[];
  enEnds: readonly boolean[];
  de: readonly string[];
  deEnds: readonly boolean[];
  price: readonly string[];
  labels: { en: string; de: string; price: string; tokens: string };
  enT?: number;
  deT?: number;
  priceT?: number;
  lang?: string;
}> = ({ width, en, enEnds, de, deEnds, price, labels, enT = 0, deT = 0, priceT = 0, lang = "en" }) => {
  const head = (y: number, label: string, count: number, col: string, t: number) => (
    <g opacity={clamp01(t * 4)}>
      <text x={40} y={y} {...mono} fill={col}>{label}</text>
      <text x={width - 40} y={y} textAnchor="end" {...mono} fontSize={fs + 4} fill={col}>{formatNumber(Math.round(count * clamp01(t)), "int", lang)} {labels.tokens}</text>
    </g>
  );
  const size = fs - 4;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {head(44, labels.en, en.length, AQUA, enT)}
      <Chips texts={en} ends={enEnds} x0={40} y0={62} maxW={width - 80} size={size} reveal={enT} colour={() => AQUA} rowH={48} />
      {head(220, labels.de, de.length, CORAL, deT)}
      <Chips texts={de} ends={deEnds} x0={40} y0={238} maxW={width - 80} size={size} reveal={deT} colour={() => CORAL} rowH={48} />
      {head(540, labels.price, price.length, PEACH, priceT)}
      <Chips texts={price} x0={40} y0={558} maxW={width - 80} size={size + 4} reveal={priceT} colour={() => PEACH} />
    </svg>
  );
};

/**
 * Tokens, not letters: a word arrives as a few pieces (`reveal`), hiding its letters (`countT`).
 * Then the same IDs read with another tokeniser's vocabulary (`wrongT`).
 */
export const LetterTrap: React.FC<{
  width: number;
  word: string;
  pieces: readonly string[];
  nR: number;
  ids: readonly number[];
  misread: readonly string[];
  labels: { sees: string; count: string; answer: string; ours: string; wrong: string };
  reveal?: number;
  countT?: number;
  wrongT?: number;
  lang?: string;
}> = ({ width, word, pieces, nR, ids, misread, labels, reveal = 1, countT = 0, wrongT = 0, lang = "en" }) => {
  const rv = clamp01(reveal), ct = clamp01(countT), wt = clamp01(wrongT);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <g opacity={1 - wt}>
        <text x={width / 2} y={110} textAnchor="middle" fontFamily={fonts.sans} fontWeight={800} fontSize={fs + 30} fill={colours.text.warm} opacity={rv}>"{word}"</text>
        <text x={60} y={210} {...mono} fill={colours.text.primary} opacity={rv}>{labels.sees}</text>
        <Chips texts={pieces} ends={pieces.map((_, i) => i === pieces.length - 1)} x0={60} y0={240} maxW={width - 120} size={fs + 18} reveal={rv} colour={() => LIME} />
        <g opacity={ct}>
          <text x={width / 2} y={460} textAnchor="middle" fontFamily={fonts.sans} fontWeight={800} fontSize={fs + 10} fill={PEACH}>{labels.count}</text>
          <text x={width / 2} y={530} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.answer} {nR}</text>
        </g>
      </g>
      <g opacity={wt}>
        <text x={50} y={70} {...mono} fill={AQUA}>{labels.ours}</text>
        <text x={50} y={120} {...mono} fontSize={fs} fill={colours.text.warm}>{ids.map((v) => formatNumber(v, "int", lang)).join(" ")}</text>
        <text x={50} y={220} {...mono} fill={CORAL}>{labels.wrong}</text>
        <Chips texts={misread} x0={50} y0={250} maxW={width - 100} size={fs} reveal={wt} colour={() => CORAL} />
      </g>
    </svg>
  );
};
