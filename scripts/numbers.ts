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
  let words = "";
  if (n >= 1000) { words = under1000(Math.floor(n / 1000)) + " thousand"; n %= 1000; if (n) words += (n < 100 ? " and " : " ") + under1000(n); }
  else words = under1000(n);
  if (d) words += " point " + d.split("").map((c) => ONES[+c]).join(" ");
  return words;
}
