/** Numbers as they should be read aloud. */
const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
function under1000(n: number): string {
  const h = Math.floor(n / 100), r = n % 100;
  const rest = r === 0 ? "" : r < 20 ? ONES[r] : TENS[Math.floor(r / 10)] + (r % 10 ? "-" + ONES[r % 10] : "");
  if (!h) return rest || "zero";
  return ONES[h] + " hundred" + (rest ? " and " + rest : "");
}
export function numberWordsEnGB(s: string): string {
  const [i, d] = s.replace(/,/g, "").split(".");
  let n = parseInt(i, 10);
  const parts: string[] = [];
  if (n >= 1e6) { parts.push(under1000(Math.floor(n / 1e6)) + " million"); n %= 1e6; }
  if (n >= 1000) { parts.push(under1000(Math.floor(n / 1000)) + " thousand"); n %= 1000; }
  if (n || !parts.length) parts.push((parts.length && n < 100 ? "and " : "") + under1000(n));
  let words = parts.join(" ");
  if (d) words += " point " + d.split("").map((c) => ONES[+c]).join(" ");
  return words;
}

/** A decade such as 1950s → "nineteen fifties". */
function decadeEnGB(y: number): string {
  const tensWord = (n: number) => (n === 0 ? "hundreds" : TENS[Math.floor(n / 10)].replace(/y$/, "ies"));
  const hi = Math.floor(y / 100), lo = y % 100;
  if (hi === 20 && lo === 0) return "two thousands";
  if (lo === 10) return under1000(hi) + " tens";
  return under1000(hi) + " " + tensWord(lo);
}

// A number with thousands commas ("31,100") or none; a comma after the number is punctuation, not part of it.
const NUM = String.raw`(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?`;

/**
 * A line of narration as it should be read aloud (English): money ("£31,100" → "thirty-one thousand
 * one hundred pounds"; "£200K" → "two hundred K"), decades ("1950s" → "nineteen fifties"), percentages and plain numbers.
 * The voice drops symbols such as £ when they sit before a number written in words, so they are
 * spelled out here.
 */
export function speakEnGB(t: string): string {
  return t
    // House prices and similar round sums are written "£200K" and read "two hundred K".
    .replace(new RegExp(`£(${NUM})[kK]\\b`, "g"), (_, m) => numberWordsEnGB(m) + " K")
    .replace(new RegExp(`£(${NUM})`, "g"), (_, m) => {
      const [pounds, pence] = m.replace(/,/g, "").split(".");
      const p = numberWordsEnGB(pounds) + (pounds === "1" ? " pound" : " pounds");
      return pence && +pence ? `${p} ${numberWordsEnGB(String(+pence.padEnd(2, "0").slice(0, 2)))} pence` : p;
    })
    .replace(/\b(1[0-9]|20)(\d0)s\b/g, (m) => decadeEnGB(parseInt(m, 10)))
    .replace(new RegExp(`(${NUM})%`, "g"), (_, m) => numberWordsEnGB(m) + " percent")
    .replace(new RegExp(NUM, "g"), (m) => numberWordsEnGB(m));
}
