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

/** S1: the data a council holds, and the model it wants. */
export const CouncilData: React.FC<{
  width: number;
  lang: string;
  labels: { title: string; d1: string; d2: string; d3: string; d4: string; model: string; out: string; law: string };
  dataT?: number;
  modelT?: number;
  lawT?: number;
}> = ({ width, labels, dataT = 1, modelT = 0, lawT = 0 }) => {
  const src = [labels.d1, labels.d2, labels.d3, labels.d4];
  const cw = (width - 100) / 2;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {src.map((s, i) => {
        const x = 40 + (i % 2) * (cw + 20), y = 76 + Math.floor(i / 2) * 96;
        return (
          <g key={s} opacity={clamp01(dataT * 4 - i)}>
            <rect x={x} y={y} width={cw} height={80} rx={10} fill={withAlpha(AQUA, 0.08)} stroke={withAlpha(AQUA, 0.6)} />
            <text x={x + cw / 2} y={y + 49} textAnchor="middle" {...mono} fontSize={fs - 2} fill={AQUA}>{s}</text>
          </g>
        );
      })}
      <g opacity={clamp01(modelT * 2)}>
        <text x={width / 2} y={300} textAnchor="middle" {...mono} fill={FRAME}>▼</text>
        <rect x={width / 2 - 170} y={318} width={340} height={70} rx={12} fill={withAlpha(DUSK, 0.15)} stroke={DUSK} strokeWidth={3} />
        <text x={width / 2} y={362} textAnchor="middle" {...mono} fill={DUSK}>{labels.model}</text>
        <text x={width / 2} y={420} textAnchor="middle" {...mono} fill={FRAME}>▼</text>
        <text x={width / 2} y={462} textAnchor="middle" {...plain} fill={LIME}>{labels.out}</text>
      </g>
      <g opacity={clamp01(lawT * 2)}>
        <rect x={40} y={510} width={width - 80} height={110} rx={10} fill={withAlpha(PEACH, 0.08)} stroke={PEACH} />
        {wrap(labels.law, 46).map((l, j, a) => (
          <text key={j} x={width / 2} y={565 - ((a.length - 1) * 36) / 2 + 9 + j * 36} textAnchor="middle" {...mono} fontSize={fs - 2} fill={PEACH}>{l}</text>
        ))}
      </g>
    </svg>
  );
};

/** S2: a lawful basis and a clear purpose; other uses crossed out. */
export const PurposeCard: React.FC<{
  width: number;
  lang: string;
  labels: { title: string; purpose: string; purposeVal: string; basis: string; basisVal: string; not: string; n1: string; n2: string; n3: string };
  cardT?: number;
  notT?: number;
}> = ({ width, labels, cardT = 1, notT = 0 }) => {
  const nots = [labels.n1, labels.n2, labels.n3];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <g opacity={clamp01(cardT * 2)}>
        <rect x={40} y={76} width={width - 80} height={250} rx={12} fill={withAlpha(LIME, 0.08)} stroke={LIME} />
        <text x={70} y={124} {...plain} fontSize={fs - 2} fill={MUTED}>{labels.purpose}</text>
        <text x={70} y={166} {...mono} fill={colours.text.primary}>{labels.purposeVal}</text>
        <text x={70} y={232} {...plain} fontSize={fs - 2} fill={MUTED} opacity={clamp01(cardT * 2 - 1)}>{labels.basis}</text>
        <text x={70} y={274} {...mono} fill={LIME} opacity={clamp01(cardT * 2 - 1)}>{labels.basisVal}</text>
      </g>
      <g opacity={clamp01(notT * 2)}>
        <text x={40} y={384} {...plain} fontSize={fs - 2} fill={MUTED}>{labels.not}</text>
        {nots.map((n, i) => {
          const y = 404 + i * 76;
          const strike = clamp01(notT * 3 - i);
          return (
            <g key={n}>
              <rect x={40} y={y} width={width - 80} height={62} rx={8} fill={withAlpha(CORAL, 0.07)} stroke={withAlpha(CORAL, 0.5)} />
              <text x={70} y={y + 40} {...plain} fill={colours.text.primary} opacity={1 - 0.5 * strike}>{n}</text>
              <line x1={60} x2={60 + (width - 160) * strike} y1={y + 31} y2={y + 31} stroke={CORAL} strokeWidth={4} />
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/** S3: thirty fields down to eight; the score holds. */
export const MinimiseFields: React.FC<{
  width: number;
  lang: string;
  fields: string[];
  minimal: string[];
  aucAll: number;
  aucMin: number;
  labels: { title: string; all: string; min: string; score: string };
  cutT?: number;
  barsT?: number;
}> = ({ width, lang, fields, minimal, aucAll, aucMin, labels, cutT = 0, barsT = 0 }) => {
  const keep = new Set(minimal);
  const rows = Math.ceil(fields.length / 2), rh = 28, cw = (width - 80) / 2;
  const L = 300, R = width - 140;
  const bars: [string, number, string][] = [
    [fill(labels.all, { n: String(fields.length) }), aucAll, PEACH],
    [fill(labels.min, { n: String(minimal.length) }), aucMin, LIME],
  ];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {fields.map((f, i) => {
        const x = 40 + Math.floor(i / rows) * cw, y = 70 + (i % rows) * rh;
        const k = keep.has(f);
        return (
          <g key={f} opacity={k ? 1 : 1 - 0.8 * clamp01(cutT)}>
            <rect x={x + 4} y={y + 2} width={cw - 8} height={rh - 4} rx={4} fill={withAlpha(k ? LIME : AQUA, k ? 0.08 + 0.15 * clamp01(cutT) : 0.06)} />
            <text x={x + 16} y={y + 21} {...plain} fontSize={fs - 4} fill={k && cutT > 0 ? LIME : colours.text.primary}>{f}</text>
          </g>
        );
      })}
      <g opacity={clamp01(barsT * 2)}>
        <text x={40} y={526} {...plain} fontSize={fs - 3} fill={MUTED}>{labels.score}</text>
        {bars.map(([lab, v, c], i) => {
          const y = 546 + i * 54, w = (R - L) * ((v - 0.5) / 0.5) * clamp01(barsT * 1.5 - i * 0.3);
          return (
            <g key={lab}>
              <text x={40} y={y + 28} {...plain} fontSize={fs - 2} fill={c}>{lab}</text>
              <rect x={L} y={y + 6} width={Math.max(0, w)} height={32} rx={4} fill={c} />
              <text x={L + w + 12} y={y + 32} {...mono} fill={c}>{formatNumber(v, "fixed2", lang)}</text>
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/** S4: a Data Protection Impact Assessment, item by item. */
export const DpiaChecklist: React.FC<{
  width: number;
  lang: string;
  labels: { title: string; i1: string; i2: string; i3: string; i4: string; when: string };
  t?: number;
}> = ({ width, labels, t = 1 }) => {
  const items = [labels.i1, labels.i2, labels.i3, labels.i4];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <text x={width / 2} y={104} textAnchor="middle" {...plain} fontSize={fs - 2} fill={PEACH}>{labels.when}</text>
      {items.map((s, i) => {
        const y = 140 + i * 118, k = clamp01(t * items.length - i);
        return (
          <g key={s} opacity={clamp01(k * 3)}>
            <rect x={40} y={y} width={width - 80} height={100} rx={10} fill={withAlpha(DUSK, 0.08)} stroke={withAlpha(DUSK, 0.6)} />
            <rect x={70} y={y + 30} width={40} height={40} rx={6} fill="none" stroke={LIME} strokeWidth={3} />
            {k >= 1 && <text x={90} y={y + 63} textAnchor="middle" {...mono} fill={LIME}>✓</text>}
            {wrap(s, 40).map((l, j) => (
              <text key={j} x={136} y={y + (wrap(s, 40).length > 1 ? 44 : 58) + j * 32} {...plain} fill={colours.text.primary}>{l}</text>
            ))}
          </g>
        );
      })}
    </svg>
  );
};

/** S5: people are told; the model suggests and a person decides. */
export const HumanInLoop: React.FC<{
  width: number;
  lang: string;
  labels: { title: string; notice: string; noticeBody: string; model: string; list: string; officer: string; offer: string; rights: string };
  noticeT?: number;
  flowT?: number;
  rightsT?: number;
}> = ({ width, labels, noticeT = 1, flowT = 0, rightsT = 0 }) => {
  const steps: [string, string][] = [[labels.model, DUSK], [labels.list, AQUA], [labels.officer, LIME], [labels.offer, PEACH]];
  const bw = (width - 80 - 3 * 30) / 4;
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <g opacity={clamp01(noticeT * 2)}>
        <rect x={40} y={76} width={width - 80} height={170} rx={10} fill={withAlpha(AQUA, 0.07)} stroke={withAlpha(AQUA, 0.6)} />
        <text x={64} y={116} {...mono} fill={AQUA}>{labels.notice}</text>
        {wrap(labels.noticeBody, 50).map((l, j) => (
          <text key={j} x={64} y={156 + j * 32} {...plain} fontSize={fs - 2} fill={colours.text.primary}>{l}</text>
        ))}
      </g>
      {steps.map(([s, c], i) => {
        const x = 40 + i * (bw + 30), on = clamp01(flowT * steps.length - i);
        return (
          <g key={s} opacity={on}>
            <rect x={x} y={300} width={bw} height={150} rx={10} fill={withAlpha(c, i === 2 ? 0.2 : 0.08)} stroke={c} strokeWidth={i === 2 ? 4 : 2} />
            {wrap(s, 10).map((l, j) => (
              <text key={j} x={x + bw / 2} y={364 + j * 32} textAnchor="middle" {...mono} fontSize={fs - 2} fill={c}>{l}</text>
            ))}
            {i < 3 && <text x={x + bw + 15} y={384} textAnchor="middle" {...mono} fill={FRAME}>→</text>}
          </g>
        );
      })}
      <g opacity={clamp01(rightsT * 2)}>
        <rect x={40} y={500} width={width - 80} height={100} rx={10} fill={withAlpha(LIME, 0.1)} stroke={LIME} />
        {wrap(labels.rights, 46).map((l, j, a) => (
          <text key={j} x={width / 2} y={550 - ((a.length - 1) * 34) / 2 + 9 + j * 34} textAnchor="middle" {...mono} fontSize={fs - 2} fill={LIME}>{l}</text>
        ))}
      </g>
    </svg>
  );
};

/** S6: names swapped for codes; access limited; data deleted when done. */
export const PseudoTable: React.FC<{
  width: number;
  lang: string;
  labels: { title: string; name: string; code: string; n1: string; n2: string; n3: string; n4: string; access: string; delete: string };
  codeT?: number;
  accessT?: number;
  deleteT?: number;
}> = ({ width, labels, codeT = 0, accessT = 0, deleteT = 0 }) => {
  const names = [labels.n1, labels.n2, labels.n3, labels.n4];
  const codes = ["H-40712", "H-18355", "H-92046", "H-63581"];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      <text x={70} y={100} {...plain} fontSize={fs - 3} fill={MUTED}>{codeT > 0.5 ? labels.code : labels.name}</text>
      {names.map((n, i) => {
        const y = 116 + i * 56, k = clamp01(codeT * 4 - i);
        return (
          <g key={n}>
            <rect x={40} y={y} width={width - 80} height={46} rx={6} fill={withAlpha(k > 0.5 ? LIME : AQUA, 0.08)} stroke={withAlpha(k > 0.5 ? LIME : AQUA, 0.4)} />
            <text x={70} y={y + 31} {...plain} fill={colours.text.primary} opacity={1 - k}>{n}</text>
            <text x={70} y={y + 31} {...mono} fill={LIME} opacity={k}>{codes[i]}</text>
            {[0, 1, 2].map((b) => (
              <rect key={b} x={480 + b * 130} y={y + 16} width={100 - ((i + b) % 3) * 22} height={14} rx={4} fill="rgba(230,246,245,0.22)" />
            ))}
          </g>
        );
      })}
      <g opacity={clamp01(accessT * 2)}>
        <rect x={40} y={364} width={width - 80} height={110} rx={10} fill={withAlpha(DUSK, 0.08)} stroke={DUSK} />
        {wrap(labels.access, 46).map((l, j, a) => (
          <text key={j} x={70} y={419 - ((a.length - 1) * 34) / 2 + 9 + j * 34} {...mono} fontSize={fs - 2} fill={DUSK}>{l}</text>
        ))}
      </g>
      <g opacity={clamp01(deleteT * 2)}>
        <rect x={40} y={500} width={width - 80} height={110} rx={10} fill={withAlpha(PEACH, 0.08)} stroke={PEACH} />
        {wrap(labels.delete, 46).map((l, j, a) => (
          <text key={j} x={70} y={555 - ((a.length - 1) * 34) / 2 + 9 + j * 34} {...mono} fontSize={fs - 2} fill={PEACH}>{l}</text>
        ))}
      </g>
    </svg>
  );
};

/** S7: special category data, proxies, and where to check. */
export const SpecialCare: React.FC<{
  width: number;
  lang: string;
  labels: { title: string; f1: string; f2: string; f3: string; f4: string; special: string; proxy: string; check: string };
  fieldsT?: number;
  proxyT?: number;
  checkT?: number;
}> = ({ width, labels, fieldsT = 1, proxyT = 0, checkT = 0 }) => {
  const rows: [string, "s" | "p" | ""][] = [[labels.f1, "s"], [labels.f2, "s"], [labels.f3, "p"], [labels.f4, ""]];
  return (
    <svg width={width} height={720} style={{ position: "absolute", inset: 0 }}>
      <Title width={width} text={labels.title} />
      {rows.map(([f, kind], i) => {
        const y = 80 + i * 92;
        const t = kind === "s" ? clamp01(fieldsT * 2 - 0.5) : kind === "p" ? clamp01(proxyT * 2) : 0;
        const c = kind === "s" ? CORAL : kind === "p" ? PEACH : AQUA;
        return (
          <g key={f} opacity={clamp01(fieldsT * 3)}>
            <rect x={40} y={y} width={width - 80} height={76} rx={8} fill={withAlpha(c, 0.06 + 0.1 * t)} stroke={withAlpha(c, 0.35 + 0.6 * t)} />
            <text x={70} y={y + 48} {...mono} fill={colours.text.primary}>{f}</text>
            {kind && (
              <text x={width - 70} y={y + 48} textAnchor="end" {...plain} fontSize={fs - 3} fill={c} opacity={t}>
                {kind === "s" ? labels.special : labels.proxy}
              </text>
            )}
          </g>
        );
      })}
      <g opacity={clamp01(checkT * 2)}>
        <rect x={40} y={470} width={width - 80} height={150} rx={10} fill={withAlpha(LIME, 0.08)} stroke={LIME} />
        {wrap(labels.check, 44).map((l, j, a) => (
          <text key={j} x={width / 2} y={545 - ((a.length - 1) * 36) / 2 + 9 + j * 36} textAnchor="middle" {...mono} fontSize={fs - 2} fill={LIME}>{l}</text>
        ))}
      </g>
    </svg>
  );
};
