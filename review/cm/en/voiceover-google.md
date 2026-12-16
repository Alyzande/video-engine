# Google Gemini TTS script — Confusion matrix (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A wildlife charity's camera traps take thousands of photos a night. A model labels each one: fox, badger, hedgehog, or empty. |
| 2 | `s1.c2` | It's ninety-five percent accurate. Sounds great. But which mistakes is it making? |
| 3 | `s2.c3` | A confusion matrix sorts every prediction into a grid. Each row is the true answer, each column is the model's guess. |
| 4 | `s2.c4` | Correct answers land on the diagonal. Everything off the diagonal is a mistake. |
| 5 | `s3.c5` | Now you can see exactly which mix-ups happen. eleven badgers were called hedgehogs: both are small, low and grey at night. |
| 6 | `s3.c6` | Read along a row for recall: of all the real badgers, only sixty percent were found. |
| 7 | `s3.c7` | Read down a column for precision: of everything called a hedgehog, forty-five percent really were. |
| 8 | `s4.c8` | Here's the trap. ninety percent of the photos are empty. |
| 9 | `s4.c9` | A useless model that always says "empty" scores ninety percent accurate, and never finds a single animal. |
| 10 | `s5.c10` | Its confusion matrix gives it away: one full column, and zero recall for every animal. |
| 11 | `s5.c11` | So when one class dominates, look at the matrix, not just the accuracy. |
| 12 | `s6.c12` | With rare classes, show each row as percentages. Then a rare animal's mistakes are as easy to see as a common one's. |
| 13 | `s7.c13` | The matrix tells you where to improve: here, more night-time photos of badgers and hedgehogs. |
| 14 | `s7.c14` | And it lets you weigh mistakes by their cost, as we did in precision and recall. |
| 15 | `s8.c15` | Recap: rows are the truth, columns are the guesses, the diagonal is correct, and accuracy can hide a useless model. |
| 16 | `s8.c16` | Follow for more machine learning, visualised. |
