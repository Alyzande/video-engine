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
const FEAT_COL = [CORAL, DUSK, LIME, PEACH];

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
const int = (v: number, lang: string) => formatNumber(v, "int", lang);

type Book = { key: string; v: number[]; pages: number };
type Titles = Record<string, string>;

const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; c: string; w?: number; o?: number }> = ({ x1, y1, x2, y2, c, w = 4, o = 1 }) => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 16;
  return (
    <g opacity={o}>
      <line x1={x1} y1={y1} x2={x2 - Math.cos(a) * h * 0.6} y2={y2 - Math.sin(a) * h * 0.6} stroke={c} strokeWidth={w} strokeLinecap="round" />
      <path d={`M${x2} ${y2} L${x2 - h * Math.cos(a - 0.4)} ${y2 - h * Math.sin(a - 0.4)} L${x2 - h * Math.cos(a + 0.4)} ${y2 - h * Math.sin(a + 0.4)} Z`} fill={c} />
    </g>
  );
};

/** S1: the shelf; the customer loved one book. */
export const BookShelf: React.FC<{
  width: number;
  books: Book[];
  target: number;
  lang: string;
  labels: { title: string; loved: string; ask: string; titles: Titles };
  shelfT?: number;
  askT?: number;
}> = ({ width, books, target, labels, shelfT = 1, askT = 0 }) => {
  const order = [1, 4, 0, 6, 2, 7, 3, 5];
  const bw = 96, gap = 10, x0 = (width - order.length * (bw + gap) + gap) / 2, base = 470;
  const cols = [AQUA, DUSK, PEACH, LIME, CORAL, AQUA, DUSK, LIME];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {order.map((bi, k) => {
        const b = books[bi];
        const h = 180 + Math.min(b.v[3], 52) * 4.2;
        const x = x0 + k * (bw + gap);
        const hi = bi === target;
        const o = clamp01(shelfT * order.length - k);
        return (
          <g key={b.key} opacity={o}>
            <rect x={x} y={base - h} width={bw} height={h} rx={6} fill={withAlpha(cols[k], hi ? 0.55 : 0.22)} stroke={hi ? PEACH : withAlpha(cols[k], 0.7)} strokeWidth={hi ? 4 : 1.5} />
            <text x={x + bw / 2 + 9} y={base - 16} {...plain} fontSize={fs - 2} fill={colours.text.primary} transform={`rotate(-90 ${x + bw / 2 + 9} ${base - 16})`}>{labels.titles[b.key]}</text>
          </g>
        );
      })}
      <line x1={x0 - 20} x2={width - x0 + 20} y1={base + 4} y2={base + 4} stroke={FRAME} strokeWidth={6} />
      <g opacity={clamp01(askT * 2)}>
        <text x={x0 + order.indexOf(target) * (bw + gap) + bw / 2} y={base + 46} textAnchor="middle" {...mono} fill={PEACH}>{labels.loved}</text>
        <text x={width / 2} y={600} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.ask}</text>
      </g>
    </svg>
  );
};

/** S2: one book as a list of four numbers, and as an arrow. */
export const BookVector: React.FC<{
  width: number;
  books: Book[];
  target: number;
  lang: string;
  labels: { title: string; feats: string[]; vector: string; titles: Titles; x: string; y: string };
  rowsT?: number;
  vecT?: number;
}> = ({ width, books, target, lang, labels, rowsT = 1, vecT = 0 }) => {
  const b = books[target];
  const PL = 600, PR = width - 50, PT = 110, PB = 330;
  const px = (v: number) => PL + (v / 20) * (PR - PL);
  const py = (v: number) => PB - (v / 30) * (PB - PT);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={PEACH}>{labels.titles[b.key]}</text>
      {labels.feats.map((f, i) => (
        <g key={i} opacity={clamp01(rowsT * 4 - i)}>
          <text x={60} y={130 + i * 60} {...plain} fill={colours.text.primary}>{f}</text>
          <rect x={60} y={142 + i * 60} width={Math.max((b.v[i] / 24) * 360, 6)} height={12} rx={6} fill={FEAT_COL[i]} />
          <text x={500} y={130 + i * 60} textAnchor="end" {...mono} fill={FEAT_COL[i]}>{int(b.v[i], lang)}</text>
        </g>
      ))}
      <g opacity={clamp01(vecT * 2)}>
        <text x={width / 2} y={440} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={56} fill={colours.text.primary}>
          [ {b.v.map((v, i) => (
            <tspan key={i} fill={FEAT_COL[i]}>{int(v, lang)}{i < 3 ? ", " : ""}</tspan>
          ))} ]
        </text>
        <text x={width / 2} y={500} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.vector}</text>
        <line x1={PL} x2={PR} y1={PB} y2={PB} stroke={FRAME} />
        <line x1={PL} x2={PL} y1={PT} y2={PB} stroke={FRAME} />
        <text x={(PL + PR) / 2} y={PB + 28} textAnchor="middle" {...plain} fontSize={fs - 4} fill={CORAL}>{labels.x}</text>
        <text x={PL - 12} y={PT - 10} {...plain} fontSize={fs - 4} fill={DUSK}>{labels.y}</text>
        <Arrow x1={PL} y1={PB} x2={px(b.v[0])} y2={py(b.v[1])} c={PEACH} o={clamp01(vecT * 2 - 1)} />
      </g>
    </svg>
  );
};

/** S3: distance: a 2D picture, then the four-number distances to every book. */
export const DistanceView: React.FC<{
  width: number;
  books: Book[];
  target: number;
  nearest: number;
  distances: (number | null)[];
  lang: string;
  labels: { title: string; x: string; y: string; titles: Titles; list: string };
  dotsT?: number;
  lineT?: number;
  listT?: number;
}> = ({ width, books, target, nearest, distances, lang, labels, dotsT = 1, lineT = 0, listT = 0 }) => {
  const L = 110, R = width - 60, T = 80, B = 330;
  const xs = (v: number) => L + (v / 20) * (R - L);
  const ys = (v: number) => B - (v / 32) * (B - T);
  const t = books[target], n = books[nearest];
  const ranked = books.map((b, i) => ({ b, i, d: distances[i] })).filter((r) => r.d !== null).sort((a, b) => (a.d as number) - (b.d as number)).slice(0, 4);
  const dmax = ranked[ranked.length - 1].d as number;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <line x1={L} x2={R} y1={B} y2={B} stroke={FRAME} />
      <line x1={L} x2={L} y1={T} y2={B} stroke={FRAME} />
      <text x={R} y={B + 28} textAnchor="end" {...plain} fontSize={fs - 4} fill={CORAL}>{labels.x}</text>
      <text x={L + 10} y={T + 4} {...plain} fontSize={fs - 4} fill={DUSK}>{labels.y}</text>
      {books.map((b, i) =>
        b.v[1] <= 30 ? (
          <g key={b.key} opacity={clamp01(dotsT * 2)}>
            <circle cx={xs(b.v[0])} cy={ys(b.v[1])} r={i === target ? 11 : 8} fill={i === target ? PEACH : i === nearest && lineT > 0.5 ? LIME : AQUA} />
            {(i === target || i === nearest) && (
              <text x={xs(b.v[0]) + (i === target ? 30 : 18)} y={ys(b.v[1]) + (i === target ? -22 : 26)} textAnchor={i === target ? "middle" : "start"} {...plain} fontSize={fs - 4} fill={i === target ? PEACH : LIME}>{labels.titles[b.key]}</text>
            )}
          </g>
        ) : null,
      )}
      <g opacity={clamp01(lineT * 2)}>
        <line x1={xs(t.v[0])} y1={ys(t.v[1])} x2={xs(n.v[0])} y2={ys(t.v[1])} stroke={CORAL} strokeDasharray="5 4" strokeWidth={2} />
        <line x1={xs(n.v[0])} y1={ys(t.v[1])} x2={xs(n.v[0])} y2={ys(n.v[1])} stroke={DUSK} strokeDasharray="5 4" strokeWidth={2} />
        <line x1={xs(t.v[0])} y1={ys(t.v[1])} x2={xs(n.v[0])} y2={ys(n.v[1])} stroke={LIME} strokeWidth={4} />
      </g>
      <g opacity={clamp01(listT * 2)}>
        <text x={width / 2} y={392} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted}>{labels.list}</text>
        {ranked.map((r, k) => {
          const y = 410 + k * 58;
          const near = r.i === nearest;
          const w = ((r.d as number) / dmax) * 300;
          return (
            <g key={r.i} opacity={clamp01(listT * 5 - k)}>
              <text x={60} y={y + 34} {...plain} fontSize={fs - 2} fill={near ? LIME : colours.text.primary}>{labels.titles[r.b.key]}</text>
              <rect x={440} y={y + 14} width={w} height={26} rx={5} fill={near ? LIME : withAlpha(AQUA, 0.6)} />
              <text x={440 + w + 12} y={y + 35} {...mono} fontSize={fs - 2} fill={near ? LIME : colours.text.muted}>{formatNumber(r.d as number, "fixed1", lang)}</text>
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/** S4: the dot product: multiply matching numbers and add; three directions. */
export const DotDemo: React.FC<{
  width: number;
  dotDemo: Record<string, number[][]>;
  lang: string;
  labels: { title: string; formula: string; same: string; right: string; opposite: string };
  formulaT?: number;
  panelsT?: number;
}> = ({ width, dotDemo, lang, labels, formulaT = 1, panelsT = 0 }) => {
  const panels = [
    { k: "same", l: labels.same, c: LIME },
    { k: "right", l: labels.right, c: PEACH },
    { k: "opposite", l: labels.opposite, c: CORAL },
  ];
  const [a, b] = dotDemo.same;
  const dot = (p: number[][]) => p[0][0] * p[1][0] + p[0][1] * p[1][1];
  const fmt = (v: number) => formatNumber(v, Number.isInteger(v) ? "int" : "fixed1", lang);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <g opacity={clamp01(formulaT * 2)}>
        <text x={width / 2} y={110} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.formula}</text>
        <text x={width / 2} y={170} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={34} fill={colours.text.primary}>
          <tspan fill={AQUA}>[{fmt(a[0])}, {fmt(a[1])}]</tspan> · <tspan fill={DUSK}>[{fmt(b[0])}, {fmt(b[1])}]</tspan> = {fmt(a[0])}×{fmt(b[0])} + {fmt(a[1])}×{fmt(b[1])} = <tspan fill={LIME}>{fmt(dot(dotDemo.same))}</tspan>
        </text>
      </g>
      {panels.map((p, i) => {
        const cx = 160 + i * 308, cy = 390, s = 40;
        const [u, v] = dotDemo[p.k];
        const d = dot(dotDemo[p.k]);
        return (
          <g key={p.k} opacity={clamp01(panelsT * 3 - i)}>
            <rect x={cx - 140} y={230} width={280} height={340} rx={16} fill="rgba(230,246,245,0.05)" stroke={GRID} />
            <circle cx={cx} cy={cy} r={4} fill={FRAME} />
            <Arrow x1={cx} y1={cy} x2={cx + u[0] * s} y2={cy - u[1] * s} c={AQUA} />
            <Arrow x1={cx} y1={cy} x2={cx + v[0] * s} y2={cy - v[1] * s} c={DUSK} />
            <text x={cx} y={520} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted}>{p.l}</text>
            <text x={cx} y={556} textAnchor="middle" {...mono} fill={p.c}>{(d > 0 ? "+" : d < 0 ? "−" : "") + fmt(Math.abs(d))}</text>
          </g>
        );
      })}
    </svg>
  );
};

/** S5: a novella and a saga: far apart in distance, the same direction. */
export const CosineView: React.FC<{
  width: number;
  books: Book[];
  novella: number;
  saga: number;
  farDist: number;
  cosK: number;
  lang: string;
  labels: { title: string; x: string; y: string; titles: Titles; dist: string; cos: string };
  arrowsT?: number;
  distT?: number;
  cosT?: number;
}> = ({ width, books, novella, saga, farDist, cosK, lang, labels, arrowsT = 1, distT = 0, cosT = 0 }) => {
  const L = 110, R = width - 80, T = 90, B = 520;
  const xs = (v: number) => L + (v / 32) * (R - L);
  const ys = (v: number) => B - (v / 56) * (B - T);
  const a = books[novella].v, b = books[saga].v;
  // dark chapters (index 1) across, length (index 3) up
  const A = [xs(a[1]), ys(a[3])], Bp = [xs(b[1]), ys(b[3])];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <line x1={L} x2={R} y1={B} y2={B} stroke={FRAME} />
      <line x1={L} x2={L} y1={T} y2={B} stroke={FRAME} />
      <text x={R} y={B + 30} textAnchor="end" {...plain} fontSize={fs - 4} fill={DUSK}>{labels.x}</text>
      <text x={L + 10} y={T + 4} {...plain} fontSize={fs - 4} fill={PEACH}>{labels.y}</text>
      <Arrow x1={L} y1={B} x2={Bp[0]} y2={Bp[1]} c={DUSK} w={5} o={clamp01(arrowsT * 2)} />
      <Arrow x1={L} y1={B} x2={A[0]} y2={A[1]} c={AQUA} w={6} o={clamp01(arrowsT * 2)} />
      <g opacity={clamp01(arrowsT * 2 - 1)}>
        <text x={A[0] + 18} y={A[1] + 24} {...plain} fontSize={fs - 2} fill={AQUA}>{labels.titles[books[novella].key]}</text>
        <text x={Bp[0] - 14} y={Bp[1] - 20} textAnchor="end" {...plain} fontSize={fs - 2} fill={DUSK}>{labels.titles[books[saga].key]}</text>
      </g>
      <g opacity={clamp01(distT * 2)}>
        <line x1={A[0]} y1={A[1]} x2={Bp[0]} y2={Bp[1]} stroke={CORAL} strokeWidth={3} strokeDasharray="8 6" transform="translate(26 18)" />
        <text x={(A[0] + Bp[0]) / 2 + 44} y={(A[1] + Bp[1]) / 2 + 40} {...mono} fill={CORAL}>{fill(labels.dist, { v: formatNumber(farDist, "fixed1", lang) })}</text>
      </g>
      <g opacity={clamp01(cosT * 2)}>
        <rect x={width / 2 - 250} y={576} width={500} height={70} rx={14} fill={withAlpha(LIME, 0.14)} stroke={LIME} />
        <text x={width / 2} y={621} textAnchor="middle" {...mono} fill={LIME}>{fill(labels.cos, { v: "0." + String(cosK).padStart(3, "0") })}</text>
      </g>
    </svg>
  );
};

/** S6: hundreds of numbers per item. */
export const ManyDims: React.FC<{
  width: number;
  many: number[][];
  lang: string;
  labels: { title: string; rows: string[]; count: string; uses: string[] };
  stripT?: number;
  usesT?: number;
}> = ({ width, many, labels, stripT = 1, usesT = 0 }) => {
  const L = 60, R = width - 60;
  const n = many[0].length;
  const cw = (R - L) / n;
  const shown = Math.floor(n * clamp01(stripT));
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {many.map((row, r) => (
        <g key={r}>
          <text x={L} y={110 + r * 110} {...plain} fontSize={fs - 2} fill={colours.text.primary}>{labels.rows[r]}</text>
          {row.slice(0, shown).map((v, i) => (
            <rect key={i} x={L + i * cw} y={124 + r * 110} width={cw + 0.3} height={46} fill={v >= 0 ? withAlpha(AQUA, Math.min(0.15 + Math.abs(v) * 0.4, 1)) : withAlpha(CORAL, Math.min(0.15 + Math.abs(v) * 0.4, 1))} />
          ))}
        </g>
      ))}
      <text x={width / 2} y={460} textAnchor="middle" {...mono} fill={PEACH} opacity={clamp01(stripT * 2 - 1)}>{labels.count}</text>
      {labels.uses.map((u, i) => (
        <g key={i} opacity={clamp01(usesT * 3 - i)}>
          <rect x={60 + i * 280} y={520} width={256} height={70} rx={35} fill={withAlpha(LIME, 0.12)} stroke={withAlpha(LIME, 0.6)} />
          <text x={60 + i * 280 + 128} y={564} textAnchor="middle" {...plain} fontSize={fs - 2} fill={LIME}>{u}</text>
        </g>
      ))}
    </svg>
  );
};

/** S7: length in pages swamps the chapter counts; the nearest book changes. */
export const ScaleTrap: React.FC<{
  width: number;
  books: Book[];
  nearest: number;
  pagesNearest: number;
  contrib: number[][];
  contribPages: number[][];
  lang: string;
  labels: { title: string; chapters: string; pages: string; feats: string[]; titles: Titles; nearest: string; fix: string };
  leftT?: number;
  rightT?: number;
  fixT?: number;
}> = ({ width, books, nearest, pagesNearest, contrib, contribPages, lang, labels, leftT = 1, rightT = 0, fixT = 0 }) => {
  const panel = (c: number[][], x0: number, title: string, t: number) => {
    const tot = c.map((r) => r.reduce((a, b) => a + b, 0));
    const max = Math.max(...tot);
    const win = tot[0] < tot[1] ? 0 : 1;
    const ids = [nearest, pagesNearest];
    const H = 300, base = 460, bw = 110;
    return (
      <g opacity={clamp01(t * 2)}>
        <text x={x0 + 200} y={100} textAnchor="middle" {...mono} fill={colours.text.primary}>{title}</text>
        {c.map((r, k) => {
          let y = base;
          const x = x0 + 60 + k * 170;
          return (
            <g key={k}>
              {r.map((v, f) => {
                const h = (v / max) * H * clamp01(t * 1.5);
                y -= h;
                return <rect key={f} x={x} y={y} width={bw} height={h} fill={FEAT_COL[f]} />;
              })}
              <text x={x + bw / 2} y={base + 30} textAnchor="middle" {...plain} fontSize={fs - 4} fill={k === win ? LIME : colours.text.muted}>
                {(() => {
                  const t = labels.titles[books[ids[k]].key];
                  const cut = t.lastIndexOf(" ");
                  return cut > 0 ? [t.slice(0, cut), t.slice(cut + 1)] : [t];
                })().map((line, li) => (
                  <tspan key={li} x={x + bw / 2} dy={li ? 24 : 0}>{line}</tspan>
                ))}
              </text>
              {k === win && <text x={x + bw / 2} y={base + 88} textAnchor="middle" {...mono} fontSize={fs - 2} fill={LIME}>{labels.nearest}</text>}
            </g>
          );
        })}
        <line x1={x0 + 40} x2={x0 + 380} y1={base} y2={base} stroke={FRAME} />
      </g>
    );
  };
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {panel(contrib, 30, labels.chapters, leftT)}
      {panel(contribPages, width / 2 + 10, labels.pages, rightT)}
      <line x1={width / 2} x2={width / 2} y1={80} y2={540} stroke={GRID} />
      <g opacity={clamp01(leftT * 2)}>
        {labels.feats.map((f, i) => (
          <g key={i}>
            <rect x={60 + i * 215} y={590} width={18} height={18} fill={FEAT_COL[i]} />
            <text x={86 + i * 215} y={607} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{f}</text>
          </g>
        ))}
      </g>
      <text x={width / 2} y={650} textAnchor="middle" {...mono} fontSize={fs - 2} fill={PEACH} opacity={clamp01(fixT * 2)}>{labels.fix}</text>
    </svg>
  );
};
