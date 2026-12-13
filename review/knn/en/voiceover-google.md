# Google Gemini TTS script — k-nearest neighbours (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Here are forty songs from a streaming app, by tempo and energy, each in a workout or a chill playlist. |
| 2 | `s1.c2` | A new song arrives. Which playlist should it go in? |
| 3 | `s2.c3` | k-nearest neighbours has a simple answer: find the five songs closest to it, and let them vote. |
| 4 | `s2.c4` | four of the five are workout songs. So the new song joins the workout playlist. |
| 5 | `s3.c5` | There's no training step. The model just remembers every example, and does all its work when a question arrives. |
| 6 | `s4.c6` | Closeness is measured by distance, so scale your features first. |
| 7 | `s4.c7` | In raw units, tempo swamps energy, and the neighbours are the wrong songs. We covered this in feature scaling. |
| 8 | `s5.c8` | The choice of k matters. With k equals one, every song counts, even odd ones, and the border is jagged. That's overfitting. |
| 9 | `s5.c9` | With a very large k, the border is too smooth and misses real detail. That's underfitting. |
| 10 | `s5.c10` | Pick an odd k for two classes to avoid ties, and choose its value with cross-validation, coming up in this series. |
| 11 | `s6.c11` | It can predict numbers too. Average the neighbours' ratings, and the new song is predicted three point eight stars. |
| 12 | `s7.c12` | The catch: each prediction measures the distance to every stored example. With millions of songs, that's slow without clever indexing. |
| 13 | `s8.c13` | You'll find the idea behind "more like this" recommendations, and in filling in missing values from similar rows. |
| 14 | `s9.c14` | Recap: remember the examples, scale the features, find the k nearest, and let them vote. |
| 15 | `s9.c15` | Follow for more machine learning, visualised. |
