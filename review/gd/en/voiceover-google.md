# Google Gemini TTS script — Gradient Descent (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Linear regression has a formula for the best line. |
| 2 | `s1.c2` | Most models don't. So how do they learn? |
| 3 | `s2.c3` | Plot the error for every possible slope, and you get a valley. |
| 4 | `s2.c4` | The best slope is at the bottom. |
| 5 | `s3.c5` | Start anywhere. You can't see the whole valley, but you can feel which way is downhill. |
| 6 | `s3.c6` | That steepness is the gradient. |
| 7 | `s4.c7` | Take a step downhill, in proportion to the gradient. Then measure again. |
| 8 | `s4.c8` | Near the bottom the ground flattens, so the steps get smaller on their own. |
| 9 | `s5.c9` | The step size is set by the learning rate. |
| 10 | `s5.c10` | Too small, and it takes forever. Too large, and it overshoots and can fly off. |
| 11 | `s6.c11` | With two settings, the valley becomes a bowl, and the path heads for the lowest point. |
| 12 | `s6.c12` | After thirty-two steps, its slope is within zero point zero one pounds per square metre of the exact answer from the formula. |
| 13 | `s7.c13` | If one feature is measured in much bigger units than the other, the bowl gets stretched and the path zigzags. |
| 14 | `s7.c14` | Scale your features, and it heads straight down. |
| 15 | `s8.c15` | With millions of rows, models estimate the gradient from a small random batch. |
| 16 | `s8.c16` | Each step is a bit noisy, but much cheaper. |
| 17 | `s9.c17` | Recap: measure the gradient, step downhill, repeat. |
| 18 | `s9.c18` | Choose the learning rate with care, and scale your features. |
| 19 | `s9.c19` | Follow for more machine learning, visualised. |
