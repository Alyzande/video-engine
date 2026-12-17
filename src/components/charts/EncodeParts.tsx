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

const money = (v: number, lang: string) => `£${formatNumber(Math.round(v / 10) * 10, "int", lang)}`;
const kTick = (v: number) => `£${Math.round(v / 1000)}k`;

type Advert = { title: string; region: string; contract: string; seniority: string; salary: number };

/**
 * Job adverts as cards: title, then region · contract · seniority, salary on the right.
 * `wordT` tints the word columns peach and the salary aqua.
 */
export const AdvertFeed: React.FC<{
  width: number;
  adverts: readonly Advert[];
  reveal?: number;
  wordT?: number;
  lang?: string;
}> = ({ width, adverts, reveal = 1, wordT = 0, lang = "en" }) => {
  const w = clamp01(wordT);
  const h = 88, gap = 12, top = 72;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {adverts.map((a, i) => {
        const t = clamp01(reveal * adverts.length * 1.3 - i);
        const y = top + i * (h + gap);
        const words = [a.region, a.contract, a.seniority];
        let x = 62;
        return (
          <g key={i} opacity={t} transform={`translate(${(1 - t) * 30}, 0)`}>
            <rect x={40} y={y} width={width - 80} height={h} rx={14} fill={withAlpha(colours.text.primary, 0.05)} stroke={withAlpha(colours.text.primary, 0.15)} strokeWidth={1.5} />
            <text x={62} y={y + 36} fontFamily={fonts.sans} fontWeight={700} fontSize={fs + 4} fill={colours.text.primary}>{a.title}</text>
            {words.map((wd, k) => {
              const cw = wd.length * 14 + 24;
              const el = (
                <g key={k}>
                  <rect x={x} y={y + 48} width={cw} height={32} rx={8} fill={withAlpha(PEACH, 0.22 * w)} stroke={withAlpha(PEACH, w)} strokeWidth={1.5} />
                  <text x={x + cw / 2} y={y + 72} textAnchor="middle" fontFamily={fonts.sans} fontSize={fs} fill={w > 0.5 ? PEACH : colours.text.muted}>{wd}</text>
                </g>
              );
              x += cw + 10;
              return el;
            })}
            <text x={width - 62} y={y + h / 2 + 11} textAnchor="end" fontFamily={fonts.mono} fontWeight={700} fontSize={fs + 4} fill={w > 0.5 ? AQUA : colours.text.primary}>{money(a.salary, lang)}</text>
          </g>
        );
      })}
    </svg>
  );
};

type CodeRow = { code: number; name: string; mean: number };

/**
 * Categories as numbered rows with a bar for the average salary. `codeT` shows the code numbers;
 * `focusA`/`focusB` (row indices) highlight rows with `focusAT`/`focusBT`; `lineT` draws the straight
 * line a model fits through the codes (salary = intercept + slope × code).
 */
export const CodeBars: React.FC<{
  width: number;
  rows: readonly CodeRow[];
  line: { slope: number; intercept: number };
  labels: { line: string; avg: string };
  domain?: [number, number];
  reveal?: number;
  codeT?: number;
  lineT?: number;
  focusA?: readonly number[];
  focusAT?: number;
  focusB?: readonly number[];
  focusBT?: number;
  lineColour?: "coral" | "lime";
}> = ({ width, rows, line, labels, domain = [20000, 55000], reveal = 1, codeT = 0, lineT = 0, focusA = [], focusAT = 0, focusB = [], focusBT = 0, lineColour = "coral" }) => {
  const top = 70, axisY = 640;
  const rowH = Math.min(170, (axisY - top - 10) / rows.length);
  const x0 = 340, x1 = width - 50;
  const sx = (v: number) => x0 + ((v - domain[0]) / (domain[1] - domain[0])) * (x1 - x0);
  const cy = (i: number) => top + rowH * (i + 0.5);
  const lc = lineColour === "lime" ? LIME : CORAL;
  const lt = clamp01(lineT);
  const fa = clamp01(focusAT), fb = clamp01(focusBT);
  const anyFocus = Math.max(fa, fb);
  const pts = rows.map((r, i) => [sx(line.intercept + line.slope * r.code), cy(i)] as const);
  const ticks: number[] = [];
  for (let v = Math.ceil(domain[0] / 10000) * 10000; v <= domain[1]; v += 10000) ticks.push(v);
  // Partial polyline for the draw-on.
  const nSeg = pts.length - 1;
  const upto = lt * nSeg;
  const drawn: string[] = [];
  for (let k = 0; k <= Math.floor(upto) && k < pts.length; k++) drawn.push(`${pts[k][0]},${pts[k][1]}`);
  if (upto < nSeg && upto > 0) {
    const k = Math.floor(upto), f = upto - k;
    drawn.push(`${lerp(pts[k][0], pts[k + 1][0], f)},${lerp(pts[k][1], pts[k + 1][1], f)}`);
  }
  const barH = Math.min(56, rowH * 0.5);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={40} y={40} fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted} opacity={clamp01(reveal * 3)}>{labels.avg}</text>
      {rows.map((r, i) => {
        const t = clamp01(reveal * rows.length * 1.2 - i);
        const inA = focusA.includes(i), inB = focusB.includes(i);
        const on = (inA ? fa : 0) + (inB ? fb : 0);
        const dim = 1 - 0.6 * anyFocus * (1 - clamp01(on));
        const big = rowH > 80;
        return (
          <g key={i} opacity={t * dim}>
            {on > 0 && <rect x={30} y={cy(i) - rowH / 2 + 3} width={width - 60} height={rowH - 6} rx={10} fill="none" stroke={LIME} strokeWidth={2.5} opacity={clamp01(on)} />}
            <text x={70} y={cy(i) + 10} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={big ? fs + 10 : fs + 2} fill={LIME} opacity={clamp01(codeT)}>{r.code}</text>
            <text x={112} y={cy(i) + 9} fontFamily={fonts.sans} fontSize={big ? fs + 6 : fs} fill={colours.text.primary}>{r.name}</text>
            <rect x={x0} y={cy(i) - barH / 2} width={Math.max(0, sx(r.mean) - x0) * t} height={barH} rx={5} fill={withAlpha(DUSK, 0.75)} />
          </g>
        );
      })}
      <line x1={x0} x2={x1} y1={axisY} y2={axisY} stroke={colours.text.muted} strokeWidth={2} opacity={clamp01(reveal * 3)} />
      {ticks.map((v) => (
        <text key={v} x={sx(v)} y={axisY + 36} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted} opacity={clamp01(reveal * 3)}>{kTick(v)}</text>
      ))}
      {lt > 0 && (
        <g>
          <polyline points={drawn.join(" ")} fill="none" stroke={lc} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          {pts.map(([x, y], k) => (k <= upto ? <circle key={k} cx={x} cy={y} r={7} fill={lc} /> : null))}
          <text x={width - 50} y={40} textAnchor="end" fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={lc} opacity={clamp01(lt * 2)}>{labels.line}</text>
        </g>
      )}
    </svg>
  );
};

/**
 * One-hot table: each row's region becomes one column per region, 1 in its own column. `splitT`
 * reveals the columns; `errT` shows the error comparison strip underneath.
 */
export const OneHotTable: React.FC<{
  width: number;
  rows: readonly { region: string; bits: readonly number[] }[];
  shorts: readonly string[];
  labels: { region: string; error: string; numbered: string; onehot: string };
  maeNumbered: number;
  maeOnehot: number;
  reveal?: number;
  splitT?: number;
  errT?: number;
  lang?: string;
}> = ({ width, rows, shorts, labels, maeNumbered, maeOnehot, reveal = 1, splitT = 0, errT = 0, lang = "en" }) => {
  const st = clamp01(splitT);
  const top = 100, rowH = 74;
  const nameW = 236, cx0 = 40 + nameW, cw = (width - 40 - cx0) / shorts.length;
  const et = clamp01(errT);
  const ey = top + rows.length * rowH + 40;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <g fontFamily={fonts.mono} fontSize={fs - 2}>
        <text x={52} y={top - 22} fontSize={fs} fill={colours.text.muted} opacity={clamp01(reveal * 3)}>{labels.region}</text>
        {shorts.map((s, j) => {
          const t = clamp01(st * shorts.length * 0.5 - j * 0.4);
          return (
            <text key={s} x={cx0 + cw * (j + 0.5)} y={top - 22} textAnchor="middle" fill={AQUA} opacity={t}>{s}</text>
          );
        })}
        <line x1={40} x2={width - 40} y1={top} y2={top} stroke={colours.text.muted} strokeWidth={2} opacity={clamp01(reveal * 3)} />
        {rows.map((r, i) => {
          const t = clamp01(reveal * rows.length * 1.2 - i);
          const y = top + i * rowH;
          return (
            <g key={i} opacity={t}>
              <rect x={40} y={y + 5} width={width - 80} height={rowH - 10} rx={8} fill={i % 2 ? "transparent" : withAlpha(colours.text.primary, 0.03)} />
              <text x={52} y={y + rowH / 2 + 9} fontFamily={fonts.sans} fontSize={fs} fill={colours.text.primary}>{r.region}</text>
              {r.bits.map((b, j) => {
                const ct = clamp01(st * shorts.length * 0.5 - j * 0.4);
                const x = cx0 + cw * (j + 0.5);
                return (
                  <g key={j} opacity={ct}>
                    {b === 1 && <rect x={x - cw / 2 + 4} y={y + 12} width={cw - 8} height={rowH - 24} rx={8} fill={withAlpha(AQUA, 0.28)} stroke={AQUA} strokeWidth={2} />}
                    <text x={x} y={y + rowH / 2 + 10} textAnchor="middle" fontSize={fs + 2} fontWeight={b ? 700 : 400} fill={b ? AQUA : withAlpha(colours.text.muted, 0.7)}>{b}</text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </g>
      <g opacity={et} fontFamily={fonts.mono} fontSize={fs}>
        <text x={40} y={ey} fill={colours.text.muted}>{labels.error}</text>
        <text x={40} y={ey + 54} fill={CORAL}>{labels.numbered}</text>
        <text x={width - 40} y={ey + 54} textAnchor="end" fontWeight={700} fontSize={fs + 4} fill={CORAL}>{money(maeNumbered, lang)}</text>
        <text x={40} y={ey + 104} fill={AQUA}>{labels.onehot}</text>
        <text x={width - 40} y={ey + 104} textAnchor="end" fontWeight={700} fontSize={fs + 4} fill={AQUA}>{money(maeOnehot, lang)}</text>
      </g>
    </svg>
  );
};

/**
 * Adverts per job title, most common first. Titles with fewer than `rareBelow` adverts turn coral with `rareT`.
 */
export const TitleCounts: React.FC<{
  width: number;
  counts: readonly number[];
  rareBelow: number;
  labels: { axis: string; rare: string; common: string };
  reveal?: number;
  rareT?: number;
}> = ({ width, counts, rareBelow, labels, reveal = 1, rareT = 0 }) => {
  const x0 = 60, x1 = width - 40, base = 560, top = 110;
  const max = Math.max(...counts);
  const bw = (x1 - x0) / counts.length;
  const rt = clamp01(rareT);
  const firstRare = counts.findIndex((c) => c < rareBelow);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {counts.map((c, i) => {
        const t = clamp01(reveal * 1.4 - (i / counts.length) * 0.4);
        const h = Math.max(3, (c / max) * (base - top)) * t;
        const rare = c < rareBelow;
        return <rect key={i} x={x0 + i * bw + 0.5} y={base - h} width={Math.max(1, bw - 1.5)} height={h} fill={rare ? (rt > 0 ? CORAL : DUSK) : DUSK} opacity={rare ? lerp(0.8, 1, rt) : 0.85} />;
      })}
      <line x1={x0} x2={x1} y1={base} y2={base} stroke={colours.text.muted} strokeWidth={2} />
      <text x={(x0 + x1) / 2} y={base + 44} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted}>{labels.axis}</text>
      <text x={x0 + 40} y={top + 20} fontFamily={fonts.mono} fontSize={fs} fill={DUSK} opacity={clamp01(reveal * 2)}>{labels.common}</text>
      <g opacity={rt}>
        <line x1={x0 + firstRare * bw} x2={x1} y1={base - 40} y2={base - 40} stroke={CORAL} strokeWidth={2} strokeDasharray="8 6" />
        <line x1={x0 + firstRare * bw} x2={x0 + firstRare * bw} y1={base - 52} y2={base - 28} stroke={CORAL} strokeWidth={2} />
        <line x1={x1} x2={x1} y1={base - 52} y2={base - 28} stroke={CORAL} strokeWidth={2} />
        <text x={(x0 + firstRare * bw + x1) / 2} y={base - 64} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={fs} fill={CORAL}>{labels.rare}</text>
      </g>
    </svg>
  );
};

type ShrinkRow = { title: string; count: number; raw: number; shrunk: number };

/**
 * Average salary per job title on a salary axis. `shrinkT` slides each dot from the title's own
 * average to the blended value (rare titles move most); `trainT` shows the "training rows only"
 * badge; `newT` adds a never-seen title that sits on the overall average.
 */
export const ShrinkView: React.FC<{
  width: number;
  rows: readonly ShrinkRow[];
  overall: number;
  newTitle: string;
  newValue: number;
  labels: { adverts: string; one: string; avg: string; train: string; never: string };
  domain?: [number, number];
  reveal?: number;
  shrinkT?: number;
  trainT?: number;
  newT?: number;
  lang?: string;
}> = ({ width, rows, overall, newTitle, newValue, labels, domain = [20000, 56000], reveal = 1, shrinkT = 0, trainT = 0, newT = 0, lang = "en" }) => {
  const top = 116, rowH = 74, x0 = 50, x1 = width - 50;
  const sx = (v: number) => x0 + ((v - domain[0]) / (domain[1] - domain[0])) * (x1 - x0);
  const nt = clamp01(newT), st = clamp01(shrinkT), tt = clamp01(trainT);
  const all = [...rows.map((r) => ({ ...r, isNew: false })), { title: newTitle, count: 0, raw: newValue, shrunk: newValue, isNew: true }];
  const axisY = top + all.length * rowH + 4;
  const ticks: number[] = [];
  for (let v = Math.ceil(domain[0] / 10000) * 10000; v <= domain[1]; v += 10000) ticks.push(v);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <g opacity={clamp01(reveal * 2)}>
        <line x1={sx(overall)} x2={sx(overall)} y1={top - 20} y2={axisY} stroke={PEACH} strokeWidth={2.5} strokeDasharray="10 8" />
        <text x={sx(overall)} y={top - 30} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={PEACH}>{`${labels.avg} ${money(overall, lang)}`}</text>
      </g>
      <g opacity={tt}>
        <rect x={x1 - 330} y={6} width={340} height={40} rx={20} fill={withAlpha(LIME, 0.16)} stroke={LIME} strokeWidth={2} />
        <text x={x1 - 160} y={34} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={fs - 2} fill={LIME}>{labels.train}</text>
      </g>
      {all.map((r, i) => {
        const t = r.isNew ? nt : clamp01(reveal * rows.length * 1.2 - i);
        const y = top + i * rowH;
        const v = lerp(r.raw, r.shrunk, st);
        const rare = r.count > 0 && r.count < 10;
        const c = r.isNew ? LIME : rare ? CORAL : AQUA;
        const countText = r.isNew ? labels.never : `${formatNumber(r.count, "int", lang)} ${r.count === 1 ? labels.one : labels.adverts}`;
        return (
          <g key={i} opacity={t}>
            <text x={x0} y={y + 22} fontFamily={fonts.sans} fontWeight={600} fontSize={fs} fill={colours.text.primary}>{r.title}</text>
            <text x={x1} y={y + 22} textAnchor="end" fontFamily={fonts.mono} fontSize={fs - 2} fill={c}>{countText}</text>
            <line x1={x0} x2={x1} y1={y + 50} y2={y + 50} stroke={withAlpha(colours.text.primary, 0.12)} strokeWidth={2} />
            {!r.isNew && st > 0 && Math.abs(sx(r.raw) - sx(v)) > 4 && (
              <>
                <circle cx={sx(r.raw)} cy={y + 50} r={11} fill="none" stroke={c} strokeWidth={2.5} opacity={0.6} />
                <line x1={sx(r.raw)} x2={sx(v)} y1={y + 50} y2={y + 50} stroke={c} strokeWidth={3} opacity={0.6} />
              </>
            )}
            <circle cx={sx(v)} cy={y + 50} r={13} fill={c} />
          </g>
        );
      })}
      {ticks.map((v) => (
        <text key={v} x={sx(v)} y={axisY + 34} textAnchor="middle" fontFamily={fonts.mono} fontSize={fs} fill={colours.text.muted} opacity={clamp01(reveal * 3)}>{kTick(v)}</text>
      ))}
    </svg>
  );
};
