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
const mono = { fontFamily: fonts.mono, fontWeight: 700, fontSize: fs } as const;
const plain = { fontFamily: fonts.mono, fontSize: fs } as const;
const GRID = "rgba(230,246,245,0.14)";
const FRAME = "rgba(230,246,245,0.45)";

const money = (v: number, lang: string) => "£" + formatNumber(v, "int", lang);
const pct = (v: number, lang: string) => formatNumber(v, "percent0", lang);
const dec = (v: number, lang: string) => formatNumber(v, "fixed1", lang);

/** Square brackets around a block of cells. */
const Brackets: React.FC<{ x: number; y: number; w: number; h: number; colour?: string }> = ({ x, y, w, h, colour = FRAME }) => (
  <g stroke={colour} strokeWidth={3} fill="none">
    <path d={`M${x + 12} ${y} H${x} V${y + h} H${x + 12}`} />
    <path d={`M${x + w - 12} ${y} H${x + w} V${y + h} H${x + w - 12}`} />
  </g>
);

/** S1: a client's two funds, and the question. */
export const Holdings: React.FC<{
  width: number;
  fundA: number;
  fundB: number;
  lang: string;
  labels: { title: string; growth: string; income: string; shares: string; bonds: string };
  cardsT?: number;
  askT?: number;
}> = ({ width, fundA, fundB, lang, labels, cardsT = 1, askT = 0 }) => {
  const cw = width / 2 - 80;
  const cards = [
    { l: labels.growth, v: fundA, c: AQUA, x: 50 },
    { l: labels.income, v: fundB, c: DUSK, x: width / 2 + 30 },
  ];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {cards.map((k, i) => (
        <g key={i} opacity={clamp01(cardsT * 2 - i * 0.6)}>
          <rect x={k.x} y={100} width={cw} height={200} rx={12} fill={withAlpha(k.c, 0.12)} stroke={k.c} strokeWidth={2} />
          <text x={k.x + cw / 2} y={160} textAnchor="middle" {...plain} fill={k.c}>{k.l}</text>
          <text x={k.x + cw / 2} y={242} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={54} fill={colours.text.primary}>{money(k.v, lang)}</text>
        </g>
      ))}
      <g opacity={clamp01(askT * 2)}>
        {[labels.shares, labels.bonds].map((l, i) => (
          <g key={l}>
            <rect x={50 + i * (width / 2 - 20)} y={400} width={width / 2 - 60} height={130} rx={12} fill="none" stroke={i ? LIME : PEACH} strokeWidth={2} strokeDasharray="10 8" />
            <text x={50 + i * (width / 2 - 20) + (width / 2 - 60) / 2} y={452} textAnchor="middle" {...plain} fill={i ? LIME : PEACH}>{l}</text>
            <text x={50 + i * (width / 2 - 20) + (width / 2 - 60) / 2} y={508} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={46} fill={i ? LIME : PEACH}>£ ?</text>
          </g>
        ))}
        <path d={`M${width / 2} 320 v50`} stroke={FRAME} strokeWidth={3} />
        <path d={`M${width / 2 - 12} 358 l12 14 l12 -14`} stroke={FRAME} strokeWidth={3} fill="none" />
      </g>
    </svg>
  );
};

/** S2: each fund's recipe as a column of the matrix. */
export const RecipeMatrix: React.FC<{
  width: number;
  M: number[][];
  lang: string;
  labels: { title: string; growth: string; income: string; shares: string; bonds: string; matrix: string };
  barsT?: number;
  matT?: number;
}> = ({ width, M, lang, labels, barsT = 1, matT = 0 }) => {
  const cols = [
    { l: labels.growth, c: AQUA, k: 0 },
    { l: labels.income, c: DUSK, k: 1 },
  ];
  const bx = (k: number) => 210 + k * 220, bw = 110, top = 100, H = 260;
  const cw = 110;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {cols.map((c) => {
        const sh = M[0][c.k] * H, bo = M[1][c.k] * H;
        const t = clamp01(barsT * 2 - c.k * 0.6);
        return (
          <g key={c.k} opacity={t}>
            <rect x={bx(c.k)} y={top} width={bw} height={sh} fill={PEACH} />
            <rect x={bx(c.k)} y={top + sh} width={bw} height={bo} fill={LIME} />
            <text x={bx(c.k) + bw / 2} y={top + sh / 2 + 9} textAnchor="middle" {...mono} fill="#062826">{pct(M[0][c.k], lang)}</text>
            <text x={bx(c.k) + bw / 2} y={top + sh + bo / 2 + 9} textAnchor="middle" {...mono} fill="#062826">{pct(M[1][c.k], lang)}</text>
            <text x={bx(c.k) + bw / 2} y={top + H + 40} textAnchor="middle" {...plain} fill={c.c}>{c.l}</text>
          </g>
        );
      })}
      <g opacity={clamp01(barsT * 2)}>
        <text x={190} y={top + 0.4 * H} textAnchor="end" {...plain} fill={PEACH}>{labels.shares}</text>
        <text x={190} y={top + 0.85 * H} textAnchor="end" {...plain} fill={LIME}>{labels.bonds}</text>
      </g>
      <g opacity={clamp01(matT * 2)}>
        <text x={width / 2} y={470} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.matrix}</text>
        {[0, 1].map((r) =>
          [0, 1].map((c) => (
            <text key={`${r}${c}`} x={width / 2 - cw / 2 + c * cw} y={540 + r * 56} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={40} fill={c ? DUSK : AQUA}>
              {dec(M[r][c], lang)}
            </text>
          )),
        )}
        <Brackets x={width / 2 - cw - 20} y={500} w={2 * cw + 40} h={124} />
      </g>
    </svg>
  );
};

/** S3: matrix times holdings gives exposures; each row is a weighted sum. */
export const MatVec: React.FC<{
  width: number;
  M: number[][];
  fundA: number;
  fundB: number;
  eq: number;
  bd: number;
  lang: string;
  labels: { title: string; row1: string; row2: string; shares: string; bonds: string };
  inT?: number;
  outT?: number;
  rowT?: number;
}> = ({ width, M, fundA, fundB, eq, bd, lang, labels, inT = 1, outT = 0, rowT = 0 }) => {
  const y0 = 170, rh = 70;
  const mX = 70, vX = 370, oX = 620;
  const cell = (x: number, y: number, s: string, c: string, o = 1, size = 36) => (
    <text x={x} y={y} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={size} fill={c} opacity={o}>{s}</text>
  );
  const k = (v: number) => formatNumber(v / 1000, "int", lang) + "K";
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <g opacity={clamp01(inT * 2)}>
        <Brackets x={mX} y={y0 - 50} w={220} h={2 * rh + 20} />
        {[0, 1].map((r) => [0, 1].map((c) => cell(mX + 60 + c * 100, y0 + r * rh, dec(M[r][c], lang), c ? DUSK : AQUA, rowT > 0 && r === 1 ? 0.35 : 1)))}
        <text x={vX - 40} y={y0 + rh / 2 + 4} textAnchor="middle" {...mono} fill={colours.text.muted}>×</text>
        <Brackets x={vX} y={y0 - 50} w={150} h={2 * rh + 20} />
        {cell(vX + 75, y0, k(fundA), AQUA)}
        {cell(vX + 75, y0 + rh, k(fundB), DUSK)}
      </g>
      <g opacity={clamp01(outT * 2)}>
        <text x={oX - 40} y={y0 + rh / 2 + 4} textAnchor="middle" {...mono} fill={colours.text.muted}>=</text>
        <Brackets x={oX} y={y0 - 50} w={170} h={2 * rh + 20} />
        {cell(oX + 85, y0, k(eq), PEACH)}
        {cell(oX + 85, y0 + rh, k(bd), LIME)}
        <text x={oX + 190} y={y0 - 8} {...plain} fontSize={fs - 4} fill={PEACH}>{labels.shares}</text>
        <text x={oX + 190} y={y0 + rh - 8} {...plain} fontSize={fs - 4} fill={LIME}>{labels.bonds}</text>
      </g>
      <g opacity={clamp01(rowT * 2)}>
        <rect x={mX - 6} y={y0 - 40} width={oX + 176 - mX} height={56} rx={8} fill="none" stroke={PEACH} strokeWidth={2} />
        <text x={width / 2} y={420} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.row1}</text>
        <text x={width / 2} y={480} textAnchor="middle" {...mono} fontSize={30} fill={PEACH}>
          {`${dec(M[0][0], lang)} × ${money(fundA, lang)} + ${dec(M[0][1], lang)} × ${money(fundB, lang)}`}
        </text>
        <text x={width / 2} y={530} textAnchor="middle" {...mono} fontSize={30} fill={PEACH}>{`= ${money(eq, lang)}`}</text>
        <text x={width / 2} y={600} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted}>{labels.row2}</text>
      </g>
    </svg>
  );
};

/** S4: the matrix moves every point of the grid at once; columns show where the unit arrows land. */
export const GridMorph: React.FC<{
  width: number;
  M: number[][];
  fundA: number;
  fundB: number;
  lang: string;
  labels: { title: string; e1: string; e2: string; client: string };
  gridT?: number;
  morphT?: number;
}> = ({ width, M, fundA, fundB, labels, gridT = 1, morphT = 0 }) => {
  const s = clamp01(morphT);
  const A = [
    [lerp(1, M[0][0], s), lerp(0, M[0][1], s)],
    [lerp(0, M[1][0], s), lerp(1, M[1][1], s)],
  ];
  const ox = 140, oy = 600, u = 400; // one unit (£50K) = u px
  const P = (x: number, y: number) => {
    const X = A[0][0] * x + A[0][1] * y, Y = A[1][0] * x + A[1][1] * y;
    return [ox + X * u, oy - Y * u] as const;
  };
  const lines: React.ReactNode[] = [];
  const n = 5;
  for (let i = 0; i <= n; i++) {
    const t = i / n * 1.25;
    const [a1, b1] = P(t, 0), [a2, b2] = P(t, 1.25);
    const [c1, d1] = P(0, t), [c2, d2] = P(1.25, t);
    lines.push(<line key={`v${i}`} x1={a1} y1={b1} x2={a2} y2={b2} stroke={GRID} strokeWidth={2} />);
    lines.push(<line key={`h${i}`} x1={c1} y1={d1} x2={c2} y2={d2} stroke={GRID} strokeWidth={2} />);
  }
  const [e1x, e1y] = P(1, 0), [e2x, e2y] = P(0, 1);
  const [cx, cy] = P(fundA / 50000, fundB / 50000);
  const arrow = (x: number, y: number, c: string) => {
    const ang = Math.atan2(y - oy, x - ox);
    const h = (a: number) => `${x - 18 * Math.cos(ang + a)},${y - 18 * Math.sin(ang + a)}`;
    return (
      <g>
        <line x1={ox} y1={oy} x2={x} y2={y} stroke={c} strokeWidth={5} />
        <polygon points={`${x},${y} ${h(0.4)} ${h(-0.4)}`} fill={c} />
      </g>
    );
  };
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <g opacity={clamp01(gridT * 2)}>
        {lines}
        {arrow(e1x, e1y, AQUA)}
        {arrow(e2x, e2y, DUSK)}
        <text x={e1x + 16} y={e1y + 34} {...plain} fontSize={fs - 2} fill={AQUA}>{labels.e1}</text>
        <text x={e2x + 16} y={e2y - 12} {...plain} fontSize={fs - 2} fill={DUSK}>{labels.e2}</text>
        <circle cx={cx} cy={cy} r={11} fill={PEACH} />
        <text x={cx + 18} y={cy - 14} {...plain} fontSize={fs - 2} fill={PEACH}>{labels.client}</text>
      </g>
    </svg>
  );
};

/** S5: chaining: a split matrix times the fund matrix gives one machine with three outputs. */
export const ChainMats: React.FC<{
  width: number;
  S: number[][];
  M: number[][];
  C: number[][];
  uk: number;
  overseas: number;
  bonds3: number;
  lang: string;
  labels: { title: string; split: string; funds: string; combined: string; uk: string; overseas: string; bonds: string };
  t1?: number;
  t2?: number;
  t3?: number;
}> = ({ width, S, M, C, uk, overseas, bonds3, lang, labels, t1 = 1, t2 = 0, t3 = 0 }) => {
  const mat = (m: number[][], x: number, y: number, cw: number, colour: string) => (
    <g>
      <Brackets x={x} y={y} w={m[0].length * cw + 24} h={m.length * 44 + 14} />
      {m.map((row, r) =>
        row.map((v, c) => (
          <text key={`${r}${c}`} x={x + 12 + c * cw + cw / 2} y={y + 40 + r * 44} textAnchor="middle" {...mono} fontSize={28} fill={colour}>
            {formatNumber(v, "fixed2", lang)}
          </text>
        )),
      )}
    </g>
  );
  const bars = [
    { l: labels.uk, v: uk, c: PEACH },
    { l: labels.overseas, v: overseas, c: CORAL },
    { l: labels.bonds, v: bonds3, c: LIME },
  ];
  const mx = Math.max(...bars.map((b) => b.v));
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <g opacity={clamp01(t1 * 2)}>
        {mat(S, 60, 110, 90, CORAL)}
        <text x={60 + 102} y={276} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.split}</text>
        <text x={290} y={190} textAnchor="middle" {...mono} fill={colours.text.muted}>×</text>
        {mat(M, 320, 132, 90, AQUA)}
        <text x={320 + 102} y={276} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.funds}</text>
      </g>
      <g opacity={clamp01(t2 * 2)}>
        <text x={560} y={190} textAnchor="middle" {...mono} fill={colours.text.muted}>=</text>
        {mat(C, 600, 110, 120, LIME)}
        <text x={600 + 132} y={276} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.combined}</text>
      </g>
      <g opacity={clamp01(t3 * 2)}>
        {bars.map((b, i) => (
          <g key={b.l}>
            <text x={60} y={384 + i * 70} {...plain} fill={b.c}>{b.l}</text>
            <rect x={340} y={360 + i * 70} width={((width - 580) * b.v / mx) * clamp01(t3 * 1.5)} height={34} fill={b.c} />
            <text x={width - 60} y={386 + i * 70} textAnchor="end" {...mono} fill={b.c}>{money(b.v, lang)}</text>
          </g>
        ))}
      </g>
    </svg>
  );
};

/** S6: a dataset is a matrix; a network layer is a matrix of weights. */
export const MlMatrices: React.FC<{
  width: number;
  lang: string;
  labels: { title: string; data: string; rows: string; cols: string; layer: string; weights: string };
  dataT?: number;
  layerT?: number;
}> = ({ width, labels, dataT = 1, layerT = 0 }) => {
  const x0 = 60, y0 = 110, cw = 56, rh = 30;
  const ins = [0, 1, 2], outs = [0, 1];
  const lx = 560, rx = width - 90;
  const iy = (i: number) => 170 + i * 90, oy = (i: number) => 215 + i * 90;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <g opacity={clamp01(dataT * 2)}>
        <text x={x0} y={y0 - 8} {...mono} fill={AQUA}>{labels.data}</text>
        {Array.from({ length: 8 }, (_, r) =>
          Array.from({ length: 6 }, (_, c) => (
            <rect key={`${r}${c}`} x={x0 + c * cw} y={y0 + 14 + r * rh} width={cw - 6} height={rh - 6} fill={withAlpha(AQUA, 0.12 + 0.05 * ((r * 7 + c * 3) % 5))} />
          )),
        )}
        <text x={x0} y={y0 + 14 + 8 * rh + 34} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.rows}</text>
        <text x={x0} y={y0 + 14 + 8 * rh + 66} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.cols}</text>
      </g>
      <g opacity={clamp01(layerT * 2)}>
        <text x={(lx + rx) / 2} y={y0 - 8} textAnchor="middle" {...mono} fill={LIME}>{labels.layer}</text>
        {ins.map((i) =>
          outs.map((o) => <line key={`${i}${o}`} x1={lx} y1={iy(i)} x2={rx} y2={oy(o)} stroke={withAlpha(LIME, 0.5)} strokeWidth={2 + ((i + o) % 3)} />),
        )}
        {ins.map((i) => <circle key={i} cx={lx} cy={iy(i)} r={18} fill={AQUA} />)}
        {outs.map((o) => <circle key={o} cx={rx} cy={oy(o)} r={18} fill={PEACH} />)}
        <text x={(lx + rx) / 2} y={470} textAnchor="middle" {...plain} fontSize={fs - 2} fill={LIME}>{labels.weights}</text>
      </g>
    </svg>
  );
};

/** S7: order matters (stretch then turn vs turn then stretch); shapes must match. */
export const OrderShape: React.FC<{
  width: number;
  squareST: number[][];
  squareTS: number[][];
  lang: string;
  labels: { title: string; st: string; ts: string; shape: string };
  orderT?: number;
  shapeT?: number;
}> = ({ width, squareST, squareTS, labels, orderT = 1, shapeT = 0 }) => {
  const panel = (pts: number[][], cx: number, colour: string, label: string) => {
    const u = 70, oy = 300;
    const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${cx + x * u} ${oy - y * u}`).join(" ") + " Z";
    return (
      <g>
        <line x1={cx - 180} x2={cx + 120} y1={oy} y2={oy} stroke={GRID} strokeWidth={2} />
        <line x1={cx} x2={cx} y1={oy - 170} y2={oy + 40} stroke={GRID} strokeWidth={2} />
        <rect x={cx} y={oy - u} width={u} height={u} fill="none" stroke={FRAME} strokeDasharray="6 6" />
        <path d={d} fill={withAlpha(colour, 0.35)} stroke={colour} strokeWidth={3} />
        <text x={cx - 30} y={oy + 80} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colour}>{label}</text>
      </g>
    );
  };
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <g opacity={clamp01(orderT * 2)}>
        {panel(squareST, 260, AQUA, labels.st)}
        {panel(squareTS, width - 200, PEACH, labels.ts)}
        <text x={width / 2 + 10} y={240} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={48} fill={CORAL}>≠</text>
      </g>
      <g opacity={clamp01(shapeT * 2)}>
        <Brackets x={140} y={470} w={190} h={110} />
        {[0, 1].map((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={175 + c * 60} cy={500 + r * 50} r={10} fill={AQUA} />))}
        <text x={370} y={536} textAnchor="middle" {...mono} fill={colours.text.muted}>×</text>
        <Brackets x={410} y={470} w={70} h={110} />
        {[0, 1].map((r) => <circle key={r} cx={445} cy={500 + r * 50} r={10} fill={DUSK} />)}
        <line x1={120} x2={500} y1={460} y2={590} stroke={CORAL} strokeWidth={5} />
        <text x={540} y={520} {...plain} fontSize={fs - 2} fill={CORAL}>{labels.shape.split("|")[0]}</text>
        <text x={540} y={556} {...plain} fontSize={fs - 2} fill={CORAL}>{labels.shape.split("|")[1] ?? ""}</text>
      </g>
    </svg>
  );
};
