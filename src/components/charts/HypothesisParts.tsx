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
const FRAME = "rgba(230,246,245,0.45)";
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * The two checkout pages side by side: visitors, buyers and buying rate (`reveal` counts up).
 * `poolT` slides both into one pool of all visitors, for "suppose the page makes no difference".
 */
export const CheckoutSplit: React.FC<{
  width: number;
  nEach: number;
  buyA: number;
  buyB: number;
  labels: { old: string; neu: string; visitors: string; buyers: string; pool: string; suppose: string };
  reveal?: number;
  poolT?: number;
  lang?: string;
}> = ({ width, nEach, buyA, buyB, labels, reveal = 1, poolT = 0, lang = "en" }) => {
  const rv = clamp01(reveal), pt = clamp01(poolT);
  const cw = 380, ch = 420, top = 60;
  const xs = [width / 2 - cw - 20, width / 2 + 20];
  const card = (i: number, title: string, buy: number, col: string) => {
    const x = lerp(xs[i], width / 2 - cw / 2, pt);
    const shown = Math.round(buy * rv);
    return (
      <g key={i} opacity={clamp01(rv * 3) * (1 - pt)}>
        <rect x={x} y={top} width={cw} height={ch} rx={20} fill={withAlpha(col, 0.07)} stroke={withAlpha(col, 0.75)} strokeWidth={3} />
        <text x={x + cw / 2} y={top + 64} textAnchor="middle" {...mono} fontSize={fs + 4} fill={col}>{title}</text>
        <text x={x + cw / 2} y={top + 140} textAnchor="middle" {...plain} fill={colours.text.muted}>{formatNumber(nEach, "int", lang)} {labels.visitors}</text>
        <text x={x + cw / 2} y={top + 200} textAnchor="middle" {...plain} fill={colours.text.muted}>{formatNumber(shown, "int", lang)} {labels.buyers}</text>
        <text x={x + cw / 2} y={top + 330} textAnchor="middle" fontFamily={fonts.sans} fontWeight={800} fontSize={110} fill={col} letterSpacing="-0.03em">
          {formatNumber(shown / nEach, "percent1", lang)}
        </text>
      </g>
    );
  };
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {card(0, labels.old, buyA, DUSK)}
      {card(1, labels.neu, buyB, AQUA)}
      <g opacity={pt}>
        <rect x={width / 2 - 300} y={top} width={600} height={ch} rx={20} fill={withAlpha(PEACH, 0.07)} stroke={withAlpha(PEACH, 0.75)} strokeWidth={3} />
        <text x={width / 2} y={top + 64} textAnchor="middle" {...mono} fontSize={fs + 4} fill={PEACH}>{labels.pool}</text>
        <text x={width / 2} y={top + 190} textAnchor="middle" fontFamily={fonts.sans} fontWeight={800} fontSize={72} fill={colours.text.warm}>
          {formatNumber(2 * nEach, "int", lang)}
        </text>
        <text x={width / 2} y={top + 236} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.visitors}</text>
        <text x={width / 2} y={top + 330} textAnchor="middle" fontFamily={fonts.sans} fontWeight={800} fontSize={72} fill={colours.text.warm}>
          {formatNumber(buyA + buyB, "int", lang)}
        </text>
        <text x={width / 2} y={top + 376} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.buyers}</text>
        <text x={width / 2} y={top + ch + 70} textAnchor="middle" fontFamily={fonts.sans} fontWeight={800} fontSize={fs + 8} fill={PEACH}>{labels.suppose}</text>
      </g>
    </svg>
  );
};

type Hist = { centres: readonly number[]; counts: readonly number[]; width: number; total: number };

/**
 * Gaps between two randomly dealt groups, from many shuffles. `grow` builds the histogram (and its counter);
 * `gapT` marks the real gap and its mirror; `tailT` shades the shuffles at least as extreme and shows the p-value;
 * `ruleT` adds the verdict against the significance threshold.
 */
export const ShuffleHist: React.FC<{
  width: number;
  hist: Hist;
  gap: number;
  p: number;
  alpha: number;
  title?: string;
  labels: { x: string; shuffles: string; ours: string; tail: string; p: string; sig: string; notSig: string };
  reveal?: number;
  grow?: number;
  gapT?: number;
  tailT?: number;
  ruleT?: number;
  lang?: string;
}> = ({ width, hist, gap, p, alpha, title, labels, reveal = 1, grow = 1, gapT = 0, tailT = 0, ruleT = 0, lang = "en" }) => {
  const px0 = 60, px1 = width - 60, py0 = 200, py1 = 520;
  const n = hist.centres.length;
  const lo = hist.centres[0] - hist.width / 2, hi = hist.centres[n - 1] + hist.width / 2;
  const sx = (v: number) => px0 + ((v - lo) / (hi - lo)) * (px1 - px0);
  const maxC = Math.max(...hist.counts);
  const g = clamp01(grow), gt = clamp01(gapT), tt = clamp01(tailT), rt = clamp01(ruleT), rv = clamp01(reveal);
  const bw = (px1 - px0) / n;
  const range = hi - lo > 4 ? 1 : 0.5;
  const ticks: number[] = [];
  for (let v = Math.ceil(lo / range) * range; v <= hi + 1e-9; v += range) ticks.push(Math.round(v * 100) / 100);
  const fmtGap = (v: number) => (v > 0 ? "+" : v < 0 ? "−" : "") + formatNumber(Math.abs(v), "fixed1", lang);
  const sig = p < alpha;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }} opacity={rv}>
      {title && <text x={px0} y={60} {...mono} fill={colours.text.primary}>{title}</text>}
      <text x={px1} y={60} textAnchor="end" {...plain} fill={colours.text.muted}>{labels.shuffles}</text>
      <text x={px1} y={100} textAnchor="end" {...mono} fontSize={fs + 8} fill={LIME}>{formatNumber(Math.round(g * hist.total), "int", lang)}</text>
      {hist.counts.map((c, i) => {
        const h = (c / maxC) * (py1 - py0) * g;
        const inTail = Math.abs(hist.centres[i]) >= gap - 1e-9;
        const col = inTail && tt > 0 ? CORAL : DUSK;
        return <rect key={i} x={px0 + i * bw + (bw > 8 ? 1 : 0.3)} y={py1 - h} width={Math.max(bw - (bw > 8 ? 2 : 0.6), 1)} height={h} fill={col} opacity={inTail ? lerp(0.8, 1, tt) : lerp(0.8, 0.45, tt)} />;
      })}
      <line x1={px0} x2={px1} y1={py1} y2={py1} stroke={FRAME} strokeWidth={2} />
      {ticks.map((v) => (
        <text key={v} x={sx(v)} y={py1 + 36} textAnchor="middle" {...plain} fill={colours.text.muted}>{fmtGap(v)}</text>
      ))}
      <text x={(px0 + px1) / 2} y={py1 + 76} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.x}</text>
      {/* the real gap and its mirror */}
      <g opacity={gt}>
        <line x1={sx(gap)} x2={sx(gap)} y1={py0 - 10} y2={py1} stroke={AQUA} strokeWidth={4} />
        <text x={sx(gap)} y={py0 - 22} textAnchor={sx(gap) > width - 200 ? "end" : "middle"} {...mono} fill={AQUA}>{labels.ours} {fmtGap(gap)}</text>
      </g>
      <g opacity={tt}>
        <line x1={sx(-gap)} x2={sx(-gap)} y1={py0 - 10} y2={py1} stroke={AQUA} strokeWidth={3} strokeDasharray="8 8" />
        <text x={px0} y={140} {...plain} fill={colours.text.muted}>{labels.tail}</text>
        <text x={px0} y={178} {...mono} fontSize={fs + 8} fill={CORAL}>{labels.p} {formatNumber(p, p >= 0.1 ? "percent0" : "percent1", lang)}</text>
      </g>
      <g opacity={rt}>
        <rect x={width / 2 - 260} y={py1 + 100} width={520} height={58} rx={12} fill={colours.bg.base} stroke={sig ? LIME : PEACH} strokeWidth={2.5} />
        <text x={width / 2} y={py1 + 138} textAnchor="middle" {...mono} fill={sig ? LIME : PEACH}>{sig ? labels.sig : labels.notSig}</text>
      </g>
    </svg>
  );
};

/**
 * Common misreadings of a p-value, struck out one by one (`crossT`), then what to report instead (`effectT`):
 * the effect per 1,000 visitors with its 95% interval.
 */
export const PMisreadings: React.FC<{
  width: number;
  p: number;
  lift: number;
  ciLo: number;
  ciHi: number;
  labels: { wrong1: string; wrong2: string; wrong3: string; report: string; per: string; range: string };
  reveal?: number;
  crossT?: number;
  effectT?: number;
  lang?: string;
}> = ({ width, p, lift, ciLo, ciHi, labels, reveal = 1, crossT = 0, effectT = 0, lang = "en" }) => {
  const x0 = 60, x1 = width - 60;
  const rv = clamp01(reveal), et = clamp01(effectT);
  const items = [`${formatNumber(p, "percent1", lang)} ${labels.wrong1}`, labels.wrong2, labels.wrong3];
  const axMax = 15;
  const sx = (v: number) => x0 + 40 + (v / axMax) * (x1 - x0 - 80);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {items.map((t, i) => {
        const o = clamp01(rv * 3 - i);
        const c = clamp01(crossT * 3 - i);
        const y = 100 + i * 88;
        return (
          <g key={i} opacity={o}>
            <rect x={x0} y={y - 50} width={x1 - x0} height={74} rx={12} fill={withAlpha(CORAL, 0.06)} stroke={withAlpha(CORAL, 0.35)} strokeWidth={2} />
            <text x={x0 + 24} y={y + 2} fontFamily={fonts.sans} fontWeight={700} fontSize={fs + 4} fill={colours.text.warm} opacity={lerp(1, 0.55, c)}>{t}</text>
            <line x1={x0 + 16} x2={x0 + 16 + (x1 - x0 - 32) * c} y1={y - 8} y2={y - 8} stroke={CORAL} strokeWidth={5} strokeLinecap="round" />
          </g>
        );
      })}
      <g opacity={et}>
        <text x={width / 2} y={380} textAnchor="middle" {...mono} fill={AQUA}>{labels.report}</text>
        <text x={width / 2} y={460} textAnchor="middle" fontFamily={fonts.sans} fontWeight={800} fontSize={fs + 18} fill={colours.text.warm}>
          +{formatNumber(lift, "int", lang)} {labels.per}
        </text>
        <line x1={sx(0)} x2={sx(axMax)} y1={560} y2={560} stroke={FRAME} strokeWidth={2} />
        {[0, 5, 10, 15].map((v) => (
          <g key={v}>
            <line x1={sx(v)} x2={sx(v)} y1={552} y2={568} stroke={FRAME} strokeWidth={2} />
            <text x={sx(v)} y={600} textAnchor="middle" {...plain} fill={colours.text.muted}>{v}</text>
          </g>
        ))}
        <line x1={sx(ciLo)} x2={sx(lerp(ciLo, ciHi, et))} y1={520} y2={520} stroke={AQUA} strokeWidth={8} strokeLinecap="round" />
        <circle cx={sx(lift)} cy={520} r={14} fill={AQUA} />
        <text x={width / 2} y={650} textAnchor="middle" {...plain} fill={colours.text.muted}>
          {labels.range} {formatNumber(ciLo, "fixed1", lang)}–{formatNumber(ciHi, "fixed1", lang)}
        </text>
      </g>
    </svg>
  );
};

/** Many tests of changes that do nothing, each with its p-value. `reveal` deals them in; `flagT` highlights the false alarms. */
export const TestGrid: React.FC<{
  width: number;
  ps: readonly number[];
  alpha: number;
  labels: { title: string; test: string; sig: string; changes: readonly string[] };
  reveal?: number;
  flagT?: number;
  lang?: string;
}> = ({ width, ps, alpha, labels, reveal = 1, flagT = 0, lang = "en" }) => {
  const cols = 5;
  const gap = 16, x0 = 40, y0 = 100;
  const cw = (width - 2 * x0 - gap * (cols - 1)) / cols, ch = 110;
  const n = ps.length;
  const ft = clamp01(flagT);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={56} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {ps.map((p, i) => {
        const o = clamp01(reveal * n - i);
        const x = x0 + (i % cols) * (cw + gap), y = y0 + Math.floor(i / cols) * (ch + gap);
        const hit = p < alpha;
        const col = hit ? lerp(0, 1, ft) : 0;
        return (
          <g key={i} opacity={o * (hit ? 1 : lerp(1, 0.45, ft))}>
            <rect x={x} y={y} width={cw} height={ch} rx={12} fill={hit && ft > 0 ? withAlpha(CORAL, 0.18 * ft) : withAlpha(DUSK, 0.1)}
              stroke={hit && ft > 0 ? CORAL : withAlpha(DUSK, 0.5)} strokeWidth={hit ? 2 + 2 * col : 2} />
            <text x={x + cw / 2} y={y + 40} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted}>{labels.changes[i % labels.changes.length]}</text>
            <text x={x + cw / 2} y={y + 84} textAnchor="middle" {...mono} fontSize={fs + 4} fill={hit && ft > 0 ? CORAL : colours.text.primary}>
              p = {formatNumber(p, "percent0", lang)}
            </text>
          </g>
        );
      })}
      {ps.map((p, i) => {
        if (p >= alpha) return null;
        const x = x0 + (i % cols) * (cw + gap), y = y0 + Math.floor(i / cols) * (ch + gap);
        return (
          <g key={`f${i}`} opacity={ft}>
            <rect x={x + cw / 2 - 90} y={y + ch - 6} width={180} height={34} rx={17} fill={CORAL} />
            <text x={x + cw / 2} y={y + ch + 18} textAnchor="middle" {...mono} fontSize={fs - 4} fill="#061A1C">{labels.sig}</text>
          </g>
        );
      })}
    </svg>
  );
};
