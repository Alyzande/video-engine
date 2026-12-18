import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01, lerp } from "./scale";

const fs = type.minimum;
const AQUA = series[0].colour;
const CORAL = series[1].colour;
const DUSK = series[2].colour;
const PEACH = series[3].colour;
const LIME = series[4].colour;
const INK = colours.text.primary;
const MUTED = colours.text.muted;
const mono = { fontFamily: fonts.mono, fontWeight: 700, fontSize: fs } as const;
const plain = { fontFamily: fonts.mono, fontSize: fs } as const;
const pct = (v: number, lang: string) => formatNumber(v, "percent0", lang);

/** The repair message as word chips; `qT` marks "it" with a question. */
export const MessageCard: React.FC<{
  width: number;
  words: readonly string[];
  it: number;
  labels: { from: string; question: string };
  reveal?: number;
  qT?: number;
}> = ({ width, words, it, labels, reveal = 1, qT = 0 }) => {
  const cf = fs + 10, charW = cf * 0.56, padX = 20, gap = 14, h = 62;
  const x0 = 60, maxX = width - 60;
  let x = x0, y = 210;
  const chips = words.map((w, i) => {
    const wd = w.length * charW + padX * 2;
    if (x + wd > maxX) { x = x0; y += h + 64; }
    const c = { w, x, y, wd, i };
    x += wd + gap;
    return c;
  });
  const shown = clamp01(reveal) * words.length;
  const q = clamp01(qT);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={x0} y={140} {...mono} fill={MUTED}>{labels.from}</text>
      {chips.map((c) => {
        const o = clamp01(shown - c.i);
        const isIt = c.i === it && q > 0;
        return (
          <g key={c.i} opacity={o}>
            <rect x={c.x} y={c.y} width={c.wd} height={h} rx={12} fill={isIt ? withAlpha(PEACH, 0.2 * q) : withAlpha(DUSK, 0.12)} stroke={isIt ? PEACH : withAlpha(DUSK, 0.5)} strokeWidth={isIt ? 4 : 2} />
            <text x={c.x + c.wd / 2} y={c.y + h / 2 + 12} textAnchor="middle" fontFamily={fonts.sans} fontWeight={700} fontSize={cf} fill={isIt ? PEACH : INK}>{c.w}</text>
            {c.i === it && <text x={c.x + c.wd / 2} y={c.y - 22} textAnchor="middle" fontFamily={fonts.sans} fontWeight={800} fontSize={fs + 30} fill={PEACH} opacity={q}>?</text>}
          </g>
        );
      })}
      <text x={width / 2} y={560} textAnchor="middle" {...mono} fontSize={fs + 4} fill={PEACH} opacity={q}>{labels.question}</text>
    </svg>
  );
};

type MapPt = { word: string; x: number; y: number };
const CLUSTER_COL: Record<string, string> = { heating: PEACH, water: AQUA, openings: DUSK, rooms: LIME };

/**
 * Words on a 2-D embedding map, coloured by cluster. `vecT` shows one word's list of numbers; `itT` marks "it"
 * with dashed guesses; `moveT` slides "it" to its blended position after attention.
 */
export const EmbedMap: React.FC<{
  width: number;
  map: readonly MapPt[];
  clusters: readonly { key: string; words: readonly string[] }[];
  itBefore: readonly number[];
  itAfter: readonly number[];
  embedBoiler: readonly number[];
  labels: { heating: string; water: string; openings: string; rooms: string; vector: string; after: string; note: string };
  reveal?: number;
  vecT?: number;
  itT?: number;
  moveT?: number;
  lang?: string;
}> = ({ width, map, clusters, itBefore, itAfter, embedBoiler, labels, reveal = 1, vecT = 0, itT = 0, moveT = 0, lang = "en" }) => {
  const px0 = 70, px1 = width - 70, py0 = 70, py1 = 560;
  const sx = (v: number) => px0 + v * (px1 - px0);
  const sy = (v: number) => py1 - v * (py1 - py0);
  const colOf = (w: string) => {
    const c = clusters.find((k) => k.words.includes(w));
    return c ? CLUSTER_COL[c.key] ?? MUTED : MUTED;
  };
  const r = clamp01(reveal), it = clamp01(itT), mv = clamp01(moveT);
  const pos = { x: lerp(itBefore[0], itAfter[0], mv), y: lerp(itBefore[1], itAfter[1], mv) };
  const guesses = ["boiler", "window", "door"].map((w) => map.find((m) => m.word === w)!).filter(Boolean);
  const centre = (key: string) => {
    const ws = clusters.find((k) => k.key === key)!.words.map((w) => map.find((m) => m.word === w)!);
    return { x: ws.reduce((a, b) => a + b.x, 0) / ws.length, y: ws.reduce((a, b) => a + b.y, 0) / ws.length };
  };
  const clusterLabel: Record<string, [number, number]> = { heating: [0, 0.19], water: [0, 0.19], openings: [0, -0.2], rooms: [0, -0.2] };
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <g opacity={r}>
        {clusters.map((c) => {
          const ce = centre(c.key);
          const [dx, dy] = clusterLabel[c.key] ?? [0, 0.12];
          return (
            <g key={c.key}>
              <ellipse cx={sx(ce.x)} cy={sy(ce.y)} rx={(px1 - px0) * 0.14} ry={(py1 - py0) * 0.13} fill={withAlpha(CLUSTER_COL[c.key], 0.08)} stroke={withAlpha(CLUSTER_COL[c.key], 0.35)} strokeWidth={2} />
              <text x={sx(ce.x + dx)} y={sy(ce.y + dy)} textAnchor="middle" {...plain} fill={CLUSTER_COL[c.key]}>{labels[c.key as keyof typeof labels]}</text>
            </g>
          );
        })}
        {map.filter((m) => m.word !== "it").map((m) => (
          <g key={m.word}>
            <circle cx={sx(m.x)} cy={sy(m.y)} r={8} fill={colOf(m.word)} />
            <text x={sx(m.x) + 14} y={sy(m.y) + 9} fontFamily={fonts.sans} fontWeight={600} fontSize={fs} fill={colOf(m.word) === MUTED ? MUTED : INK}>{m.word}</text>
          </g>
        ))}
      </g>
      {/* "it" and its guesses */}
      {it > 0 && (
        <g opacity={it * (1 - mv)}>
          {guesses.map((g) => (
            <line key={g.word} x1={sx(itBefore[0])} y1={sy(itBefore[1])} x2={sx(g.x)} y2={sy(g.y)} stroke={withAlpha(PEACH, 0.7)} strokeWidth={3} strokeDasharray="10 8" />
          ))}
        </g>
      )}
      {(it > 0 || mv > 0) && (
        <g opacity={Math.max(it, mv)}>
          {mv > 0 && <line x1={sx(itBefore[0])} y1={sy(itBefore[1])} x2={sx(pos.x)} y2={sy(pos.y)} stroke={PEACH} strokeWidth={3} strokeDasharray="4 6" />}
          <circle cx={sx(pos.x)} cy={sy(pos.y)} r={15} fill={PEACH} stroke={colours.bg.base} strokeWidth={3} />
          <text x={sx(pos.x) - 22} y={sy(pos.y) + 10} textAnchor="end" {...mono} fontSize={fs + 4} fill={PEACH}>it</text>
        </g>
      )}
      <text x={px0} y={622} {...mono} fill={PEACH} opacity={mv}>{labels.after}</text>
      {/* one word as numbers */}
      <g opacity={clamp01(vecT)}>
        <text x={px0} y={622} {...mono} fill={PEACH}>
          {`${labels.vector} [${embedBoiler.slice(0, 5).map((v) => formatNumber(v, "fixed2", lang)).join(", ")}, …]`}
        </text>
        <text x={px0} y={660} {...plain} fill={MUTED}>{labels.note}</text>
      </g>
    </svg>
  );
};

/** How much attention one word ("it") gives to every word in the message. */
export const AttnBars: React.FC<{
  width: number;
  words: readonly string[];
  weights: readonly number[];
  it: number;
  labels: { title: string };
  reveal?: number;
  lang?: string;
}> = ({ width, words, weights, it, labels, reveal = 1, lang = "en" }) => {
  const x0 = 250, x1 = width - 140, y0 = 120, rh = 48;
  const r = clamp01(reveal);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={86} textAnchor="middle" {...mono} fill={PEACH}>{labels.title}</text>
      {words.map((w, i) => {
        const y = y0 + i * rh;
        const v = weights[i] * r;
        const big = weights[i] > 0.1;
        return (
          <g key={i}>
            <text x={x0 - 20} y={y + 26} textAnchor="end" fontFamily={fonts.sans} fontWeight={big ? 800 : 500} fontSize={fs + 4} fill={i === it ? PEACH : big ? INK : MUTED}>{w}</text>
            <rect x={x0} y={y + 6} width={Math.max(2, v * (x1 - x0))} height={rh - 14} rx={6} fill={big ? AQUA : withAlpha(AQUA, 0.35)} />
            <text x={x0 + v * (x1 - x0) + 12} y={y + 30} {...mono} fill={big ? AQUA : MUTED} opacity={r}>{pct(weights[i], lang)}</text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * The query for "it", a few keys, their scores (query · key ÷ √d) and the softmax weights, then the blend.
 * `keyT`, `scoreT`, `weightT`, `blendT` reveal the columns in turn.
 */
export const QKVTable: React.FC<{
  width: number;
  words: readonly string[];
  query: readonly number[];
  keys: readonly (readonly number[])[];
  scores: readonly number[];
  weights: readonly number[];
  rows: readonly number[];
  labels: { query: string; key: string; score: string; weight: string; others: string; blend: string; formula: string };
  queryT?: number;
  keyT?: number;
  scoreT?: number;
  weightT?: number;
  blendT?: number;
  lang?: string;
}> = ({ width, words, query, keys, scores, weights, rows, labels, queryT = 0, keyT = 0, scoreT = 0, weightT = 0, blendT = 0, lang = "en" }) => {
  const vec = (v: readonly number[]) => `[${v.map((x) => formatNumber(x, "fixed1", lang)).join(", ")}]`;
  const cx = [60, 230, 560, 760];
  const y0 = 250, rh = 62;
  const others = 1 - rows.reduce((a, i) => a + weights[i], 0);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <g opacity={clamp01(queryT)}>
        <text x={cx[0]} y={110} {...mono} fill={PEACH}>{labels.query}</text>
        <text x={cx[0]} y={152} {...mono} fontSize={fs + 6} fill={PEACH}>{vec(query)}</text>
      </g>
      <text x={cx[1]} y={y0 - 30} {...plain} fill={MUTED} opacity={clamp01(keyT)}>{labels.key}</text>
      <text x={cx[2]} y={y0 - 30} {...plain} fill={MUTED} opacity={clamp01(scoreT)}>{labels.score}</text>
      <text x={cx[3]} y={y0 - 30} {...plain} fill={MUTED} opacity={clamp01(weightT)}>{labels.weight}</text>
      {rows.map((i, k) => {
        const y = y0 + k * rh;
        return (
          <g key={i}>
            <text x={cx[0]} y={y + 22} fontFamily={fonts.sans} fontWeight={700} fontSize={fs + 4} fill={INK} opacity={clamp01(keyT)}>{words[i]}</text>
            <text x={cx[1]} y={y + 22} {...mono} fill={DUSK} opacity={clamp01(keyT)}>{vec(keys[i])}</text>
            <text x={cx[2]} y={y + 22} {...mono} fill={LIME} opacity={clamp01(scoreT)}>{formatNumber(scores[i], "fixed2", lang)}</text>
            <text x={cx[3]} y={y + 22} {...mono} fontSize={fs + 4} fill={AQUA} opacity={clamp01(weightT)}>{pct(weights[i], lang)}</text>
          </g>
        );
      })}
      <g opacity={clamp01(weightT)}>
        <text x={cx[0]} y={y0 + rows.length * rh + 22} {...plain} fill={MUTED}>{labels.others}</text>
        <text x={cx[3]} y={y0 + rows.length * rh + 22} {...mono} fill={MUTED}>{pct(others, lang)}</text>
      </g>
      <text x={cx[0]} y={y0 + rows.length * rh + 82} {...plain} fill={MUTED} opacity={clamp01(scoreT)}>{labels.formula}</text>
      <text x={cx[0]} y={y0 + rows.length * rh + 132} {...mono} fill={PEACH} opacity={clamp01(blendT)}>{labels.blend}</text>
    </svg>
  );
};

/**
 * A transformer as a stack of blocks (attention, then a small network), with heads side by side and the output.
 * `stackT` builds the stack, `headsT` shows the heads, `outT` the output.
 */
export const TransformerView: React.FC<{
  width: number;
  heads: readonly { key: string; from: string; to: string; weight: number }[];
  trades: readonly { key: string; share: number }[];
  labels: { input: string; attention: string; network: string; head: string; urgent: string; refers: string; where: string; wrong: string;
    heating: string; plumber: string; electrician: string; carpenter: string };
  stackT?: number;
  headsT?: number;
  outT?: number;
  lang?: string;
}> = ({ width, heads, trades, labels, stackT = 0, headsT = 0, outT = 0, lang = "en" }) => {
  const lx = 50, lw = 400;
  const blocks = [470, 345, 220];
  const st = clamp01(stackT) * (blocks.length + 1);
  const L = labels as unknown as Record<string, string>;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {/* input */}
      <g opacity={clamp01(st)}>
        <rect x={lx} y={600} width={lw} height={60} rx={10} fill={withAlpha(DUSK, 0.15)} stroke={withAlpha(DUSK, 0.6)} strokeWidth={2} />
        <text x={lx + lw / 2} y={639} textAnchor="middle" {...mono} fill={DUSK}>{labels.input}</text>
      </g>
      {blocks.map((y, i) => {
        const o = clamp01(st - 1 - i);
        return (
          <g key={i} opacity={o}>
            <line x1={lx + lw / 2} x2={lx + lw / 2} y1={y + 100} y2={y + 125} stroke={MUTED} strokeWidth={3} />
            <rect x={lx} y={y} width={lw} height={100} rx={12} fill="none" stroke={withAlpha(AQUA, 0.6)} strokeWidth={2} />
            <rect x={lx + 14} y={y + 16} width={lw / 2 - 21} height={68} rx={8} fill={withAlpha(PEACH, 0.18)} stroke={PEACH} strokeWidth={2} />
            <text x={lx + 14 + (lw / 2 - 21) / 2} y={y + 59} textAnchor="middle" {...mono} fill={PEACH}>{labels.attention}</text>
            <rect x={lx + lw / 2 + 7} y={y + 16} width={lw / 2 - 21} height={68} rx={8} fill={withAlpha(AQUA, 0.14)} stroke={AQUA} strokeWidth={2} />
            <text x={lx + lw / 2 + 7 + (lw / 2 - 21) / 2} y={y + 59} textAnchor="middle" {...mono} fill={AQUA}>{labels.network}</text>
          </g>
        );
      })}
      {/* output */}
      <g opacity={clamp01(outT)}>
        <line x1={lx + lw / 2} x2={lx + lw / 2} y1={196} y2={220} stroke={MUTED} strokeWidth={3} />
        {trades.slice(0, 2).map((t, i) => (
          <g key={t.key}>
            <rect x={lx} y={86 + i * 50} width={t.share * (lw - 90)} height={34} rx={6} fill={i === 0 ? withAlpha(LIME, 0.45) : withAlpha(LIME, 0.2)} />
            <text x={lx + 12} y={86 + i * 50 + 26} {...mono} fill={INK}>{L[t.key]}</text>
            <text x={lx + lw} y={86 + i * 50 + 26} textAnchor="end" {...mono} fill={LIME}>{pct(t.share, lang)}</text>
          </g>
        ))}
        <rect x={lx + lw - 150} y={30} width={150} height={40} rx={20} fill={CORAL} />
        <text x={lx + lw - 75} y={58} textAnchor="middle" {...mono} fill={colours.bg.base}>{labels.urgent}</text>
      </g>
      {/* heads */}
      {heads.map((h, i) => {
        const o = clamp01(clamp01(headsT) * heads.length - i);
        const x = 500, y = 120 + i * 175, w = width - x - 40;
        return (
          <g key={h.key} opacity={o}>
            <rect x={x} y={y} width={w} height={150} rx={12} fill={withAlpha(PEACH, 0.06)} stroke={withAlpha(PEACH, 0.5)} strokeWidth={2} />
            <text x={x + 20} y={y + 38} {...plain} fill={MUTED}>{`${labels.head} ${i + 1} · ${L[h.key]}`}</text>
            <text x={x + 20} y={y + 92} fontFamily={fonts.sans} fontWeight={800} fontSize={fs + 8} fill={INK}>{`${h.from} → ${h.to}`}</text>
            <text x={x + w - 20} y={y + 130} textAnchor="end" {...mono} fill={PEACH}>{pct(h.weight, lang)}</text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Every word linked to every word: an n × n grid that fills in as `n` grows, with the counts; `preT` adds the
 * pretrained note.
 */
export const LinkGrid: React.FC<{
  width: number;
  lengths: readonly { n: number; links: number }[];
  labels: { words: string; links: string; pre: string };
  n?: number;
  rowsT?: number;
  preT?: number;
  lang?: string;
}> = ({ width, lengths, labels, n = 10, rowsT = 0, preT = 0, lang = "en" }) => {
  const gx = 60, gy = 100, side = 380;
  const k = Math.max(1, Math.round(n));
  const c = side / k;
  const cells: React.ReactNode[] = [];
  if (k <= 40) {
    for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) {
      cells.push(<rect key={`${i}-${j}`} x={gx + j * c + 1} y={gy + i * c + 1} width={Math.max(0.5, c - 2)} height={Math.max(0.5, c - 2)} fill={withAlpha(AQUA, i === j ? 0.9 : 0.4)} />);
    }
  } else {
    cells.push(<rect key="fill" x={gx} y={gy} width={side} height={side} fill={withAlpha(AQUA, 0.45)} />);
  }
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {cells}
      <rect x={gx} y={gy} width={side} height={side} fill="none" stroke={withAlpha(AQUA, 0.6)} strokeWidth={2} />
      <text x={gx + side / 2} y={gy + side + 40} textAnchor="middle" {...mono} fill={AQUA}>
        {`${formatNumber(k, "int", lang)} × ${formatNumber(k, "int", lang)}`}
      </text>
      {lengths.map((l, i) => (
        <g key={l.n} opacity={clamp01(rowsT * lengths.length - i)}>
          <text x={500} y={150 + i * 120} {...plain} fill={MUTED}>{`${formatNumber(l.n, "int", lang)} ${labels.words}`}</text>
          <text x={500} y={192 + i * 120} {...mono} fontSize={fs + 8} fill={i === lengths.length - 1 ? CORAL : AQUA}>{`${formatNumber(l.links, "int", lang)} ${labels.links}`}</text>
        </g>
      ))}
      <g opacity={clamp01(preT)}>
        <rect x={60} y={566} width={width - 120} height={110} rx={14} fill={withAlpha(PEACH, 0.08)} stroke={withAlpha(PEACH, 0.6)} strokeWidth={2} />
        {labels.pre.split("\n").map((l, i) => (
          <text key={i} x={width / 2} y={612 + i * 38} textAnchor="middle" fontFamily={fonts.sans} fontWeight={700} fontSize={fs + 4} fill={PEACH}>{l}</text>
        ))}
      </g>
    </svg>
  );
};
