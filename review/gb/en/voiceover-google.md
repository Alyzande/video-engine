# Google Gemini TTS script — Gradient boosting (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Here's a household's daily electricity use over eighty days, against the outside temperature. |
| 2 | `s1.c2` | Can we predict tomorrow's use from the weather forecast? |
| 3 | `s2.c3` | Gradient boosting starts with the simplest guess: the average, eleven point zero kilowatt-hours, every day. |
| 4 | `s2.c4` | Then it looks at the errors: how far each day is from that guess. |
| 5 | `s3.c5` | The next model is a small decision tree, trained to predict those errors. |
| 6 | `s3.c6` | It learns, for example, that cold days use more than the average. |
| 7 | `s4.c7` | We add a small part of that tree's answer to the prediction. Here it's zero point one. This fraction is called the learning rate. |
| 8 | `s4.c8` | Small steps are safer: no single tree gets to dominate. |
| 9 | `s5.c9` | Then repeat. Each new tree learns the errors that are left, and the curve fits better and better. |
| 10 | `s5.c10` | After twenty-eight trees, the average error falls from two point two to zero point seven kilowatt-hours. |
| 11 | `s6.c11` | Keep going too long and it starts fitting noise. That's overfitting. |
| 12 | `s6.c12` | So we watch the error on validation data, and stop when it stops improving. This is called early stopping. |
| 13 | `s7.c13` | A random forest grows its trees independently and averages them. Boosting grows them one after another, each fixing the last one's mistakes. |
| 14 | `s8.c14` | Libraries like XGBoost and LightGBM make it fast, and it's often the strongest model for tables of data. |
| 15 | `s9.c15` | Recap: start with the average, fit a small tree to the errors, add a little of it, repeat, and stop before it overfits. |
| 16 | `s9.c16` | Follow for more machine learning, visualised. |
