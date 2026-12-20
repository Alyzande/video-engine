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
const int = (v: number, lang: string) => formatNumber(v, "int", lang);
const pct1 = (v: number, lang: string) => formatNumber(v, "percent1", lang);

type Lat = { mean: number; median: number; p95: number; p99: number; max: number; overBudget: number };

const Title: React.FC<{ width: number; text: string }> = ({ width, text }) => (
  <text x={width / 2} y={46} textAnchor="middle" {...mono} fill={colours.text.primary}>{text}</text>
);

const wrap = (s: string, n: number) => {
  const lines: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    if (cur && (cur + " " + w).length > n) { lines.push(cur); cur = w; } else cur = cur ? cur + " " + w : w;
  }
  if (cur) lines.push(cur);
  return lines;
};

/** S1: one risk model, two ways to use it. */
export const TwoUses: React.FC<{
  width: number;
  lang: string;
  nCustomers: number;
  labels: { title: string; model: string; night: string; nightBody: string; now: string; nowBody: string };
  modelT?: number;
  nightT?: number;
  nowT?: number;
}> = ({ width, lang, nCustomers, labels, modelT = 1, nightT = 0, nowT = 0 }) => {
  const cw = (width - 100) / 2;
  const card = (x: number, c: string, head: string, body: string, t: number) => (
    <g opacity={clamp01(t * 2)}>
      <line x1={width / 2} y1={250} x2={x + cw / 2} y2={340} stroke={c} strokeWidth={3} strokeDasharray="8 6" />
      <rect x={x} y={340} width={cw} height={260} rx={12} fill={withAlpha(c, 0.08)} stroke={c} />
      <text x={x + cw / 2} y={392} textAnchor="middle" {...mono} fontSize={fs + 4} fill={c}>{head}</text>
      {wrap(fill(body, { n: int(nCustomers, lang) }), 22).map((l, j) => (
        <text key={j} x={x + cw / 2} y={446 + j * 36} textAnchor="middle" {...plain} fill={colours.text.primary}>{l}</text>
      ))}
    </g>
  );
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <g opacity={clamp01(modelT * 2)}>
        <rect x={width / 2 - 190} y={130} width={380} height={120} rx={14} fill={withAlpha(DUSK, 0.14)} stroke={DUSK} strokeWidth={3} />
        <text x={width / 2} y={200} textAnchor="middle" {...mono} fontSize={fs + 4} fill={DUSK}>{labels.model}</text>
      </g>
      {card(40, AQUA, labels.night, labels.nightBody, nightT)}
      {card(60 + cw, CORAL, labels.now, labels.nowBody, nowT)}
    </svg>
  );
};

/** S2: the overnight run, chunk by chunk, and the morning list. */
export const BatchRun: React.FC<{
  width: number;
  lang: string;
  nCustomers: number;
  nChunks: number;
  chunkCum: number[];
  nFlagged: number;
  topRisk: number[];
  labels: { title: string; start: string; progress: string; list: string; rank: string; score: string };
  runT?: number;
  listT?: number;
}> = ({ width, lang, nCustomers, nChunks, chunkCum, nFlagged, topRisk, labels, runT = 0, listT = 0 }) => {
  const total = chunkCum[chunkCum.length - 1];
  const tMin = clamp01(runT) * total;
  const done = chunkCum.filter((m) => m <= tMin + 1e-9).length;
  const cols = 14, sq = 52, gx = (width - cols * sq) / 2;
  const clock = `01:${String(Math.floor(tMin)).padStart(2, "0")}`;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <text x={40} y={104} {...plain} fontSize={fs - 2} fill={MUTED}>{fill(labels.start, { n: int(nCustomers, lang) })}</text>
      <text x={width - 40} y={104} textAnchor="end" {...mono} fontSize={fs + 6} fill={AQUA}>{clock}</text>
      {Array.from({ length: nChunks }, (_, i) => (
        <rect key={i} x={gx + (i % cols) * sq + 3} y={130 + Math.floor(i / cols) * sq + 3} width={sq - 6} height={sq - 6} rx={5}
          fill={i < done ? AQUA : "rgba(230,246,245,0.08)"} stroke={withAlpha(AQUA, 0.4)} />
      ))}
      <text x={width / 2} y={318} textAnchor="middle" {...plain} fontSize={fs - 2} fill={colours.text.primary}>
        {fill(labels.progress, { d: int(Math.min(nCustomers, Math.round((done * nCustomers) / nChunks)), lang), m: int(Math.floor(tMin), lang) })}
      </text>
      <g opacity={clamp01(listT * 2)}>
        <rect x={40} y={350} width={width - 80} height={290} rx={10} fill={withAlpha(PEACH, 0.07)} stroke={withAlpha(PEACH, 0.6)} />
        <text x={64} y={390} {...mono} fill={PEACH}>{fill(labels.list, { f: int(nFlagged, lang) })}</text>
        <text x={64} y={428} {...plain} fontSize={fs - 4} fill={MUTED}>{labels.rank}</text>
        <text x={width - 64} y={428} textAnchor="end" {...plain} fontSize={fs - 4} fill={MUTED}>{labels.score}</text>
        {topRisk.map((r, i) => (
          <g key={i} opacity={clamp01(listT * 6 - 1 - i)}>
            <text x={64} y={466 + i * 36} {...plain} fill={colours.text.primary}>{`#${i + 1}`}</text>
            <rect x={160} y={448 + i * 36} width={(width - 400) * r} height={22} rx={4} fill={withAlpha(CORAL, 0.8)} />
            <text x={width - 64} y={466 + i * 36} textAnchor="end" {...mono} fill={CORAL}>{formatNumber(r, "fixed2", lang)}</text>
          </g>
        ))}
      </g>
    </svg>
  );
};

/** S3: one request, end to end, against the time budget. */
export const LiveCall: React.FC<{
  width: number;
  lang: string;
  parts: { network: number; lookup: number; model: number };
  budget: number;
  labels: { title: string; app: string; tap: string; service: string; store: string; network: string; lookup: string; model: string;
    warning: string; budget: string; total: string };
  flowT?: number;
  barT?: number;
}> = ({ width, lang, parts, budget, labels, flowT = 1, barT = 0 }) => {
  const lanes = [labels.app, labels.service, labels.store];
  const lx = [140, width / 2, width - 140];
  const steps: [number, number, number, string, string][] = [
    [0, 1, 150, labels.tap, CORAL],
    [1, 2, 200, labels.lookup, PEACH],
    [2, 1, 250, "", PEACH],
    [1, 1, 300, labels.model, DUSK],
    [1, 0, 350, labels.warning, LIME],
  ];
  const k = flowT * steps.length;
  const total = parts.network + parts.lookup + parts.model;
  const L = 60, R = width - 60, sx = (ms: number) => L + (ms / budget) * (R - L) * clamp01(barT * 1.2);
  const segs: [number, string, string][] = [[parts.network, AQUA, labels.network], [parts.lookup, PEACH, labels.lookup], [parts.model, DUSK, labels.model]];
  let acc = 0;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {lanes.map((l, i) => (
        <g key={l}>
          <text x={lx[i]} y={100} textAnchor="middle" {...mono} fontSize={fs - 2} fill={colours.text.primary}>{l}</text>
          <line x1={lx[i]} x2={lx[i]} y1={116} y2={380} stroke={FRAME} strokeDasharray="4 6" />
        </g>
      ))}
      {steps.map(([a, b, y, lab, c], i) => {
        const t = clamp01(k - i);
        if (t <= 0) return null;
        const x1 = lx[a], x2 = a === b ? lx[a] + 80 : lx[a] + (lx[b] - lx[a]) * t;
        return (
          <g key={i}>
            {a === b ? (
              <rect x={lx[a] - 70} y={y - 22} width={140} height={34} rx={6} fill={withAlpha(c, 0.25)} stroke={c} />
            ) : (
              <line x1={x1} x2={x2} y1={y} y2={y} stroke={c} strokeWidth={4} />
            )}
            {lab && (
              <text x={a === b ? lx[a] : (lx[a] + lx[b]) / 2} y={a === b ? y + 2 : y - 10} textAnchor="middle" {...plain}
                fontSize={fs - 4} fill={c}>{lab}</text>
            )}
          </g>
        );
      })}
      <g opacity={clamp01(barT * 3)}>
        <text x={L} y={452} {...plain} fontSize={fs - 2} fill={MUTED}>{fill(labels.budget, { b: int(budget, lang) })}</text>
        <rect x={L} y={470} width={R - L} height={46} rx={6} fill="rgba(230,246,245,0.06)" stroke={FRAME} />
        {segs.map(([ms, c], i) => {
          const x = sx(acc);
          acc += ms;
          return <rect key={i} x={x} y={472} width={Math.max(0, sx(acc) - x)} height={42} fill={c} />;
        })}
        {segs.map(([ms, c, lab], i) => (
          <text key={lab} x={L} y={560 + i * 30} {...plain} fontSize={fs - 4} fill={c}>{`${lab}: ${int(ms, lang)} ms`}</text>
        ))}
        <text x={R} y={590} textAnchor="end" {...mono} fill={LIME}>{fill(labels.total, { t: int(total, lang) })}</text>
      </g>
    </svg>
  );
};

/** S4: the trade-offs, side by side. */
export const DeployTable: React.FC<{
  width: number;
  lang: string;
  labels: { title: string; batch: string; live: string; r1: string; r1b: string; r1l: string; r2: string; r2b: string; r2l: string;
    r3: string; r3b: string; r3l: string; r4: string; r4b: string; r4l: string; r5: string; r5b: string; r5l: string };
  rowsT?: number;
}> = ({ width, labels, rowsT = 1 }) => {
  const rows = [1, 2, 3, 4, 5].map((i) => [
    labels[`r${i}` as keyof typeof labels], labels[`r${i}b` as keyof typeof labels], labels[`r${i}l` as keyof typeof labels]]);
  const c1 = 440, c2 = 750;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <text x={c1} y={104} textAnchor="middle" {...mono} fill={AQUA}>{labels.batch}</text>
      <text x={c2} y={104} textAnchor="middle" {...mono} fill={CORAL}>{labels.live}</text>
      <line x1={40} x2={width - 40} y1={120} y2={120} stroke={FRAME} />
      {rows.map(([k, a, b], i) => {
        const y = 128 + i * 100;
        return (
          <g key={k} opacity={clamp01(rowsT * rows.length - i)}>
            {wrap(k, 14).map((l, j) => (
              <text key={j} x={40} y={y + 40 + j * 28} {...plain} fontSize={fs - 3} fill={MUTED}>{l}</text>
            ))}
            {wrap(a, 16).map((l, j) => (
              <text key={j} x={c1} y={y + 40 + j * 30} textAnchor="middle" {...mono} fontSize={fs - 2} fill={colours.text.primary}>{l}</text>
            ))}
            {wrap(b, 16).map((l, j) => (
              <text key={j} x={c2} y={y + 40 + j * 30} textAnchor="middle" {...mono} fontSize={fs - 2} fill={colours.text.primary}>{l}</text>
            ))}
            <line x1={40} x2={width - 40} y1={y + 92} y2={y + 92} stroke="rgba(230,246,245,0.14)" />
          </g>
        );
      })}
    </svg>
  );
};

/** S5: response times; the average, the slow tail, and the budget. */
export const LatencyHist: React.FC<{
  width: number;
  lang: string;
  hist: number[];
  lat: Lat;
  budget: number;
  binMs: number;
  nRequests: number;
  labels: { title: string; axis: string; mean: string; p95: string; budget: string; over: string };
  histT?: number;
  meanT?: number;
  p95T?: number;
  overT?: number;
}> = ({ width, lang, hist, lat, budget, binMs, nRequests, labels, histT = 1, meanT = 0, p95T = 0, overT = 0 }) => {
  const L = 70, R = width - 50, B = 520, T = 150, maxMs = hist.length * binMs;
  const sx = (ms: number) => L + (ms / maxMs) * (R - L);
  // square-root scale so the slow tail stays visible
  const top = Math.sqrt(Math.max(...hist));
  const vline = (ms: number, c: string, lab: string, t: number, row: number) => (
    <g opacity={clamp01(t * 2)}>
      <line x1={sx(ms)} x2={sx(ms)} y1={T - 40} y2={B} stroke={c} strokeWidth={3} strokeDasharray="8 6" />
      <line x1={520} x2={560} y1={124 + row * 40} y2={124 + row * 40} stroke={c} strokeWidth={3} strokeDasharray="8 6" />
      <text x={574} y={132 + row * 40} {...mono} fontSize={fs - 2} fill={c}>{lab}</text>
    </g>
  );
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {hist.map((c, i) => {
        const h = (Math.sqrt(c) / top) * (B - T) * clamp01(histT * 1.5 - (i / hist.length) * 0.5);
        const lo = i * binMs;
        return <rect key={i} x={sx(lo) + 1} y={B - h} width={sx(binMs) - L - 2} height={h} fill={lo >= budget ? CORAL : AQUA} />;
      })}
      <line x1={L} x2={R} y1={B} y2={B} stroke={FRAME} />
      {[0, 100, 200, 300, 400].map((v) => (
        <text key={v} x={sx(v)} y={B + 32} textAnchor="middle" {...plain} fontSize={fs - 4} fill={MUTED}>{int(v, lang)}</text>
      ))}
      <text x={(L + R) / 2} y={B + 66} textAnchor="middle" {...plain} fontSize={fs - 2} fill={MUTED}>{labels.axis}</text>
      {vline(lat.mean, LIME, fill(labels.mean, { v: int(lat.mean, lang) }), meanT, 0)}
      {vline(lat.p95, PEACH, fill(labels.p95, { v: int(lat.p95, lang) }), p95T, 1)}
      {vline(budget, CORAL, fill(labels.budget, { v: int(budget, lang) }), p95T, 2)}
      <text x={R} y={B - 60} textAnchor="end" {...mono} fontSize={fs - 2} fill={CORAL} opacity={clamp01(overT * 2)}>
        {fill(labels.over, { n: int(Math.round(lat.overBudget * nRequests), lang), t: int(nRequests, lang) })}
      </text>
    </svg>
  );
};

/** S6: heavy features overnight, the trade live. */
export const MixFeatures: React.FC<{
  width: number;
  lang: string;
  lat: Lat;
  heavy: Lat;
  budget: number;
  labels: { title: string; night: string; nightBody: string; store: string; live: string; liveBody: string;
    p95: string; liveHeavy: string; mixed: string; over: string };
  flowT?: number;
  barsT?: number;
}> = ({ width, lang, lat, heavy, budget, labels, flowT = 1, barsT = 0 }) => {
  const L = 60, R = width - 60, sx = (ms: number) => L + (ms / 400) * (R - L);
  const bars: [string, Lat, string][] = [[labels.liveHeavy, heavy, CORAL], [labels.mixed, lat, LIME]];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <g opacity={clamp01(flowT * 3)}>
        <rect x={40} y={76} width={(width - 100) / 2} height={130} rx={10} fill={withAlpha(AQUA, 0.08)} stroke={AQUA} />
        <text x={64} y={114} {...mono} fill={AQUA}>{labels.night}</text>
        {wrap(labels.nightBody, 22).map((l, j) => (
          <text key={j} x={64} y={150 + j * 30} {...plain} fontSize={fs - 3} fill={colours.text.primary}>{l}</text>
        ))}
      </g>
      <g opacity={clamp01(flowT * 3 - 1)}>
        <rect x={60 + (width - 100) / 2} y={76} width={(width - 100) / 2} height={130} rx={10} fill={withAlpha(CORAL, 0.08)} stroke={CORAL} />
        <text x={84 + (width - 100) / 2} y={114} {...mono} fill={CORAL}>{labels.live}</text>
        {wrap(labels.liveBody, 22).map((l, j) => (
          <text key={j} x={84 + (width - 100) / 2} y={150 + j * 30} {...plain} fontSize={fs - 3} fill={colours.text.primary}>{l}</text>
        ))}
      </g>
      <g opacity={clamp01(flowT * 3 - 2)}>
        <rect x={width / 2 - 200} y={236} width={400} height={56} rx={10} fill={withAlpha(DUSK, 0.14)} stroke={DUSK} />
        <text x={width / 2} y={272} textAnchor="middle" {...mono} fontSize={fs - 2} fill={DUSK}>{labels.store}</text>
      </g>
      <g opacity={clamp01(barsT * 2)}>
        <text x={L} y={352} {...plain} fontSize={fs - 2} fill={MUTED}>{labels.p95}</text>
        {bars.map(([lab, s, c], i) => {
          const y = 380 + i * 110;
          const w = (sx(Math.min(s.p95, 400)) - L) * clamp01(barsT * 1.5 - i * 0.3);
          return (
            <g key={lab}>
              <text x={L} y={y + 20} {...plain} fontSize={fs - 3} fill={c}>{lab}</text>
              <rect x={L} y={y + 34} width={w} height={36} rx={5} fill={c} />
              <text x={L + w + 12} y={y + 62} {...mono} fill={c}>{`${int(s.p95, lang)} ms`}</text>
              <text x={R} y={y + 20} textAnchor="end" {...plain} fontSize={fs - 4} fill={c}>
                {fill(labels.over, { v: pct1(s.overBudget, lang) })}
              </text>
            </g>
          );
        })}
        <line x1={sx(budget)} x2={sx(budget)} y1={400} y2={600} stroke={FRAME} strokeWidth={3} strokeDasharray="8 6" />
        <text x={sx(budget)} y={628} textAnchor="middle" {...plain} fontSize={fs - 4} fill={MUTED}>{`${int(budget, lang)} ms`}</text>
      </g>
    </svg>
  );
};

/** S7: a fallback rule, versions to roll back to, and one feature code. */
export const FallbackPlan: React.FC<{
  width: number;
  lang: string;
  lat: Lat;
  budget: number;
  labels: { title: string; fallback: string; fallbackBody: string; versions: string; v1: string; v2: string; back: string;
    same: string; sameBody: string };
  t1?: number;
  t2?: number;
  t3?: number;
}> = ({ width, lang, lat, budget, labels, t1 = 1, t2 = 0, t3 = 0 }) => {
  const box = (y: number, h: number, c: string, t: number, children: React.ReactNode, k: string) => (
    <g key={k} opacity={clamp01(t * 2)}>
      <rect x={40} y={y} width={width - 80} height={h} rx={10} fill={withAlpha(c, 0.08)} stroke={c} />
      {children}
    </g>
  );
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {box(76, 160, PEACH, t1, (
        <>
          <text x={64} y={116} {...mono} fill={PEACH}>{fill(labels.fallback, { b: int(budget, lang) })}</text>
          {wrap(fill(labels.fallbackBody, { v: pct1(lat.overBudget, lang) }), 50).map((l, j) => (
            <text key={j} x={64} y={158 + j * 32} {...plain} fontSize={fs - 2} fill={colours.text.primary}>{l}</text>
          ))}
        </>
      ), "a")}
      {box(262, 180, DUSK, t2, (
        <>
          <text x={64} y={302} {...mono} fill={DUSK}>{labels.versions}</text>
          <rect x={80} y={330} width={220} height={56} rx={8} fill={withAlpha(LIME, 0.15)} stroke={LIME} />
          <text x={190} y={366} textAnchor="middle" {...mono} fill={LIME}>{labels.v1}</text>
          <text x={350} y={366} textAnchor="middle" {...mono} fill={FRAME}>→</text>
          <rect x={400} y={330} width={220} height={56} rx={8} fill={withAlpha(CORAL, 0.15)} stroke={CORAL} />
          <text x={510} y={366} textAnchor="middle" {...mono} fill={CORAL}>{labels.v2}</text>
          <text x={750} y={366} textAnchor="middle" {...mono} fontSize={fs - 2} fill={LIME} opacity={clamp01(t2 * 2 - 1)}>{labels.back}</text>
          <path d="M 510 392 Q 350 440 190 392" fill="none" stroke={LIME} strokeWidth={3} opacity={clamp01(t2 * 2 - 1)} />
        </>
      ), "b")}
      {box(468, 160, AQUA, t3, (
        <>
          <text x={64} y={508} {...mono} fill={AQUA}>{labels.same}</text>
          {wrap(labels.sameBody, 50).map((l, j) => (
            <text key={j} x={64} y={550 + j * 32} {...plain} fontSize={fs - 2} fill={colours.text.primary}>{l}</text>
          ))}
        </>
      ), "c")}
    </svg>
  );
};
