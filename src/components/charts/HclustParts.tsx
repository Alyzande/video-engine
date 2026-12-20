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
const GRID = "rgba(230,246,245,0.14)";
const FRAME = "rgba(230,246,245,0.45)";
const FAM = [AQUA, CORAL, LIME];

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
const pct = (v: number, lang: string) => formatNumber(v, "percent0", lang);

type Tree = { icoord: number[][]; dcoord: number[][]; leaves: string[]; leafIdx: number[] };

/** Measures scaled to 0–1 for small bars: days out of 120, the three shares as they are. */
const bars = (x: number[]) => [x[0] / 120, x[1] / 0.2, x[2], x[3]];
const BAR_C = [PEACH, CORAL, DUSK, LIME];

/** S1: the clinics as cards, each with four small bars. */
export const ClinicCards: React.FC<{
  width: number;
  names: string[];
  X: number[][];
  lang: string;
  labels: { title: string; days: string; dna: string; virtual: string; follow: string };
  cardsT?: number;
  keyT?: number;
}> = ({ width, names, X, labels, cardsT = 1, keyT = 0 }) => {
  const cols = 3, cw = (width - 80) / cols, ch = 56, x0 = 40, y0 = 76;
  const keys = [labels.days, labels.dna, labels.virtual, labels.follow];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {names.map((n, i) => {
        const x = x0 + (i % cols) * cw, y = y0 + Math.floor(i / cols) * ch;
        const b = bars(X[i]);
        return (
          <g key={n} opacity={clamp01(cardsT * names.length - i * 0.8)}>
            <rect x={x + 4} y={y} width={cw - 8} height={ch - 8} rx={6} fill={withAlpha(AQUA, 0.08)} stroke={withAlpha(AQUA, 0.3)} />
            <text x={x + 14} y={y + 22} {...plain} fontSize={fs - 4} fill={colours.text.primary}>{n}</text>
            {b.map((v, k) => (
              <rect key={k} x={x + 14 + k * 62} y={y + 32} width={Math.max(2, 54 * Math.min(1, v))} height={10} fill={BAR_C[k]} />
            ))}
          </g>
        );
      })}
      <g opacity={clamp01(keyT * 2)}>
        {keys.map((k, i) => (
          <g key={k}>
            <rect x={x0 + 10 + (i % 2) * 440} y={y0 + 8 * ch + 18 + Math.floor(i / 2) * 36} width={22} height={14} fill={BAR_C[i]} />
            <text x={x0 + 42 + (i % 2) * 440} y={y0 + 8 * ch + 32 + Math.floor(i / 2) * 36} {...plain} fontSize={fs - 2} fill={BAR_C[i]}>{k}</text>
          </g>
        ))}
      </g>
    </svg>
  );
};

/** S2: every clinic starts alone; the closest groups merge, step by step. */
export const ClinicMerges: React.FC<{
  width: number;
  pc: number[][];
  merges: { a: number[]; b: number[]; h: number; size: number }[];
  lang: string;
  labels: { title: string; step: string; alone: string };
  dotsT?: number;
  mergeT?: number;
}> = ({ width, pc, merges, lang, labels, dotsT = 1, mergeT = 0 }) => {
  const xs = pc.map((p) => p[0]), ys = pc.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const L = 90, R = width - 90, T = 110, B = 560;
  const sx = (x: number) => L + ((x - x0) / (x1 - x0)) * (R - L);
  const sy = (y: number) => B - ((y - y0) / (y1 - y0)) * (B - T);
  const shown = Math.floor(clamp01(mergeT) * merges.length);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {merges.slice(0, shown).map((m, i) => (
        <line key={i} x1={sx(m.a[0])} y1={sy(m.a[1])} x2={sx(m.b[0])} y2={sy(m.b[1])}
          stroke={withAlpha(LIME, i === shown - 1 ? 1 : 0.55)} strokeWidth={i === shown - 1 ? 5 : 3} />
      ))}
      {pc.map((p, i) => (
        <circle key={i} cx={sx(p[0])} cy={sy(p[1])} r={10} fill={AQUA} opacity={clamp01(dotsT * 3)} />
      ))}
      <text x={width / 2} y={620} textAnchor="middle" {...mono} fill={shown ? LIME : AQUA}>
        {shown ? fill(labels.step, { n: formatNumber(shown, "int", lang), g: formatNumber(pc.length - shown, "int", lang) }) : labels.alone}
      </text>
    </svg>
  );
};

/** Draw a SciPy dendrogram (icoord/dcoord) inside a box. */
const DendroLines: React.FC<{
  tree: Tree;
  L: number;
  R: number;
  T: number;
  B: number;
  hMax: number;
  t?: number;
  colourOf?: (seg: number) => string;
  width?: number;
}> = ({ tree, L, R, T, B, hMax, t = 1, colourOf, width = 3 }) => {
  const n = tree.leaves.length;
  const sx = (x: number) => L + ((x - 5) / (10 * n - 10)) * (R - L);
  const sy = (y: number) => B - (y / hMax) * (B - T);
  const order = tree.dcoord.map((d, i) => [Math.max(...d), i]).sort((a, b) => a[0] - b[0]).map((p) => p[1]);
  const shown = Math.ceil(clamp01(t) * order.length);
  return (
    <g>
      {order.slice(0, shown).map((i) => {
        const ic = tree.icoord[i], dc = tree.dcoord[i];
        const d = `M${sx(ic[0])} ${sy(dc[0])} L${sx(ic[1])} ${sy(dc[1])} L${sx(ic[2])} ${sy(dc[2])} L${sx(ic[3])} ${sy(dc[3])}`;
        return <path key={i} d={d} fill="none" stroke={colourOf ? colourOf(i) : AQUA} strokeWidth={width} />;
      })}
    </g>
  );
};

/** Family of a dendrogram segment: the family of its leaves if they all agree, otherwise grey. */
const segFamily = (tree: Tree, family: number[]) => {
  const n = tree.leaves.length;
  return (i: number) => {
    const ic = tree.icoord[i];
    const lo = Math.round((Math.min(...ic) - 5) / 10), hi = Math.round((Math.max(...ic) - 5) / 10);
    const fams = new Set<number>();
    for (let k = Math.max(0, lo); k <= Math.min(n - 1, hi); k++) fams.add(family[tree.leafIdx[k]]);
    return fams.size === 1 ? FAM[[...fams][0]] : FRAME;
  };
};

/** S3 and S4: the dendrogram with leaf names; optionally cut into families. */
export const ClinicTree: React.FC<{
  width: number;
  ward: Tree;
  family: number[];
  cut: number;
  lang: string;
  labels: { title: string; height: string; cut: string };
  treeT?: number;
  cutT?: number;
}> = ({ width, ward, family, cut, labels, treeT = 1, cutT = 0 }) => {
  const L = 70, R = width - 50, T = 100, B = 360;
  const hMax = Math.max(...ward.dcoord.flat()) * 1.05;
  const n = ward.leaves.length;
  const lx = (k: number) => L + (k / (n - 1)) * (R - L);
  const colour = segFamily(ward, family);
  const cy = B - (cut / hMax) * (B - T);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <DendroLines tree={ward} L={L} R={R} T={T} B={B} hMax={hMax} t={treeT} colourOf={cutT > 0 ? (i) => (cutT > 0.3 ? colour(i) : AQUA) : undefined} />
      {ward.leaves.map((name, k) => (
        <text key={name} transform={`translate(${lx(k) + 8} ${B + 14}) rotate(90)`} {...plain} fontSize={fs - 4}
          fill={cutT > 0.3 ? FAM[family[ward.leafIdx[k]]] : colours.text.primary} opacity={clamp01(treeT * 3)}>{name}</text>
      ))}
      <path d={`M${L - 30} ${B} V${T}`} stroke={FRAME} />
      <path d={`M${L - 38} ${T + 12} l8 -12 l8 12`} stroke={FRAME} fill="none" />
      <text transform={`translate(${L - 44} ${B}) rotate(-90)`} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.height}</text>
      <g opacity={clamp01(cutT * 2)}>
        <line x1={L - 20} x2={R + 10} y1={cy} y2={cy} stroke={PEACH} strokeWidth={3} strokeDasharray="12 8" />
        <text x={R + 10} y={cy - 12} textAnchor="end" {...mono} fill={PEACH}>{labels.cut}</text>
      </g>
    </svg>
  );
};

/** S5: each family's average profile. */
export const FamilyProfiles: React.FC<{
  width: number;
  families: { members: number; days: number; dna: number; virtual: number; follow: number }[];
  lang: string;
  labels: { title: string; f1: string; f2: string; f3: string; days: string; dna: string; virtual: string; follow: string; members: string };
  t1?: number;
  t2?: number;
  t3?: number;
}> = ({ width, families, lang, labels, t1 = 0, t2 = 0, t3 = 0 }) => {
  const names = [labels.f1, labels.f2, labels.f3];
  const ts = [t1, t2, t3];
  const rowH = 180, y0 = 90, bx = 360, bw = width - bx - 200;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {families.map((f, i) => {
        const vals = [f.days / 120, f.dna / 0.2, f.virtual, f.follow];
        const txt = [
          fill(labels.days, { v: formatNumber(f.days, "int", lang) }),
          fill(labels.dna, { v: pct(f.dna, lang) }),
          fill(labels.virtual, { v: pct(f.virtual, lang) }),
          fill(labels.follow, { v: pct(f.follow, lang) }),
        ];
        const y = y0 + i * rowH;
        return (
          <g key={i} opacity={clamp01(ts[i] * 2)}>
            <rect x={40} y={y} width={width - 80} height={rowH - 16} rx={10} fill={withAlpha(FAM[i], 0.08)} stroke={withAlpha(FAM[i], 0.5)} />
            <text x={60} y={y + 40} {...mono} fill={FAM[i]}>{names[i]}</text>
            <text x={60} y={y + 76} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{fill(labels.members, { n: String(f.members) })}</text>
            {vals.map((v, k) => (
              <g key={k}>
                <rect x={bx} y={y + 18 + k * 36} width={bw * Math.min(1, v) * clamp01(ts[i] * 1.5)} height={22} fill={BAR_C[k]} />
                <text x={width - 60} y={y + 36 + k * 36} textAnchor="end" {...plain} fontSize={fs - 4} fill={BAR_C[k]}>{txt[k]}</text>
              </g>
            ))}
          </g>
        );
      })}
    </svg>
  );
};

/** S6: three ways to measure the distance between groups; three slightly different trees. */
export const LinkageTrees: React.FC<{
  width: number;
  single: Tree;
  complete: Tree;
  ward: Tree;
  family: number[];
  lang: string;
  labels: { title: string; single: string; complete: string; ward: string };
  t1?: number;
  t2?: number;
  t3?: number;
}> = ({ width, single, complete, ward, family, labels, t1 = 0, t2 = 0, t3 = 0 }) => {
  const rows = [
    { tree: single, l: labels.single, t: t1 },
    { tree: complete, l: labels.complete, t: t2 },
    { tree: ward, l: labels.ward, t: t3 },
  ];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {rows.map((r, i) => {
        const T = 110 + i * 180, B = T + 120;
        const hMax = Math.max(...r.tree.dcoord.flat()) * 1.05;
        return (
          <g key={i} opacity={clamp01(r.t * 3)}>
            <text x={60} y={T - 10} {...mono} fontSize={fs - 2} fill={colours.text.primary}>{r.l}</text>
            <DendroLines tree={r.tree} L={60} R={width - 60} T={T + 4} B={B} hMax={hMax} t={r.t} colourOf={segFamily(r.tree, family)} width={2.5} />
            <line x1={60} x2={width - 60} y1={B + 4} y2={B + 4} stroke={GRID} />
          </g>
        );
      })}
    </svg>
  );
};

/** S7: scaled vs unscaled groups; the number of pairs to compare. */
export const ScaleFirst: React.FC<{
  width: number;
  X: number[][];
  family: number[];
  unscaledFamily: number[];
  pairs: number;
  bigN: number;
  bigPairs: number;
  nClinics: number;
  lang: string;
  labels: { title: string; scaled: string; unscaled: string; axisX: string; axisY: string; pairs: string; bigPairs: string };
  scaleT?: number;
  pairsT?: number;
}> = ({ width, X, family, unscaledFamily, pairs, bigN, bigPairs, nClinics, lang, labels, scaleT = 0, pairsT = 0 }) => {
  // map unscaled cluster ids to colours by the family most of their members belong to
  const ids = [...new Set(unscaledFamily)];
  const colourOfU: Record<number, string> = {};
  ids.forEach((id, k) => (colourOfU[id] = [PEACH, DUSK, withAlpha(AQUA, 0.6)][k % 3]));
  const panel = (x0: number, title: string, col: (i: number) => string) => {
    const W = 380, H = 300, T = 110;
    const sx = (d: number) => x0 + (d / 120) * W;
    const sy = (v: number) => T + H - (v / 0.2) * H;
    return (
      <g>
        <rect x={x0} y={T} width={W} height={H} fill="none" stroke={FRAME} />
        <text x={x0 + W / 2} y={T - 14} textAnchor="middle" {...mono} fontSize={fs - 2} fill={colours.text.primary}>{title}</text>
        {X.map((r, i) => <circle key={i} cx={sx(r[0])} cy={sy(r[1])} r={8} fill={col(i)} />)}
        <text x={x0 + W} y={T + H + 30} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.axisX}</text>
        <text x={x0 + 6} y={T + 24} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.axisY}</text>
      </g>
    );
  };
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <g opacity={clamp01(scaleT * 2)}>
        {panel(60, labels.scaled, (i) => FAM[family[i]])}
        <g opacity={clamp01(scaleT * 2 - 1)}>{panel(width - 440, labels.unscaled, (i) => colourOfU[unscaledFamily[i]])}</g>
      </g>
      <g opacity={clamp01(pairsT * 2)}>
        <text x={width / 2} y={530} textAnchor="middle" {...plain} fill={colours.text.muted}>
          {fill(labels.pairs, { n: formatNumber(nClinics, "int", lang), p: formatNumber(pairs, "int", lang) })}
        </text>
        <text x={width / 2} y={590} textAnchor="middle" {...mono} fontSize={32} fill={CORAL}>
          {fill(labels.bigPairs, { n: formatNumber(bigN, "int", lang), p: formatNumber(bigPairs / 1e9, "fixed1", lang) })}
        </text>
      </g>
    </svg>
  );
};
