import React from "react";
import { withAlpha } from "../../animation";
import { colours, fonts, series, type } from "../../design/tokens";
import { formatNumber } from "../../engine/refs";
import { clamp01 } from "./scale";

export type TreeNode = {
  id: number; n: number; late: number; depth: number; path: readonly string[]; leaf: boolean;
  feature?: number; threshold?: number; left?: number; right?: number; predict?: number;
};

/**
 * A binary tree, top-down. Questions read "feature > threshold?" (the right branch is "yes", as in
 * scikit-learn, where x ≤ t goes left). `grow` reveals levels (1 = root ... depth+1 = leaves);
 * `path` lights up one route from the root with `pathT`.
 */
export const TreeDiagram: React.FC<{
  width: number;
  height: number;
  nodes: readonly TreeNode[];
  features: readonly { name: string; unit?: string; whole?: boolean }[];
  classes: readonly string[];
  yes?: string;
  no?: string;
  grow?: number;
  path?: readonly string[];
  pathT?: number;
  lang?: string;
}> = ({ width, height, nodes, features, classes, yes = "yes", no = "no", grow = 99, path = [], pathT = 0, lang = "en" }) => {
  const maxDepth = Math.max(...nodes.map((n) => n.depth));
  const levelH = (height - 70) / Math.max(1, maxDepth);
  const pos = (n: TreeNode) => {
    // x from the path: each level halves the span.
    let lo = 0, hi = width;
    for (const step of n.path) {
      const mid = (lo + hi) / 2;
      if (step === "L") hi = mid; else lo = mid;
    }
    return { x: (lo + hi) / 2, y: 36 + n.depth * levelH };
  };
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const onPath = (n: TreeNode) => pathT > 0 && n.path.length <= path.length && n.path.every((p, i) => p === path[i]);
  const question = (n: TreeNode) => {
    const f = features[n.feature ?? 0];
    const t = f.whole ? Math.floor(n.threshold ?? 0) : (n.threshold ?? 0);
    return `${f.name} > ${formatNumber(t, f.whole ? "int" : "fixed1", lang)}${f.unit ? " " + f.unit : ""}?`;
  };
  const boxW = Math.min(300, width / Math.pow(2, maxDepth) - 14);
  const fs = type.hud - 6;
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      {nodes.filter((n) => !n.leaf).map((n) => {
        const a = pos(n);
        return ([["L", n.left], ["R", n.right]] as const).map(([side, cid]) => {
          const c = byId.get(cid!)!;
          const t = clamp01(grow - c.depth);
          if (t <= 0) return null;
          const b = pos(c);
          const lit = onPath(c) ? pathT : 0;
          const mx = a.x + (b.x - a.x) * 0.5;
          const my = a.y + (b.y - a.y) * 0.5;
          return (
            <g key={`${n.id}${side}`} opacity={t}>
              <line x1={a.x} y1={a.y + 22} x2={a.x + (b.x - a.x) * t} y2={a.y + 22 + (b.y - 22 - a.y - 22) * t}
                stroke={lit ? colours.accent.signal : "rgba(230,246,245,0.4)"} strokeWidth={lit ? 5 : 2.5} />
              <text x={mx + (side === "L" ? -14 : 14)} y={my + 4} textAnchor={side === "L" ? "end" : "start"} fill={lit ? colours.accent.signal : colours.text.muted}
                fontFamily={fonts.mono} fontSize={fs - 2}>{side === "L" ? no : yes}</text>
            </g>
          );
        });
      })}
      {nodes.map((n) => {
        const t = clamp01(grow - n.depth);
        if (t <= 0) return null;
        const p = pos(n);
        const lit = onPath(n) ? pathT : 0;
        const leafCls = n.predict ?? 0;
        const c = n.leaf ? (leafCls === 1 ? series[1].colour : series[0].colour) : colours.text.primary;
        // A leaf shows how many of its deliveries belong to the class it predicts.
        const label = n.leaf ? `${classes[leafCls]} ${leafCls === 1 ? n.late : n.n - n.late}/${n.n}` : question(n);
        const w = n.leaf ? boxW : Math.min(width - 20, Math.max(boxW, label.length * fs * 0.62 + 30));
        return (
          <g key={n.id} opacity={t} transform={`translate(0 ${(1 - t) * -8})`}>
            <rect x={p.x - w / 2} y={p.y - 22} width={w} height={48} rx={12} fill={n.leaf ? withAlpha(c, 0.14) : "rgba(6,26,28,0.94)"}
              stroke={lit ? colours.accent.signal : withAlpha(c, 0.7)} strokeWidth={lit ? 4 : 2} />
            <text x={p.x} y={p.y + 10} textAnchor="middle" fill={n.leaf ? c : colours.text.primary} fontFamily={fonts.mono} fontWeight={700} fontSize={fs}>
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
