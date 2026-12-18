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
const GROUP = [AQUA, PEACH, CORAL];
const mono = { fontFamily: fonts.mono, fontWeight: 700, fontSize: fs } as const;
const plain = { fontFamily: fonts.mono, fontSize: fs } as const;
const GRID = "rgba(230,246,245,0.14)";
const FRAME = "rgba(230,246,245,0.45)";
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type Branch = { s: number; c: number; v: number; g: number; j: number; rate: number };
type Line = { slope: number; intercept: number };
type Group = Line & { sMin: number; sMax: number; visits: number; n: number };

/**
 * Branches as dots: staff on duty (across) against complaints a month (up).
 * `reveal` drops the dots in, `lineT` draws the overall trend and r, `colourT` colours each dot by its visitor group,
 * `groupT` draws the trend inside each group, `rateT` changes the vertical axis to complaints per 1,000 visits.
 */
export const BranchScatter: React.FC<{
  width: number;
  branches: readonly Branch[];
  naive: Line;
  groups: readonly Group[];
  rate: Line & { r: number };
  rNaive: number;
  staffMax: number;
  compMax: number;
  rateMax: number;
  labels: { x: string; y: string; yRate: string; r: string; quiet: string; medium: string; busy: string; week: string };
  reveal?: number;
  lineT?: number;
  colourT?: number;
  groupT?: number;
  rateT?: number;
  lang?: string;
}> = ({ width, branches, naive, groups, rate, rNaive, staffMax, compMax, rateMax, labels, reveal = 1, lineT = 0, colourT = 0, groupT = 0, rateT = 0, lang = "en" }) => {
  const px0 = 120, px1 = width - 40, py0 = 200, py1 = 590;
  const xMin = 0.4, xMax = staffMax + 0.6;
  const yTop = Math.ceil(compMax / 10) * 10;
  const rTop = Math.ceil(rateMax * 2) / 2;
  const rt = clamp01(rateT);
  const sx = (v: number) => px0 + ((v - xMin) / (xMax - xMin)) * (px1 - px0);
  const syC = (v: number) => py1 - (v / yTop) * (py1 - py0);
  const syR = (v: number) => py1 - (v / rTop) * (py1 - py0);
  const n = branches.length;
  const shown = clamp01(reveal) * n;
  const lt = clamp01(lineT), ct = clamp01(colourT), gt = clamp01(groupT);
  const cTicks = Array.from({ length: yTop / 10 + 1 }, (_, i) => i * 10);
  const rTicks = Array.from({ length: Math.round(rTop / 0.5) + 1 }, (_, i) => i * 0.5);
  const xTicks = Array.from({ length: Math.floor(staffMax) }, (_, i) => i + 1);
  const seg = (l: Line, a: number, b: number, sy: (v: number) => number) => ({ x1: sx(a), y1: sy(l.intercept + l.slope * a), x2: sx(b), y2: sy(l.intercept + l.slope * b) });
  const nl = seg(naive, 1, staffMax, syC);
  const rl = seg(rate, 1, staffMax, syR);
  const names = [labels.quiet, labels.medium, labels.busy];
  const legendX = [px0 - 60, px0 + 230, px0 + 520];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {/* legend */}
      <g opacity={ct}>
        {groups.map((g, i) => (
          <g key={i}>
            <circle cx={legendX[i] + 12} cy={52} r={11} fill={GROUP[i]} />
            <text x={legendX[i] + 32} y={50} {...mono} fill={GROUP[i]}>{names[i]}</text>
            <text x={legendX[i] + 32} y={82} {...plain} fill={colours.text.muted}>~{formatNumber(g.visits, "int", lang)} {labels.week}</text>
          </g>
        ))}
      </g>
      {/* axes */}
      <rect x={px0} y={py0} width={px1 - px0} height={py1 - py0} fill="none" stroke={FRAME} strokeWidth={2} />
      <g opacity={1 - rt}>
        {cTicks.map((v) => (
          <g key={v}>
            {v > 0 && v < yTop && <line x1={px0} x2={px1} y1={syC(v)} y2={syC(v)} stroke={GRID} strokeWidth={1.5} />}
            <text x={px0 - 14} y={syC(v) + 9} textAnchor="end" {...plain} fill={colours.text.muted}>{formatNumber(v, "int", lang)}</text>
          </g>
        ))}
      </g>
      <g opacity={rt}>
        {rTicks.map((v) => (
          <g key={v}>
            {v > 0 && v < rTop && <line x1={px0} x2={px1} y1={syR(v)} y2={syR(v)} stroke={GRID} strokeWidth={1.5} />}
            <text x={px0 - 14} y={syR(v) + 9} textAnchor="end" {...plain} fill={colours.text.muted}>{formatNumber(v, "fixed1", lang)}</text>
          </g>
        ))}
      </g>
      {xTicks.map((v) => (
        <text key={v} x={sx(v)} y={py1 + 36} textAnchor="middle" {...plain} fill={colours.text.muted}>{v}</text>
      ))}
      <text x={(px0 + px1) / 2} y={py1 + 80} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.x}</text>
      <text x={px0} y={py0 - 20} {...mono} fill={colours.text.primary} opacity={1 - rt}>{labels.y}</text>
      <text x={px0} y={py0 - 22} {...mono} fill={colours.text.primary} opacity={rt}>{labels.yRate}</text>
      {/* dots */}
      {branches.map((b, i) => {
        const t = clamp01(shown - i);
        if (t <= 0) return null;
        const x = sx(b.s + b.j);
        const y = lerp(syC(b.c), syR(b.rate), rt);
        return (
          <g key={i} opacity={t}>
            <circle cx={x} cy={y} r={10} fill={withAlpha(DUSK, 0.75)} />
            {ct > 0 && <circle cx={x} cy={y} r={10} fill={GROUP[b.g]} opacity={ct} />}
          </g>
        );
      })}
      {/* overall trend */}
      <g opacity={lt * (1 - 0.75 * gt) * (1 - rt)}>
        <line {...nl} x2={lerp(nl.x1, nl.x2, lt)} y2={lerp(nl.y1, nl.y2, lt)} stroke={LIME} strokeWidth={6} strokeLinecap="round" />
      </g>
      <g opacity={lt * (1 - gt)}>
        <rect x={px0 + 18} y={py0 + 18} width={250} height={54} rx={10} fill={colours.bg.base} stroke={LIME} strokeWidth={2} />
        <text x={px0 + 143} y={py0 + 54} textAnchor="middle" {...mono} fontSize={fs + 4} fill={LIME}>{labels.r} = {formatNumber(rNaive, "fixed2", lang)}</text>
      </g>
      {/* within-group trends */}
      <g opacity={gt * (1 - rt)}>
        {groups.map((g, i) => {
          const l = seg(g, g.sMin, g.sMax, syC);
          return (
            <g key={i}>
              <line {...l} stroke={colours.bg.base} strokeWidth={12} strokeLinecap="round" />
              <line {...l} stroke={GROUP[i]} strokeWidth={6} strokeLinecap="round" />
            </g>
          );
        })}
      </g>
      {/* per-visit trend */}
      <g opacity={rt}>
        <line {...rl} stroke={colours.bg.base} strokeWidth={12} strokeLinecap="round" />
        <line {...rl} stroke={LIME} strokeWidth={6} strokeLinecap="round" />
      </g>
    </svg>
  );
};

/**
 * Cause-and-effect diagram. Visits point at staff and at complaints (`arrowsT`); staff and complaints are joined by a
 * dashed "move together" link (`linkT`), which can become the real effect of staff (`effectT`). `hiddenT` adds an
 * unmeasured factor in grey.
 */
export const CausalDiagram: React.FC<{
  width: number;
  labels: { visits: string; staff: string; complaints: string; together: string; effect: string; hidden: string; hiddenNote: string; up: string };
  reveal?: number;
  arrowsT?: number;
  linkT?: number;
  effectT?: number;
  hiddenT?: number;
}> = ({ width, labels, reveal = 1, arrowsT = 0, linkT = 0, effectT = 0, hiddenT = 0 }) => {
  const W = 290, H = 96;
  const V = { x: width / 2, y: 150 }, S = { x: 190, y: 420 }, C = { x: width - 190, y: 420 }, Hd = { x: width / 2, y: 585 };
  const at = clamp01(arrowsT), lt = clamp01(linkT), et = clamp01(effectT), ht = clamp01(hiddenT), rv = clamp01(reveal);
  const node = (p: { x: number; y: number }, text: string, col: string, o: number, dashed = false) => (
    <g opacity={o}>
      <rect x={p.x - W / 2} y={p.y - H / 2} width={W} height={H} rx={18} fill={colours.bg.raised} stroke={col} strokeWidth={3} strokeDasharray={dashed ? "10 8" : undefined} />
      <text x={p.x} y={p.y + 11} textAnchor="middle" fontFamily={fonts.sans} fontWeight={800} fontSize={fs + 8} fill={col}>{text}</text>
    </g>
  );
  // Arrow from the edge of box a to the edge of box b.
  const edge = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    const dx = b.x - a.x, dy = b.y - a.y;
    const cut = (p: { x: number; y: number }, sgn: number) => {
      const tx = Math.abs(dx) > 0 ? (W / 2 + 10) / Math.abs(dx) : Infinity;
      const ty = Math.abs(dy) > 0 ? (H / 2 + 10) / Math.abs(dy) : Infinity;
      const t = Math.min(tx, ty);
      return { x: p.x + sgn * dx * t, y: p.y + sgn * dy * t };
    };
    return { s: cut(a, 1), e: cut(b, -1) };
  };
  const arrow = (a: { x: number; y: number }, b: { x: number; y: number }, col: string, t: number, dashed = false, width_ = 6) => {
    const { s, e } = edge(a, b);
    const ex = lerp(s.x, e.x, t), ey = lerp(s.y, e.y, t);
    const ang = Math.atan2(e.y - s.y, e.x - s.x);
    const hl = 22, hw = 13;
    const p1 = `${ex},${ey}`;
    const p2 = `${ex - hl * Math.cos(ang) + hw * Math.sin(ang)},${ey - hl * Math.sin(ang) - hw * Math.cos(ang)}`;
    const p3 = `${ex - hl * Math.cos(ang) - hw * Math.sin(ang)},${ey - hl * Math.sin(ang) + hw * Math.cos(ang)}`;
    if (t <= 0) return null;
    return (
      <g>
        <line x1={s.x} y1={s.y} x2={ex - 14 * Math.cos(ang)} y2={ey - 14 * Math.sin(ang)} stroke={col} strokeWidth={width_} strokeDasharray={dashed ? "12 10" : undefined} strokeLinecap="round" />
        <polygon points={`${p1} ${p2} ${p3}`} fill={col} />
      </g>
    );
  };
  const grey = DUSK;
  const { s: ls, e: le } = edge(S, C);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {arrow(V, S, PEACH, at)}
      {arrow(V, C, PEACH, at)}
      <g opacity={at}>
        <text x={(V.x + S.x) / 2 - 40} y={(V.y + S.y) / 2 + 4} textAnchor="end" {...mono} fill={PEACH}>{labels.up}</text>
        <text x={(V.x + C.x) / 2 + 40} y={(V.y + C.y) / 2 + 4} {...mono} fill={PEACH}>{labels.up}</text>
      </g>
      {/* correlation link */}
      <g opacity={lt * (1 - et)}>
        <line x1={ls.x} y1={ls.y} x2={le.x} y2={le.y} stroke={LIME} strokeWidth={4} strokeDasharray="4 12" strokeLinecap="round" />
        <text x={width / 2} y={S.y + H / 2 + 44} textAnchor="middle" {...mono} fill={LIME}>{labels.together}</text>
      </g>
      {/* real effect of staff */}
      <g opacity={et}>
        {arrow(S, C, AQUA, 1)}
        <text x={width / 2} y={S.y - H / 2 - 20} textAnchor="middle" {...mono} fill={AQUA}>{labels.effect}</text>
      </g>
      {/* unmeasured factor */}
      <g opacity={ht}>
        {arrow(Hd, S, grey, 1, true, 4)}
        {arrow(Hd, C, grey, 1, true, 4)}
      </g>
      {node(V, labels.visits, PEACH, rv)}
      {node(S, labels.staff, colours.text.primary, rv)}
      {node(C, labels.complaints, colours.text.primary, rv)}
      {node(Hd, labels.hidden, grey, ht, true)}
      <text x={Hd.x} y={Hd.y + H / 2 + 36} textAnchor="middle" {...plain} fill={colours.text.muted} opacity={ht}>{labels.hiddenNote}</text>
    </svg>
  );
};

/**
 * Prediction is not action. Top: how much of the variation in complaints staff alone explains (`reveal`).
 * Bottom: cutting one member of staff, what the staff-only model expects (`modelT`) and what really happens (`realT`).
 */
export const PredictAction: React.FC<{
  width: number;
  r2: number;
  naive: number;
  real: number;
  labels: { explains: string; cut: string; model: string; real: string; perMonth: string };
  reveal?: number;
  modelT?: number;
  realT?: number;
  lang?: string;
}> = ({ width, r2, naive, real, labels, reveal = 1, modelT = 0, realT = 0, lang = "en" }) => {
  const x0 = 60, x1 = width - 60;
  const rv = clamp01(reveal), mt = clamp01(modelT), rt = clamp01(realT);
  const mid = width / 2, unit = 150;
  const bar = (y: number, v: number, col: string, t: number, label: string) => {
    const w = Math.abs(v) * unit * t;
    const x = v < 0 ? mid - w : mid;
    const sign = v > 0 ? "+" : "−";
    return (
      <g opacity={clamp01(t * 3)}>
        <text x={x0} y={y - 18} {...mono} fill={col}>{label}</text>
        <rect x={x} y={y} width={w} height={54} rx={8} fill={col} />
        <text x={v < 0 ? mid - w - 16 : mid + w + 16} y={y + 38} textAnchor={v < 0 ? "end" : "start"} {...mono} fontSize={fs + 8} fill={col} opacity={t}>
          {sign}{formatNumber(Math.abs(v), "int", lang)}
        </text>
      </g>
    );
  };
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <g opacity={clamp01(rv * 3)}>
        <text x={x0} y={70} {...mono} fill={colours.text.primary}>{labels.explains}</text>
        <rect x={x0} y={96} width={x1 - x0} height={50} rx={10} fill={withAlpha(DUSK, 0.25)} />
        <rect x={x0} y={96} width={(x1 - x0) * r2 * rv} height={50} rx={10} fill={LIME} />
        <text x={x0 + (x1 - x0) * r2 * rv + 16} y={131} {...mono} fontSize={fs + 8} fill={LIME}>{formatNumber(r2 * rv, "percent0", lang)}</text>
      </g>
      <g opacity={clamp01(mt * 3)}>
        <text x={mid} y={260} textAnchor="middle" fontFamily={fonts.sans} fontWeight={800} fontSize={fs + 10} fill={colours.text.warm}>{labels.cut}</text>
        <line x1={mid} x2={mid} y1={300} y2={620} stroke={FRAME} strokeWidth={2} />
        <text x={mid} y={660} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.perMonth}</text>
      </g>
      {bar(360, -naive, AQUA, mt, labels.model)}
      {bar(530, real, CORAL, rt, labels.real)}
    </svg>
  );
};

/**
 * A randomised trial. Every branch is a dot; `splitT` colours a random half (extra staff) and shows that the two halves
 * have similar visitor numbers; `changeT` grows each group's change in complaints a month; `diffT` shows the difference.
 */
export const TrialView: React.FC<{
  width: number;
  treated: readonly number[];
  trial: { nT: number; nC: number; months: number; beforeT: number; afterT: number; beforeC: number; afterC: number; changeT: number; changeC: number; effect: number; visitsT: number; visitsC: number };
  labels: { extra: string; usual: string; visits: string; change: string; diff: string; perBranch: string };
  reveal?: number;
  splitT?: number;
  changeT?: number;
  diffT?: number;
  lang?: string;
}> = ({ width, treated, trial, labels, reveal = 1, splitT = 0, changeT = 0, diffT = 0, lang = "en" }) => {
  const cols = 15, cell = 40;
  const gx0 = (width - cols * cell) / 2 + cell / 2, gy0 = 30;
  const n = treated.length;
  const shown = clamp01(reveal) * n;
  const st = clamp01(splitT), ct = clamp01(changeT), dt = clamp01(diffT);
  const rows = Math.ceil(n / cols);
  const yInfo = gy0 + rows * cell + 20;
  const zero = 440, unit = 110;
  const colX = [width * 0.3, width * 0.7];
  const f1 = (v: number) => formatNumber(v, "fixed1", lang);
  const signed = (v: number) => (Math.abs(v) < 0.05 ? "" : v < 0 ? "−" : "+") + f1(Math.abs(v));
  const groups = [
    { label: labels.extra, col: LIME, change: trial.changeT, before: trial.beforeT, after: trial.afterT, visits: trial.visitsT },
    { label: labels.usual, col: DUSK, change: trial.changeC, before: trial.beforeC, after: trial.afterC, visits: trial.visitsC },
  ];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      {treated.map((t, i) => {
        const o = clamp01(shown - i);
        if (o <= 0) return null;
        const x = gx0 + (i % cols) * cell, y = gy0 + Math.floor(i / cols) * cell;
        return (
          <g key={i} opacity={o}>
            <circle cx={x} cy={y} r={13} fill={withAlpha(DUSK, 0.45)} />
            {t === 1 && <circle cx={x} cy={y} r={13} fill={LIME} opacity={st} />}
            {t === 0 && <circle cx={x} cy={y} r={13} fill={DUSK} opacity={st} />}
          </g>
        );
      })}
      <g opacity={st}>
        {groups.map((g, i) => (
          <g key={i}>
            <text x={colX[i]} y={yInfo + 24} textAnchor="middle" {...mono} fill={g.col}>{g.label}</text>
            <text x={colX[i]} y={yInfo + 60} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.visits} {formatNumber(g.visits, "int", lang)}</text>
          </g>
        ))}
      </g>
      <g opacity={clamp01(ct * 3)}>
        <text x={width / 2} y={zero - 40} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.change}</text>
        <line x1={80} x2={width - 80} y1={zero} y2={zero} stroke={FRAME} strokeWidth={2} />
        {groups.map((g, i) => {
          const h = Math.abs(g.change) * unit * ct;
          return (
            <g key={i}>
              <rect x={colX[i] - 70} y={g.change < 0 ? zero : zero - h} width={140} height={Math.max(h, 3)} rx={6} fill={g.col} />
              <text x={colX[i]} y={zero + Math.max(h, 0) + 40} textAnchor="middle" {...mono} fontSize={fs + 6} fill={g.col} opacity={ct}>{signed(g.change)}</text>
              <text x={colX[i]} y={zero + Math.max(h, 0) + 76} textAnchor="middle" {...plain} fill={colours.text.muted} opacity={ct}>{f1(g.before)} → {f1(g.after)}</text>
            </g>
          );
        })}
      </g>
      <g opacity={dt}>
        <rect x={colX[1] - 210} y={zero + 130} width={420} height={64} rx={14} fill={colours.bg.base} stroke={AQUA} strokeWidth={2.5} />
        <text x={colX[1]} y={zero + 172} textAnchor="middle" {...mono} fontSize={fs + 4} fill={AQUA}>{labels.diff} −{f1(trial.effect)} {labels.perBranch}</text>
      </g>
    </svg>
  );
};
