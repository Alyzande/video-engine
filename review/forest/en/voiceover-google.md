# Google Gemini TTS script — Random forests (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Here are three hundred flights, with the hour they left, the wind speed and how busy the airport was, and whether each one was delayed. |
| 2 | `s1.c2` | Can we predict which flights will be late? |
| 3 | `s2.c3` | A decision tree is a good start, but it's fragile. Change the data a little, and you can get a very different tree. |
| 4 | `s2.c4` | That's high variance, the same problem we saw in overfitting. |
| 5 | `s3.c5` | A random forest grows many trees, each on a different random sample of the rows, drawn with replacement. |
| 6 | `s3.c6` | This is called bootstrapping. Each sample leaves out about a third of the rows. |
| 7 | `s4.c7` | There's a second dose of randomness. At each split, a tree may only choose from a random few of the features. |
| 8 | `s4.c8` | That stops every tree from relying on the same strong feature, so the trees disagree in useful ways. |
| 9 | `s5.c9` | To predict, every tree votes. seventy-eight of one hundred trees say this flight will be delayed, so the forest says delayed. |
| 10 | `s5.c10` | For numbers, it averages the trees instead. |
| 11 | `s6.c11` | Each tree makes its own mistakes, and averaging cancels many of them out. One tree gets seventy-six percent of new flights right. The forest gets eighty-two percent. |
| 12 | `s6.c12` | Adding more trees doesn't cause overfitting. The accuracy just levels off. |
| 13 | `s7.c13` | The rows each tree never saw give a free test score, called the out-of-bag estimate. Here it's eighty percent, close to the real test score. |
| 14 | `s8.c14` | The cost: you lose the single readable tree. A forest is harder to explain, and slower to run. |
| 15 | `s9.c15` | Recap: random rows, random features, many trees, one vote. |
| 16 | `s9.c16` | Follow for more machine learning, visualised. |
