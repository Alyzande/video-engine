import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber, LOCALES } from "../../engine/refs";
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

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
const kfmt = (v: number, lang: string) => "£" + formatNumber(Math.round(v / 1000), "int", lang) + "k";
const pct = (v: number, lang: string) => formatNumber(v, "percent0", lang);
const dayDate = (d: number, lang: string) => {
  const loc = (LOCALES as Record<string, string>)[lang] ?? "en-GB";
  return new Intl.DateTimeFormat(loc, { day: "numeric", month: "short", timeZone: "UTC" }).format(Date.UTC(2025, 0, 1) + d * 86400000);
};

type Row = { applied: number; last: number; scored: number; price: number; loan: number; income: number };

/** A small "the model's score" badge. */
const ScoreBadge: React.FC<{ x: number; y: number; label: string; v: number; colour: string; lang: string }> = ({ x, y, label, v, colour, lang }) => (
  <g>
    <rect x={x - 280} y={y - 50} width={560} height={84} rx={10} fill={withAlpha(colour, 0.14)} stroke={colour} strokeWidth={2} />
    <text x={x - 256} y={y + 4} {...plain} fill={colours.text.primary}>{label}</text>
    <text x={x + 256} y={y + 8} textAnchor="end" fontFamily={fonts.mono} fontWeight={700} fontSize={44} fill={colour}>{formatNumber(v, "fixed2", lang)}</text>
  </g>
);

/** S1: raw application records and the model's score on them. */
export const MortTable: React.FC<{
  width: number;
  rows: Row[];
  aucRaw: number;
  lang: string;
  labels: { title: string; applied: string; last: string; price: string; loan: string; income: string; score: string };
  rowsT?: number;
  scoreT?: number;
}> = ({ width, rows, aucRaw, lang, labels, rowsT = 1, scoreT = 0 }) => {
  const cols = [labels.applied, labels.last, labels.price, labels.loan, labels.income];
  const cw = (width - 80) / 5, x0 = 40;
  const cells = (r: Row) => [dayDate(r.applied, lang), dayDate(r.last, lang), kfmt(r.price, lang), kfmt(r.loan, lang), kfmt(r.income, lang)];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {cols.map((c, i) => (
        <text key={c} x={x0 + i * cw + cw / 2} y={112} textAnchor="middle" {...plain} fontSize={fs - 4} fill={AQUA}>{c}</text>
      ))}
      <line x1={x0} x2={width - x0} y1={128} y2={128} stroke={FRAME} />
      {rows.map((r, j) => (
        <g key={j} opacity={clamp01(rowsT * rows.length - j)}>
          {cells(r).map((v, i) => (
            <text key={i} x={x0 + i * cw + cw / 2} y={172 + j * 46} textAnchor="middle" {...plain} fill={colours.text.primary}>{v}</text>
          ))}
          <line x1={x0} x2={width - x0} y1={188 + j * 46} y2={188 + j * 46} stroke={GRID} />
        </g>
      ))}
      <g opacity={clamp01(scoreT * 2)}>
        <ScoreBadge x={width / 2} y={520} label={labels.score} v={aucRaw} colour={PEACH} lang={lang} />
      </g>
    </svg>
  );
};

/** S2: raw columns on the left, engineered columns built from them on the right. */
export const RawToNew: React.FC<{
  width: number;
  lang: string;
  labels: { title: string; raw: string; eng: string; r1: string; r2: string; r3: string; r4: string; r5: string; e1: string; e2: string; e3: string; e4: string };
  rawT?: number;
  engT?: number;
}> = ({ width, labels, rawT = 1, engT = 0 }) => {
  const raw = [labels.r1, labels.r2, labels.r3, labels.r4, labels.r5];
  const eng = [labels.e1, labels.e2, labels.e3, labels.e4];
  const lx = 50, rx = width - 50, bw = 330;
  const ry = (i: number) => 160 + i * 90;
  const ey = (i: number) => 195 + i * 100;
  // which raw columns feed each engineered one
  const feeds = [[2, 3], [3, 4], [1], [0]];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <text x={lx} y={104} {...plain} fontSize={fs - 2} fill={colours.text.muted}>{labels.raw}</text>
      <text x={rx} y={104} textAnchor="end" {...plain} fontSize={fs - 2} fill={LIME} opacity={clamp01(engT * 2)}>{labels.eng}</text>
      {raw.map((r, i) => (
        <g key={r} opacity={clamp01(rawT * 5 - i)}>
          <rect x={lx} y={ry(i) - 30} width={bw} height={56} rx={8} fill={withAlpha(AQUA, 0.12)} stroke={withAlpha(AQUA, 0.6)} strokeWidth={2} />
          <text x={lx + 20} y={ry(i) + 7} {...plain} fill={AQUA}>{r}</text>
        </g>
      ))}
      {eng.map((e, i) => (
        <g key={e} opacity={clamp01(engT * 4 - i)}>
          {feeds[i].map((k) => (
            <path key={k} d={`M${lx + bw} ${ry(k)} C ${width / 2} ${ry(k)}, ${width / 2} ${ey(i)}, ${rx - bw} ${ey(i)}`} fill="none" stroke={withAlpha(LIME, 0.45)} strokeWidth={2} />
          ))}
          <rect x={rx - bw} y={ey(i) - 30} width={bw} height={56} rx={8} fill={withAlpha(LIME, 0.16)} stroke={LIME} strokeWidth={2} />
          <text x={rx - bw + 20} y={ey(i) + 7} {...mono} fill={LIME}>{e}</text>
        </g>
      ))}
    </svg>
  );
};

/** S3: the same loan on two houses; loan-to-value tells them apart. */
export const RatioCards: React.FC<{
  width: number;
  exLoan: number;
  exPriceA: number;
  exPriceB: number;
  rateHighLtv: number;
  rateLowLtv: number;
  lang: string;
  labels: { title: string; loan: string; house: string; ltv: string; rates: string; high: string; low: string };
  cardsT?: number;
  ltvT?: number;
  ratesT?: number;
}> = ({ width, exLoan, exPriceA, exPriceB, rateHighLtv, rateLowLtv, lang, labels, cardsT = 1, ltvT = 0, ratesT = 0 }) => {
  const cards = [
    { p: exPriceA, c: CORAL, x: 50 },
    { p: exPriceB, c: AQUA, x: width / 2 + 15 },
  ];
  const cw = width / 2 - 65;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {cards.map((k, i) => {
        const ltv = exLoan / k.p;
        return (
          <g key={i} opacity={clamp01(cardsT * 2 - i * 0.5)}>
            <rect x={k.x} y={90} width={cw} height={300} rx={10} fill={withAlpha(k.c, 0.08)} stroke={withAlpha(k.c, 0.6)} strokeWidth={2} />
            <text x={k.x + cw / 2} y={136} textAnchor="middle" {...plain} fill={colours.text.muted}>{fill(labels.house, { v: kfmt(k.p, lang) })}</text>
            <text x={k.x + cw / 2} y={176} textAnchor="middle" {...plain} fill={colours.text.primary}>{fill(labels.loan, { v: kfmt(exLoan, lang) })}</text>
            <g opacity={clamp01(ltvT * 2)}>
              <rect x={k.x + 30} y={220} width={cw - 60} height={40} fill={withAlpha(k.c, 0.18)} />
              <rect x={k.x + 30} y={220} width={(cw - 60) * ltv * clamp01(ltvT * 1.5)} height={40} fill={k.c} />
              <text x={k.x + cw / 2} y={330} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={48} fill={k.c}>{pct(ltv, lang)}</text>
              <text x={k.x + cw / 2} y={368} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.ltv}</text>
            </g>
          </g>
        );
      })}
      <g opacity={clamp01(ratesT * 2)}>
        <text x={width / 2} y={448} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.rates}</text>
        {[
          { l: labels.high, v: rateHighLtv, c: CORAL },
          { l: labels.low, v: rateLowLtv, c: AQUA },
        ].map((b, i) => (
          <g key={b.l}>
            <text x={60} y={500 + i * 60} {...plain} fill={b.c}>{b.l}</text>
            <rect x={440} y={478 + i * 60} width={(width - 600) * b.v * clamp01(ratesT * 1.5)} height={30} fill={b.c} />
            <text x={width - 60} y={500 + i * 60} textAnchor="end" {...mono} fill={b.c}>{pct(b.v, lang)}</text>
          </g>
        ))}
      </g>
    </svg>
  );
};

/** S4: dates become "days since last contact"; quiet applications stall. */
export const QuietGap: React.FC<{
  width: number;
  row: Row;
  rateQuiet: number;
  rateActive: number;
  lang: string;
  labels: { title: string; applied: string; last: string; today: string; quiet: string; weekday: string; rates: string; active: string; quietRate: string };
  lineT?: number;
  gapT?: number;
  ratesT?: number;
}> = ({ width, row, rateQuiet, rateActive, lang, labels, lineT = 1, gapT = 0, ratesT = 0 }) => {
  const L = 80, R = width - 80, y = 240;
  const lo = row.applied - 3, hi = row.scored + 3;
  const xs = (d: number) => L + ((d - lo) / (hi - lo)) * (R - L);
  const pts = [
    { d: row.applied, l: labels.applied, c: AQUA },
    { d: row.last, l: labels.last, c: AQUA },
    { d: row.scored, l: labels.today, c: PEACH },
  ];
  const quiet = row.scored - row.last;
  const wd = new Intl.DateTimeFormat((LOCALES as Record<string, string>)[lang] ?? "en-GB", { weekday: "long", timeZone: "UTC" }).format(Date.UTC(2025, 0, 1) + row.scored * 86400000);
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <line x1={L} x2={L + (R - L) * clamp01(lineT)} y1={y} y2={y} stroke={FRAME} strokeWidth={2} />
      {pts.map((p, i) => (
        <g key={i} opacity={clamp01(lineT * 3 - i)}>
          <circle cx={xs(p.d)} cy={y} r={10} fill={p.c} />
          <text x={xs(p.d)} y={y + 44} textAnchor="middle" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{p.l}</text>
          <text x={xs(p.d)} y={y + 76} textAnchor="middle" {...plain} fill={p.c}>{dayDate(p.d, lang)}</text>
        </g>
      ))}
      <g opacity={clamp01(gapT * 2)}>
        <rect x={xs(row.last)} y={y - 22} width={xs(row.scored) - xs(row.last)} height={44} fill={withAlpha(CORAL, 0.25)} />
        <text x={(xs(row.last) + xs(row.scored)) / 2} y={y - 40} textAnchor="middle" {...mono} fill={CORAL}>{fill(labels.quiet, { n: String(quiet) })}</text>
        <text x={xs(row.scored)} y={y + 110} textAnchor="middle" {...plain} fontSize={fs - 4} fill={DUSK}>{fill(labels.weekday, { d: wd })}</text>
      </g>
      <g opacity={clamp01(ratesT * 2)}>
        <text x={width / 2} y={448} textAnchor="middle" {...plain} fill={colours.text.muted}>{labels.rates}</text>
        {[
          { l: labels.active, v: rateActive, c: AQUA },
          { l: labels.quietRate, v: rateQuiet, c: CORAL },
        ].map((b, i) => (
          <g key={b.l}>
            <text x={60} y={500 + i * 60} {...plain} fill={b.c}>{b.l}</text>
            <rect x={440} y={478 + i * 60} width={(width - 600) * b.v * clamp01(ratesT * 1.5)} height={30} fill={b.c} />
            <text x={width - 60} y={500 + i * 60} textAnchor="end" {...mono} fill={b.c}>{pct(b.v, lang)}</text>
          </g>
        ))}
      </g>
    </svg>
  );
};

/** S5: the same model, raw columns vs engineered features. */
export const ScoreLift: React.FC<{
  width: number;
  aucRaw: number;
  aucEng: number;
  lang: string;
  labels: { title: string; raw: string; eng: string; axis: string; note: string };
  rawT?: number;
  engT?: number;
}> = ({ width, aucRaw, aucEng, lang, labels, rawT = 1, engT = 0 }) => {
  const B = 520, H = 340, lo = 0.5, hi = 1;
  const ys = (v: number) => B - ((v - lo) / (hi - lo)) * H;
  const bars = [
    { l: labels.raw, v: aucRaw, c: PEACH, x: width / 2 - 200, t: rawT },
    { l: labels.eng, v: aucEng, c: LIME, x: width / 2 + 200, t: engT },
  ];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      {[0.5, 0.6, 0.7, 0.8, 0.9, 1].map((v) => (
        <g key={v}>
          <line x1={110} x2={width - 60} y1={ys(v)} y2={ys(v)} stroke={GRID} />
          <text x={96} y={ys(v) + 8} textAnchor="end" {...plain} fontSize={fs - 4} fill={colours.text.muted}>{formatNumber(v, "fixed1", lang)}</text>
        </g>
      ))}
      <text x={60} y={ys(1) - 24} {...plain} fontSize={fs - 4} fill={colours.text.muted}>{labels.axis}</text>
      {bars.map((b) => {
        const top = ys(lo + (b.v - lo) * clamp01(b.t * 1.4));
        return (
          <g key={b.l} opacity={clamp01(b.t * 3)}>
            <rect x={b.x - 90} y={top} width={180} height={B - top} fill={b.c} />
            <text x={b.x} y={top - 16} textAnchor="middle" fontFamily={fonts.mono} fontWeight={700} fontSize={44} fill={b.c} opacity={clamp01(b.t * 2 - 1)}>{formatNumber(b.v, "fixed2", lang)}</text>
            <text x={b.x} y={B + 40} textAnchor="middle" {...plain} fill={b.c}>{b.l}</text>
          </g>
        );
      })}
      <line x1={110} x2={width - 60} y1={B} y2={B} stroke={FRAME} />
      <text x={width / 2} y={B + 100} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.muted} opacity={clamp01(engT * 2 - 1)}>{labels.note}</text>
    </svg>
  );
};

/** S6: three other moves: group rare categories, count things, flag text. */
export const OtherMoves: React.FC<{
  width: number;
  lang: string;
  labels: { title: string; group: string; other: string; count: string; countV: string; flag: string; flagV: string };
  t1?: number;
  t2?: number;
  t3?: number;
}> = ({ width, labels, t1 = 0, t2 = 0, t3 = 0 }) => {
  const brokers = [120, 96, 74, 12, 9, 7, 5, 4, 3, 2];
  const other = brokers.slice(3).reduce((a, b) => a + b, 0);
  const x0 = 60, bw = 46, B = 250, sc = 1.2;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <g opacity={clamp01(t1 * 3)}>
        <text x={x0} y={100} {...mono} fill={AQUA}>{labels.group}</text>
        {brokers.map((b, i) => {
          const merged = i >= 3 ? clamp01(t1 * 2 - 1) : 0;
          return <rect key={i} x={x0 + i * (bw + 8)} y={B - b * sc} width={bw} height={b * sc} fill={i >= 3 ? withAlpha(DUSK, 0.8 * (1 - merged)) : withAlpha(AQUA, 0.8)} />;
        })}
        <g opacity={clamp01(t1 * 2 - 1)}>
          <rect x={x0 + 3 * (bw + 8)} y={B - other * sc} width={bw * 2} height={other * sc} fill={DUSK} />
          <text x={x0 + 3 * (bw + 8) + bw + 30} y={B - other * sc - 12} {...plain} fontSize={fs - 2} fill={DUSK}>{labels.other}</text>
        </g>
        <line x1={x0} x2={x0 + 10 * (bw + 8)} y1={B} y2={B} stroke={FRAME} />
      </g>
      <g opacity={clamp01(t2 * 2)}>
        <rect x={x0} y={300} width={width - 120} height={110} rx={10} fill={withAlpha(PEACH, 0.1)} stroke={withAlpha(PEACH, 0.6)} strokeWidth={2} />
        <text x={x0 + 24} y={344} {...plain} fill={colours.text.muted}>{labels.count}</text>
        <text x={x0 + 24} y={388} {...mono} fill={PEACH}>{labels.countV}</text>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${width - 140 - i * 70}, 325)`}>
            <rect width={44} height={58} rx={4} fill="none" stroke={PEACH} strokeWidth={2} />
            <line x1={10} x2={34} y1={18} y2={18} stroke={PEACH} strokeWidth={2} />
            <line x1={10} x2={34} y1={30} y2={30} stroke={PEACH} strokeWidth={2} />
            <line x1={10} x2={26} y1={42} y2={42} stroke={PEACH} strokeWidth={2} />
          </g>
        ))}
      </g>
      <g opacity={clamp01(t3 * 2)}>
        <rect x={x0} y={440} width={width - 120} height={110} rx={10} fill={withAlpha(LIME, 0.1)} stroke={withAlpha(LIME, 0.6)} strokeWidth={2} />
        <text x={x0 + 24} y={484} {...plain} fill={colours.text.muted}>{labels.flag}</text>
        <text x={x0 + 24} y={528} {...mono} fill={LIME}>{labels.flagV}</text>
      </g>
    </svg>
  );
};

/** S7: a leaky column that only exists after the outcome. */
export const LeakTrap: React.FC<{
  width: number;
  aucLeak: number;
  lang: string;
  labels: { title: string; column: string; score: string; apply: string; predict: string; complete: string; fee: string; leak: string };
  colT?: number;
  crossT?: number;
  lineT?: number;
}> = ({ width, aucLeak, lang, labels, colT = 1, crossT = 0, lineT = 0 }) => {
  const L = 80, R = width - 80, y = 470;
  const xs = (f: number) => L + f * (R - L);
  const marks = [
    { f: 0, l: labels.apply, c: AQUA },
    { f: 0.45, l: labels.predict, c: PEACH },
    { f: 0.8, l: labels.complete, c: LIME },
    { f: 1, l: labels.fee, c: CORAL },
  ];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.title}</text>
      <g opacity={clamp01(colT * 2)}>
        <rect x={width / 2 - 300} y={100} width={600} height={160} rx={10} fill={withAlpha(CORAL, 0.1)} stroke={CORAL} strokeWidth={2} />
        <text x={width / 2} y={150} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.column}</text>
        <text x={width / 2 - 240} y={222} {...plain} fill={colours.text.muted}>{labels.score}</text>
        <text x={width / 2 + 240} y={226} textAnchor="end" fontFamily={fonts.mono} fontWeight={700} fontSize={48} fill={CORAL}>{formatNumber(aucLeak, "fixed2", lang)}</text>
      </g>
      <g opacity={clamp01(crossT * 2)}>
        <line x1={width / 2 - 320} x2={width / 2 + 320} y1={90} y2={270} stroke={CORAL} strokeWidth={6} />
        <line x1={width / 2 - 320} x2={width / 2 + 320} y1={270} y2={90} stroke={CORAL} strokeWidth={6} />
        <text x={width / 2} y={320} textAnchor="middle" {...mono} fill={CORAL}>{labels.leak}</text>
      </g>
      <g opacity={clamp01(lineT * 2)}>
        <line x1={L} x2={R} y1={y} y2={y} stroke={FRAME} strokeWidth={2} />
        <rect x={xs(0.45)} y={y - 16} width={xs(1) - xs(0.45)} height={32} fill={withAlpha(CORAL, 0.15)} />
        {marks.map((m, i) => (
          <g key={i}>
            <circle cx={xs(m.f)} cy={y} r={10} fill={m.c} />
            <text x={xs(m.f)} y={i % 2 ? y - 34 : y + 50} textAnchor={i === 0 ? "start" : i === 3 ? "end" : "middle"} {...plain} fontSize={fs - 2} fill={m.c}>{m.l}</text>
          </g>
        ))}
      </g>
    </svg>
  );
};
