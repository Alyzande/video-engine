# Google Gemini TTS script — Logistic regression (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Here are one hundred shots at goal, and whether each one went in. |
| 2 | `s1.c2` | Can we predict the chance a shot scores, from how far out it was taken? |
| 3 | `s2.c3` | A straight line doesn't work. Far out, it predicts a chance below zero, which is impossible. |
| 4 | `s3.c4` | Logistic regression bends the line into an S-shaped curve that always stays between zero and one. |
| 5 | `s3.c5` | The curve is called the sigmoid. |
| 6 | `s4.c6` | Read it like this: a shot from eight metres scores about sixty-five percent of the time. |
| 7 | `s5.c7` | Training adjusts the curve to give high chances to the shots that scored, and low chances to the misses. |
| 8 | `s5.c8` | Confident wrong answers are punished hardest. This penalty is called log loss. |
| 9 | `s6.c9` | Inside, it's still a straight line, a weighted sum of the inputs. The sigmoid squeezes it into a probability. |
| 10 | `s6.c10` | Each extra metre multiplies the odds of scoring by zero point eight three. |
| 11 | `s7.c11` | To make a yes-or-no call, pick a cut-off. At fifty percent, shots from inside eleven point two metres are predicted goals. |
| 12 | `s7.c12` | Choose the cut-off the way we did for precision and recall: by the cost of each mistake. |
| 13 | `s8.c13` | With two inputs, like distance and angle, the boundary between goals and misses becomes a straight line. |
| 14 | `s8.c14` | That's why logistic regression is called a linear classifier. |
| 15 | `s9.c15` | It's the idea behind expected goals in football, and it's used to score loan applications, because its weights are easy to explain. |
| 16 | `s10.c16` | Recap: a straight line inside, a sigmoid outside, trained with log loss, and a cut-off to decide. |
| 17 | `s10.c17` | Follow for more machine learning, visualised. |
