# Google Gemini TTS script — Decision Trees (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Here are one hundred and twenty parcel deliveries. Some arrived on time, some were late. |
| 2 | `s1.c2` | Can we find simple rules that tell them apart? |
| 3 | `s2.c3` | A decision tree asks one yes-or-no question at a time. |
| 4 | `s2.c4` | It tries every possible cut, and keeps the one that best separates the groups. |
| 5 | `s3.c5` | "Best" means the groups on each side are as pure as possible. |
| 6 | `s3.c6` | A common measure is Gini impurity: zero means one colour only. |
| 7 | `s4.c7` | Then it repeats on each side, asking a new question. |
| 8 | `s4.c8` | Each answer adds a branch, and the plot becomes a set of rectangles. |
| 9 | `s5.c9` | To predict, follow the questions from the top. |
| 10 | `s5.c10` | More than thirty point three kilometres, and more than thirty-five stops? Likely to be late. |
| 11 | `s6.c11` | Keep splitting, and the tree can carve a box for every single delivery. |
| 12 | `s6.c12` | It scores one hundred percent on the data it learned from, and only seventy-eight percent on new deliveries. |
| 13 | `s6.c13` | That's overfitting: it memorised the noise. |
| 14 | `s7.c14` | Limit the depth, or require a minimum number of deliveries per leaf. |
| 15 | `s7.c15` | Here, a depth of two works best on new data. |
| 16 | `s8.c16` | Trees are easy to explain, and need no feature scaling. |
| 17 | `s8.c17` | But a single tree is unstable: small changes in the data can change it a lot. Forests fix that, in another video. |
| 18 | `s9.c18` | Recap: ask the question that best separates the groups, repeat, and stop before it memorises. |
| 19 | `s9.c19` | Follow for more machine learning, visualised. |
