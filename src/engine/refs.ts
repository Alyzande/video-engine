/** Resolution of "$data:" and "$t:" references, and number formatting by locale. */
import type { Strings } from "./schema";

export type DataBag = Record<string, unknown>;

export class RefError extends Error {}

export function getPath(root: unknown, path: string): unknown {
  // Supports a.b[2].c and a.b.2.c
  const parts = path.replace(/\[(\d+)\]/g, ".$1").split(".").filter(Boolean);
  let cur: unknown = root;
  for (const p of parts) {
    if (cur === null || cur === undefined) return undefined;
    if (p === "length" && Array.isArray(cur)) return cur.length;
    if (p === "last" && Array.isArray(cur)) {
      cur = cur[cur.length - 1];
      continue;
    }
    cur = (cur as Record<string, unknown>)[p];
  }
  return cur;
}

export function resolveRef(value: unknown, data: DataBag, strings: Strings, where = ""): unknown {
  if (typeof value === "string") {
    if (value.startsWith("$data:")) {
      const v = getPath(data, value.slice(6));
      if (v === undefined) throw new RefError(`${where}: missing data ${value}`);
      return v;
    }
    if (value.startsWith("$t:")) {
      const key = value.slice(3);
      const v = strings[key];
      if (v === undefined) throw new RefError(`${where}: missing text key "${key}"`);
      return v;
    }
    return value;
  }
  if (Array.isArray(value)) return value.map((v, i) => resolveRef(v, data, strings, `${where}[${i}]`));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolveRef(v, data, strings, `${where}.${k}`)]));
  }
  return value;
}

export const LOCALES: Record<string, string> = { en: "en-GB", fr: "fr-FR", de: "de-DE", ru: "ru-RU" };

export function formatNumber(v: number, format: string, lang: string): string {
  const locale = LOCALES[lang] ?? lang;
  switch (format) {
    case "int":
      return Math.round(v).toLocaleString(locale);
    case "fixed2":
      return v.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    case "percent0":
      return (v * 100).toLocaleString(locale, { maximumFractionDigits: 0 }) + (lang === "fr" || lang === "de" || lang === "ru" ? "\u00a0%" : "%");
    case "percent1":
      return (v * 100).toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + (lang === "fr" || lang === "de" || lang === "ru" ? "\u00a0%" : "%");
    case "fixed1":
    default:
      return v.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  }
}

/** Replace {name} placeholders. Unknown placeholders throw, so typos are caught. */
export function fillPlaceholders(text: string, values: Record<string, string>, where = ""): string {
  return text.replace(/\{(\w+)\}/g, (_, name) => {
    if (!(name in values)) throw new RefError(`${where}: no value for placeholder {${name}}`);
    return values[name];
  });
}
