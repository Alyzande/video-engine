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
const MUTED = "rgba(230,246,245,0.6)";

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`);
const pct = (v: number, lang: string) => formatNumber(v, "percent0", lang);

/** Split text into lines of at most n characters, at word breaks. */
const wrap = (s: string, n: number) => {
  const lines: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    if (cur && (cur + " " + w).length > n) { lines.push(cur); cur = w; } else cur = cur ? cur + " " + w : w;
  }
  if (cur) lines.push(cur);
  return lines;
};

const Title: React.FC<{ width: number; text: string }> = ({ width, text }) => (
  <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{text}</text>
);

/** Grey bars standing in for the article text. */
const ArticleLines: React.FC<{ x: number; y: number; w: number; n: number }> = ({ x, y, w, n }) => (
  <g>
    {Array.from({ length: n }, (_, i) => (
      <rect key={i} x={x} y={y + i * 18} width={w * (i === n - 1 ? 0.55 : 1 - (i % 3) * 0.06)} height={8} rx={4} fill="rgba(230,246,245,0.22)" />
    ))}
  </g>
);

/** Horizontal acceptance bars, growing in one after another. */
const AcceptBars: React.FC<{
  x: number;
  y: number;
  w: number;
  items: { label: string; v: number; colour: string }[];
  t: number;
  lang: string;
  title: string;
}> = ({ x, y, w, items, t, lang, title }) => (
  <g>
    <text x={x} y={y} {...plain} fontSize={fs - 2} fill={MUTED} opacity={clamp01(t * 3)}>{title}</text>
    {items.map((it, i) => {
      const k = clamp01(t * items.length - i);
      const yy = y + 22 + i * 62;
      return (
        <g key={it.label} opacity={clamp01(k * 3)}>
          <text x={x} y={yy + 20} {...plain} fontSize={fs - 2} fill={it.colour}>{it.label}</text>
          <rect x={x + 330} y={yy} width={(w - 450) * it.v * k} height={30} rx={4} fill={it.colour} />
          <text x={x + 340 + (w - 450) * it.v * k} y={yy + 24} {...mono} fill={it.colour}>{pct(it.v, lang)}</text>
        </g>
      );
    })}
  </g>
);

/** S1: the house style beside the model's out-of-the-box headlines. */
export const StyleGap: React.FC<{
  width: number;
  lang: string;
  labels: { title: string; guide: string; r1: string; r2: string; r3: string; drafts: string; h1: string; h2: string; h3: string };
  guideT?: number;
  draftsT?: number;
}> = ({ width, labels, guideT = 1, draftsT = 0 }) => {
  const rules = [labels.r1, labels.r2, labels.r3];
  const heads = [labels.h1, labels.h2, labels.h3];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <g opacity={clamp01(guideT * 2)}>
        <rect x={40} y={72} width={width - 80} height={176} rx={10} fill={withAlpha(LIME, 0.08)} stroke={withAlpha(LIME, 0.5)} />
        <text x={64} y={110} {...mono} fill={LIME}>{labels.guide}</text>
        {rules.map((r, i) => (
          <text key={r} x={80} y={152 + i * 34} {...plain} fill={colours.text.primary} opacity={clamp01(guideT * 4 - 1 - i)}>✓ {r}</text>
        ))}
      </g>
      <text x={40} y={294} {...mono} fill={PEACH} opacity={clamp01(draftsT * 3)}>{labels.drafts}</text>
      {heads.map((h, i) => {
        const lines = wrap(h, 50);
        const y = 314 + i * 112;
        return (
          <g key={h} opacity={clamp01(draftsT * 3 - i)}>
            <rect x={40} y={y} width={width - 80} height={100} rx={8} fill={withAlpha(PEACH, 0.07)} stroke={withAlpha(PEACH, 0.35)} />
            {lines.slice(0, 3).map((l, k) => (
              <text key={k} x={60} y={y + 30 + k * 28} {...plain} fontSize={fs - 3} fill={colours.text.primary}>{l}</text>
            ))}
          </g>
        );
      })}
    </svg>
  );
};

/** S2: instructions in the prompt; the weights stay the same. */
export const PromptCard: React.FC<{
  width: number;
  lang: string;
  labels: { title: string; prompt: string; i1: string; i2: string; i3: string; article: string; out: string; headline: string; weights: string };
  promptT?: number;
  outT?: number;
}> = ({ width, labels, promptT = 1, outT = 0 }) => {
  const ins = [labels.i1, labels.i2, labels.i3];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <g opacity={clamp01(promptT * 2)}>
        <rect x={40} y={72} width={width - 80} height={330} rx={10} fill={withAlpha(AQUA, 0.07)} stroke={withAlpha(AQUA, 0.45)} />
        <text x={64} y={110} {...mono} fill={AQUA}>{labels.prompt}</text>
        {ins.map((s, i) => (
          <text key={s} x={64} y={152 + i * 34} {...plain} fill={colours.text.primary} opacity={clamp01(promptT * 4 - 1 - i)}>{s}</text>
        ))}
        <text x={64} y={276} {...plain} fontSize={fs - 2} fill={MUTED}>{labels.article}</text>
        <ArticleLines x={64} y={296} w={width - 150} n={5} />
      </g>
      <g opacity={clamp01(outT * 2)}>
        <text x={width / 2} y={446} textAnchor="middle" {...mono} fill={LIME}>↓</text>
        <text x={64} y={490} {...plain} fontSize={fs - 2} fill={MUTED}>{labels.out}</text>
        <rect x={40} y={506} width={width - 80} height={64} rx={8} fill={withAlpha(LIME, 0.1)} stroke={LIME} />
        <text x={width / 2} y={547} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.headline}</text>
        <text x={width / 2} y={626} textAnchor="middle" {...plain} fill={DUSK}>{labels.weights}</text>
      </g>
    </svg>
  );
};

/** S3: past headlines as examples in the prompt; acceptance with and without them. */
export const FewShotCard: React.FC<{
  width: number;
  lang: string;
  acceptZero: number;
  acceptFew: number;
  labels: { title: string; examples: string; e1: string; e2: string; e3: string; e4: string; e5: string; out: string; headline: string; accepted: string; zero: string; few: string };
  exT?: number;
  outT?: number;
  barsT?: number;
}> = ({ width, lang, acceptZero, acceptFew, labels, exT = 1, outT = 0, barsT = 0 }) => {
  const ex = [labels.e1, labels.e2, labels.e3, labels.e4, labels.e5];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <rect x={40} y={72} width={width - 80} height={232} rx={10} fill={withAlpha(AQUA, 0.07)} stroke={withAlpha(AQUA, 0.45)} opacity={clamp01(exT * 3)} />
      <text x={64} y={108} {...mono} fill={AQUA} opacity={clamp01(exT * 3)}>{labels.examples}</text>
      {ex.map((e, i) => (
        <text key={e} x={64} y={146 + i * 34} {...plain} fill={colours.text.primary} opacity={clamp01(exT * 6 - 1 - i)}>“{e}”</text>
      ))}
      <g opacity={clamp01(outT * 2)}>
        <text x={64} y={346} {...plain} fontSize={fs - 2} fill={MUTED}>{labels.out}</text>
        <rect x={40} y={360} width={width - 80} height={60} rx={8} fill={withAlpha(LIME, 0.1)} stroke={LIME} />
        <text x={width / 2} y={399} textAnchor="middle" {...mono} fill={colours.text.primary}>{labels.headline}</text>
      </g>
      <AcceptBars x={40} y={476} w={width - 80} t={barsT} lang={lang} title={labels.accepted}
        items={[{ label: labels.zero, v: acceptZero, colour: PEACH }, { label: labels.few, v: acceptFew, colour: AQUA }]} />
    </svg>
  );
};

/** S4: thousands of article–headline pairs train the weights; the prompt gets short. */
export const FineTuneFlow: React.FC<{
  width: number;
  lang: string;
  acceptZero: number;
  acceptFew: number;
  acceptFine: number;
  nExamplesFine: number;
  labels: { title: string; pairs: string; article: string; headline: string; weights: string; prompt: string; accepted: string; zero: string; few: string; fine: string };
  pairsT?: number;
  weightsT?: number;
  promptT?: number;
  barsT?: number;
}> = ({ width, lang, acceptZero, acceptFew, acceptFine, nExamplesFine, labels, pairsT = 1, weightsT = 0, promptT = 0, barsT = 0 }) => {
  const gx = 600, gy = 96, cell = 30, cols = 8, rows = 6;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <text x={40} y={96} {...plain} fontSize={fs - 2} fill={AQUA} opacity={clamp01(pairsT * 3)}>
        {fill(labels.pairs, { n: formatNumber(nExamplesFine, "int", lang) })}
      </text>
      {[0, 1, 2, 3].map((i) => {
        const k = clamp01(pairsT * 4 - i);
        return (
          <g key={i} opacity={k} transform={`translate(${40 + i * 10}, ${112 + i * 16})`}>
            <rect width={420} height={150} rx={8} fill="#0d2a33" stroke={withAlpha(AQUA, 0.5)} />
            {i === 3 && (
              <g>
                <text x={18} y={30} {...plain} fontSize={fs - 4} fill={MUTED}>{labels.article}</text>
                <ArticleLines x={18} y={44} w={370} n={3} />
                <text x={18} y={126} {...plain} fontSize={fs - 4} fill={LIME}>{labels.headline}</text>
              </g>
            )}
          </g>
        );
      })}
      <text x={530} y={200} textAnchor="middle" {...mono} fontSize={fs + 6} fill={AQUA} opacity={clamp01(weightsT * 3)}>→</text>
      <text x={gx + (cols * cell) / 2} y={80} textAnchor="middle" {...plain} fontSize={fs - 2} fill={DUSK}>{labels.weights}</text>
      {Array.from({ length: rows * cols }, (_, i) => {
        const r = Math.floor(i / cols), c = i % cols;
        const base = 0.15 + 0.12 * ((i * 7) % 5);
        const changed = clamp01(weightsT * 1.6 - ((i * 13) % 17) / 17 * 0.6);
        const a = base + changed * (0.25 + 0.1 * ((i * 3) % 4));
        return <rect key={i} x={gx + c * cell} y={gy + r * cell} width={cell - 4} height={cell - 4} rx={3}
          fill={withAlpha(changed > 0.5 ? LIME : DUSK, Math.min(0.95, a))} />;
      })}
      <g opacity={clamp01(promptT * 2)}>
        <rect x={40} y={318} width={width - 80} height={60} rx={8} fill={withAlpha(AQUA, 0.07)} stroke={withAlpha(AQUA, 0.45)} />
        <text x={64} y={356} {...plain} fill={colours.text.primary}>{labels.prompt}</text>
      </g>
      <AcceptBars x={40} y={428} w={width - 80} t={barsT} lang={lang} title={labels.accepted}
        items={[{ label: labels.zero, v: acceptZero, colour: PEACH }, { label: labels.few, v: acceptFew, colour: AQUA },
          { label: labels.fine, v: acceptFine, colour: LIME }]} />
    </svg>
  );
};

/** S5: the trade-offs, row by row. */
export const TradeTable: React.FC<{
  width: number;
  lang: string;
  tokensFew: number;
  tokensFine: number;
  monthTokensFew: number;
  monthTokensFine: number;
  headlinesPerMonth: number;
  labels: {
    title: string; prompting: string; finetuning: string;
    data: string; dataP: string; dataF: string; setup: string; setupP: string; setupF: string;
    tokens: string; month: string; millions: string; change: string; changeP: string; changeF: string;
  };
  rowsT?: number;
}> = ({ width, lang, tokensFew, tokensFine, monthTokensFew, monthTokensFine, headlinesPerMonth, labels, rowsT = 1 }) => {
  const c1 = 300, c2 = 630, int = (v: number) => formatNumber(v, "int", lang);
  const mil = (v: number) => fill(labels.millions, { v: int(v / 1e6) });
  const rows: [string, string, string, string?, string?][] = [
    [labels.data, labels.dataP, labels.dataF],
    [labels.setup, labels.setupP, labels.setupF],
    [labels.tokens, int(tokensFew), int(tokensFine), CORAL, LIME],
    [fill(labels.month, { n: int(headlinesPerMonth) }), mil(monthTokensFew), mil(monthTokensFine), CORAL, LIME],
    [labels.change, labels.changeP, labels.changeF, LIME, CORAL],
  ];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <text x={c1 + 140} y={104} textAnchor="middle" {...mono} fill={AQUA}>{labels.prompting}</text>
      <text x={c2 + 130} y={104} textAnchor="middle" {...mono} fill={DUSK}>{labels.finetuning}</text>
      <line x1={40} x2={width - 40} y1={120} y2={120} stroke={FRAME} />
      {rows.map(([k, a, b, ca, cb], i) => {
        const y = 128 + i * 100;
        return (
          <g key={k} opacity={clamp01(rowsT * rows.length - i)}>
            {wrap(k, 17).map((l, j) => (
              <text key={j} x={40} y={y + 38 + j * 28} {...plain} fontSize={fs - 3} fill={MUTED}>{l}</text>
            ))}
            {wrap(a, 16).map((l, j) => (
              <text key={j} x={c1 + 140} y={y + 38 + j * 30} textAnchor="middle" {...mono} fontSize={fs - 2} fill={ca ?? colours.text.primary}>{l}</text>
            ))}
            {wrap(b, 16).map((l, j) => (
              <text key={j} x={c2 + 130} y={y + 38 + j * 30} textAnchor="middle" {...mono} fontSize={fs - 2} fill={cb ?? colours.text.primary}>{l}</text>
            ))}
            <line x1={40} x2={width - 40} y1={y + 92} y2={y + 92} stroke="rgba(230,246,245,0.14)" />
          </g>
        );
      })}
    </svg>
  );
};

/** S6: a decision path. */
export const WhichPath: React.FC<{
  width: number;
  lang: string;
  labels: { title: string; step1: string; step1b: string; enough: string; step2: string; step2b: string; facts: string; factsb: string };
  t1?: number;
  t2?: number;
  t3?: number;
}> = ({ width, labels, t1 = 1, t2 = 0, t3 = 0 }) => {
  const box = (y: number, h: number, c: string, head: string, body: string, t: number, k: string) => (
    <g key={k} opacity={clamp01(t * 2)}>
      <rect x={40} y={y} width={width - 80} height={h} rx={10} fill={withAlpha(c, 0.09)} stroke={c} />
      <text x={64} y={y + 40} {...mono} fill={c}>{head}</text>
      {wrap(body, 52).map((l, j) => (
        <text key={j} x={64} y={y + 78 + j * 32} {...plain} fontSize={fs - 2} fill={colours.text.primary}>{l}</text>
      ))}
    </g>
  );
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {box(76, 130, AQUA, labels.step1, labels.step1b, t1, "a")}
      <g opacity={clamp01(t1 * 2 - 1)}>
        <text x={110} y={250} {...mono} fill={LIME}>↓</text>
        <text x={150} y={250} {...plain} fontSize={fs - 2} fill={LIME}>{labels.enough}</text>
      </g>
      {box(276, 160, DUSK, labels.step2, labels.step2b, t2, "b")}
      {box(476, 160, PEACH, labels.facts, labels.factsb, t3, "c")}
    </svg>
  );
};

/** S7: bad examples in the training data get copied; people check before publishing. */
export const BadExamples: React.FC<{
  width: number;
  lang: string;
  labels: { title: string; data: string; g1: string; g2: string; b1: string; b1why: string; g3: string; b2: string; b2why: string;
    model: string; copy: string; copywhy: string; check: string };
  listT?: number;
  flagT?: number;
  outT?: number;
  checkT?: number;
}> = ({ width, labels, listT = 1, flagT = 0, outT = 0, checkT = 0 }) => {
  const items: [string, string?][] = [[labels.g1], [labels.b1, labels.b1why], [labels.g2], [labels.b2, labels.b2why], [labels.g3]];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <text x={40} y={96} {...plain} fontSize={fs - 2} fill={MUTED} opacity={clamp01(listT * 3)}>{labels.data}</text>
      {items.map(([h, why], i) => {
        const bad = !!why, y = 110 + i * 58, f = bad ? clamp01(flagT * 2) : 0;
        return (
          <g key={h} opacity={clamp01(listT * items.length - i)}>
            <rect x={40} y={y} width={width - 80} height={48} rx={6}
              fill={withAlpha(bad ? CORAL : AQUA, 0.07 + 0.12 * f)} stroke={withAlpha(bad ? CORAL : AQUA, 0.3 + 0.6 * f)} />
            <text x={60} y={y + 33} {...plain} fontSize={fs - 2} fill={colours.text.primary}>“{h}”</text>
            {bad && <text x={width - 60} y={y + 33} textAnchor="end" {...mono} fontSize={fs - 3} fill={CORAL} opacity={f}>{why}</text>}
          </g>
        );
      })}
      <g opacity={clamp01(outT * 2)}>
        <text x={40} y={428} {...plain} fontSize={fs - 2} fill={MUTED}>{labels.model}</text>
        <rect x={40} y={442} width={width - 80} height={54} rx={8} fill={withAlpha(CORAL, 0.14)} stroke={CORAL} />
        <text x={60} y={478} {...mono} fontSize={fs - 2} fill={colours.text.primary}>“{labels.copy}”</text>
        <text x={width - 60} y={478} textAnchor="end" {...mono} fontSize={fs - 3} fill={CORAL}>{labels.copywhy}</text>
      </g>
      <g opacity={clamp01(checkT * 2)}>
        <rect x={40} y={540} width={width - 80} height={70} rx={10} fill={withAlpha(LIME, 0.1)} stroke={LIME} />
        <text x={width / 2} y={584} textAnchor="middle" {...mono} fill={LIME}>✓ {labels.check}</text>
      </g>
    </svg>
  );
};
