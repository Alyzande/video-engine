import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01 } from "./scale";

const fs = type.minimum;
const BILL = series[3].colour; // peach
const FAULT = series[0].colour; // aqua
const WRONG = series[1].colour; // coral
const SIGNAL = colours.accent.signal;
const colourOf = (l: string) => (l === "billing" ? BILL : FAULT);

/** Split a message into at most two lines of about `max` characters. */
function wrap(text: string, max: number): string[] {
  if (text.length <= max) return [text];
  const words = text.split(" ");
  let a = "";
  let i = 0;
  while (i < words.length && (a + " " + words[i]).trim().length <= Math.ceil(text.length / 2) + 4) a = (a + " " + words[i++]).trim();
  return [a, words.slice(i).join(" ")];
}

/**
 * Help-desk messages as cards. `tagT` shows the team that handled each one; `predT` swaps the
 * pill to the model's call, with a tick or a cross for whether it matched.
 */
export const MessageFeed: React.FC<{
  width: number;
  height: number;
  messages: readonly { text: string; label: string; pred: string }[];
  labels: { billing: string; fault: string };
  reveal?: number;
  tagT?: number;
  predT?: number;
}> = ({ width, messages, labels, reveal = 1, tagT = 0, predT = 0 }) => {
  let y = 106;
  const rows = messages.map((m, i) => {
    const lines = wrap(m.text, 40);
    const h = 26 + lines.length * 34;
    const r = { m, lines, y, h, i };
    y += h + 10;
    return r;
  });
  return (
    <svg width={width} height={760} style={{ position: "absolute", inset: 0 }}>
      {rows.map(({ m, lines, y, h, i }) => {
        const t = clamp01(reveal * messages.length * 1.3 - i);
        // Once predictions show, the pill is the model's call; ✓/✗ says whether it matched the team.
        const shown = predT > 0.5 ? m.pred : m.label;
        const tag = shown === "billing" ? labels.billing : labels.fault;
        const ok = m.pred === m.label;
        return (
          <g key={i} opacity={t} transform={`translate(${(1 - t) * 30}, 0)`}>
            <rect x={40} y={y} width={width - 80} height={h} rx={14} fill={withAlpha(colours.text.primary, 0.05)} stroke={withAlpha(colours.text.primary, 0.15)} strokeWidth={1.5} />
            {lines.map((l, k) => (
              <text key={k} x={62} y={y + 40 + k * 34} fontFamily={fonts.sans} fontSize={fs + 2} fill={colours.text.primary}>{l}</text>
            ))}
            <g opacity={clamp01(tagT)}>
              <rect x={width - 230} y={y + h / 2 - 20} width={150} height={40} rx={20} fill={withAlpha(colourOf(shown), 0.18)} stroke={colourOf(shown)} strokeWidth={2} />
              <text x={width - 155} y={y + h / 2 + 9} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={fs - 2} fill={colourOf(shown)}>{tag}</text>
            </g>
            {predT > 0 && (
              <text x={width - 58} y={y + h / 2 + 11} textAnchor="middle" fontFamily={fonts.sans} fontWeight={800} fontSize={34} fill={ok ? SIGNAL : WRONG} opacity={clamp01(predT)}>{ok ? "✓" : "✗"}</text>
            )}
          </g>
        );
      })}
    </svg>
  );
};

/** For each word: the share of billing and of fault messages containing it. `highlight` + `highlightT` ring one word. */
export const WordShares: React.FC<{
  width: number;
  height: number;
  bars: readonly { word: string; billing: number; fault: number }[];
  labels: { billing: string; fault: string };
  reveal?: number;
  highlight?: number;
  highlightT?: number;
  lang?: string;
}> = ({ width, bars, labels, reveal = 1, highlight = -1, highlightT = 0, lang = "en" }) => {
  const top = 150, rowH = 64, x0 = 230, maxW = width - x0 - 130;
  const full = 0.3;
  return (
    <svg width={width} height={760} style={{ position: "absolute", inset: 0 }}>
      <g fontFamily={fonts.mono} fontSize={fs}>
        <g transform={`translate(${x0}, 110)`}>
          <rect x={0} y={-20} width={26} height={22} fill={BILL} />
          <text x={36} y={0} fill={colours.text.primary}>{labels.billing}</text>
          <rect x={340} y={-20} width={26} height={22} fill={FAULT} />
          <text x={376} y={0} fill={colours.text.primary}>{labels.fault}</text>
        </g>
        {bars.map((b, i) => {
          const t = clamp01(reveal * bars.length - i);
          const y = top + i * rowH;
          const hi = i === highlight ? clamp01(highlightT) : 0;
          return (
            <g key={b.word} opacity={0.25 + 0.75 * t}>
              {hi > 0 && <rect x={30} y={y - 4} width={width - 60} height={rowH - 4} rx={12} fill="none" stroke={SIGNAL} strokeWidth={3} opacity={hi} />}
              <text x={x0 - 20} y={y + 34} textAnchor="end" fontFamily={fonts.sans} fontWeight={700} fontSize={fs + 4} fill={colours.text.warm}>{`"${b.word}"`}</text>
              {[["billing", BILL, 6], ["fault", FAULT, 32]].map(([k, c, dy]) => {
                const v = (b as any)[k as string] as number;
                const w = (Math.min(v, full) / full) * maxW * t;
                return (
                  <g key={k as string}>
                    <rect x={x0} y={y + (dy as number)} width={w} height={22} rx={4} fill={c as string} opacity={0.85} />
                    <text x={x0 + w + 10} y={y + (dy as number) + 19} fill={c as string} fontSize={fs - 2} opacity={t}>{formatNumber(v, "percent0", lang)}</text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/**
 * Words of one message tipping the balance between billing (left) and fault (right). The pointer
 * starts at the prior log-odds; `stepT` (0..words) adds each word's pull in turn. Each chip's arrow
 * shows its pull. `pairT` links two words (the "naive" double count); `probT` shows the final chance.
 */
export const WordTug: React.FC<{
  width: number;
  height: number;
  words: readonly { word: string; llr: number }[];
  prior: number;
  labels: { billing: string; fault: string; start: string; chance: string; pair?: string };
  pair?: readonly number[];
  reveal?: number;
  priorT?: number;
  stepT?: number;
  pairT?: number;
  probT?: number;
  lang?: string;
}> = ({ width, words, prior, labels, pair = [], reveal = 1, priorT = 0, stepT = 0, pairT = 0, probT = 0, lang = "en" }) => {
  const n = words.length;
  const st = Math.max(0, Math.min(n, stepT));
  let cum = prior;
  for (let i = 0; i < n; i++) cum += words[i].llr * clamp01(st - i);
  const scale = 110;
  const cx = width / 2;
  const trackY = 560;
  const px = cx + Math.max(-3.8, Math.min(3.8, cum)) * scale;
  const perRow = 4;
  const chipW = (width - 80 - 3 * 16) / perRow;
  const chip = (i: number) => ({ x: 40 + (i % perRow) * (chipW + 16), y: 150 + Math.floor(i / perRow) * 140 });
  const p = 1 / (1 + Math.exp(-cum));
  return (
    <svg width={width} height={760} style={{ position: "absolute", inset: 0 }}>
      <g fontFamily={fonts.mono} fontSize={fs}>
        {words.map((w, i) => {
          const { x, y } = chip(i);
          const on = clamp01(st - i);
          const c = w.llr > 0 ? FAULT : BILL;
          const len = Math.min(chipW / 2 - 16, Math.abs(w.llr) * 34);
          const mid = x + chipW / 2;
          return (
            <g key={i} opacity={clamp01(reveal * n - i) * (0.45 + 0.55 * on)}>
              <rect x={x} y={y} width={chipW} height={110} rx={14} fill={withAlpha(c, 0.06 + 0.12 * on)} stroke={withAlpha(c, 0.3 + 0.6 * on)} strokeWidth={2} />
              <text x={mid} y={y + 44} textAnchor="middle" fontFamily={fonts.sans} fontWeight={700} fontSize={fs + 4} fill={colours.text.warm}>{w.word}</text>
              <line x1={mid} x2={mid + Math.sign(w.llr) * len} y1={y + 80} y2={y + 80} stroke={c} strokeWidth={6} strokeLinecap="round" />
              <path d={`M ${mid + Math.sign(w.llr) * (len + 12)} ${y + 80} l ${-Math.sign(w.llr) * 14} -10 l 0 20 Z`} fill={c} />
            </g>
          );
        })}
        {pair.length === 2 && pairT > 0 && (() => {
          const a = chip(pair[0]), b = chip(pair[1]);
          const ax = a.x + chipW / 2, bx = b.x + chipW / 2;
          const yy = Math.max(a.y, b.y) + 122;
          return (
            <g opacity={clamp01(pairT)}>
              <path d={`M ${ax} ${a.y + 110} Q ${(ax + bx) / 2} ${yy + 40} ${bx} ${b.y + 110}`} fill="none" stroke={SIGNAL} strokeWidth={3.5} strokeDasharray="10 8" />
              {labels.pair && <text x={(ax + bx) / 2} y={yy + 56} textAnchor="middle" fill={SIGNAL} fontWeight={700}>{labels.pair}</text>}
            </g>
          );
        })()}
        <g opacity={clamp01(priorT * 2)}>
          <line x1={60} x2={width - 60} y1={trackY} y2={trackY} stroke={colours.text.muted} strokeWidth={3} />
          <line x1={cx} x2={cx} y1={trackY - 18} y2={trackY + 18} stroke={colours.text.muted} strokeWidth={2} />
          <text x={60} y={trackY + 52} fill={BILL} fontWeight={700}>{`◀ ${labels.billing}`}</text>
          <text x={width - 60} y={trackY + 52} textAnchor="end" fill={FAULT} fontWeight={700}>{`${labels.fault} ▶`}</text>
          <circle cx={px} cy={trackY} r={18} fill={cum > 0 ? FAULT : BILL} stroke={colours.bg.base} strokeWidth={3} />
          {st < 0.05 && <text x={px} y={trackY - 30} textAnchor="middle" fill={colours.text.muted}>{labels.start}</text>}
          <g opacity={clamp01(probT)}>
            <text x={px} y={trackY - 34} textAnchor="middle" fill={cum > 0 ? FAULT : BILL} fontWeight={700} fontSize={fs + 4}>{`${cum > 0 ? labels.fault : labels.billing} ${formatNumber(cum > 0 ? p : 1 - p, "percent0", lang)}`}</text>
          </g>
        </g>
      </g>
    </svg>
  );
};

/** Add-one smoothing for a word never seen in one class. `wipeT` shows the zero problem; `smoothT` adds one to every count. */
export const SmoothView: React.FC<{
  width: number;
  height: number;
  smooth: { word: string; countBilling: number; countFault: number; totalBilling: number; totalFault: number; vocab: number; smoothBilling: number; smoothFault: number };
  labels: { billing: string; fault: string; seen: string; outOf: string; chance: string; wipe: string; plusOne: string };
  reveal?: number;
  wipeT?: number;
  smoothT?: number;
  lang?: string;
}> = ({ width, smooth, labels, reveal = 1, wipeT = 0, smoothT = 0, lang = "en" }) => {
  const sT = clamp01(smoothT);
  const rows = [
    { c: BILL, name: labels.billing, count: smooth.countBilling, total: smooth.totalBilling, sm: smooth.smoothBilling },
    { c: FAULT, name: labels.fault, count: smooth.countFault, total: smooth.totalFault, sm: smooth.smoothFault },
  ];
  const pct = (v: number) => (v === 0 ? "0" : `${formatNumber(v * 100, v < 0.001 ? "fixed2" : "fixed1", lang)}%`);
  return (
    <svg width={width} height={760} style={{ position: "absolute", inset: 0 }} opacity={clamp01(reveal * 2)}>
      <g fontFamily={fonts.mono} fontSize={fs}>
        <text x={width / 2} y={170} textAnchor="middle" fontFamily={fonts.sans} fontWeight={800} fontSize={52} fill={colours.text.warm}>{`"${smooth.word}"`}</text>
        {rows.map((r, i) => {
          const y = 250 + i * 170;
          const raw = r.count / r.total;
          return (
            <g key={i}>
              <rect x={40} y={y} width={width - 80} height={140} rx={18} fill={withAlpha(r.c, 0.08)} stroke={r.c} strokeWidth={2.5} />
              <text x={70} y={y + 50} fill={r.c} fontWeight={700} fontSize={fs + 2}>{r.name}</text>
              <text x={70} y={y + 102} fill={colours.text.primary}>
                {`${labels.seen} ${formatNumber(r.count, "int", lang)}`}
                {sT > 0 && <tspan fill={SIGNAL} fontWeight={700} opacity={sT}>{` ${labels.plusOne}`}</tspan>}
                {` ${labels.outOf} ${formatNumber(r.total, "int", lang)}`}
              </text>
              <text x={width - 70} y={y + 50} textAnchor="end" fill={colours.text.muted}>{labels.chance}</text>
              <text x={width - 70} y={y + 106} textAnchor="end" fill={r.count === 0 && sT < 0.5 ? WRONG : colours.text.warm} fontWeight={800} fontSize={44}>{sT > 0.5 || r.count > 0 ? pct(sT > 0.5 ? r.sm : raw) : "0"}</text>
            </g>
          );
        })}
        <g opacity={clamp01(wipeT) * (1 - sT)}>
          <text x={width / 2} y={630} textAnchor="middle" fill={WRONG} fontWeight={700} fontSize={fs + 2}>{labels.wipe}</text>
        </g>
      </g>
    </svg>
  );
};
