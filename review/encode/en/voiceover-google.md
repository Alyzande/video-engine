# Google Gemini TTS script — Encoding categories (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A recruitment agency wants to predict the salary for three thousand job adverts. Most of the columns are words, not numbers: region, contract type, seniority. |
| 2 | `s1.c2` | Models need numbers. How do we turn categories into numbers? |
| 3 | `s2.c3` | The quick fix is to number them: North East is one London is two and so on. |
| 4 | `s2.c4` | But now the model thinks London sits between the North East and the North West, and that the South West is "bigger" than Wales. The numbers invent an order that isn't there. |
| 5 | `s3.c5` | Numbering is fine when the order is real. Junior, mid and senior can be one two and three. This is called ordinal encoding. |
| 6 | `s4.c6` | For categories with no order, give each one its own column: one if the advert is in that region, zero if not. This is one-hot encoding. |
| 7 | `s4.c7` | Now no region is "bigger" than another, and the model learns a separate effect for each one. |
| 8 | `s5.c8` | But job title has one hundred and nineteen different values. One-hot would add one hundred and nineteen columns, and rare titles have too few adverts to learn from. |
| 9 | `s5.c9` | One option is target encoding: replace each title with the average salary for that title. |
| 10 | `s6.c10` | Work out those averages from training data only, or the column leaks the answer. And pull rare titles towards the overall average: two adverts are not enough to trust. |
| 11 | `s7.c11` | And plan for categories you've never seen: a new job title next month needs a sensible default, such as the overall average. |
| 12 | `s8.c12` | Recap: number categories only when the order is real, one-hot encode the rest, use target encoding for many categories, fit it on training data, and plan for new ones. |
| 13 | `s8.c13` | Follow for more machine learning, visualised. |
