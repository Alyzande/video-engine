# Google Gemini TTS script — Train/test splits and data leakage (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A model scores ninety-nine percent in testing, then fails in the real world. |
| 2 | `s1.c2` | What went wrong? |
| 3 | `s2.c3` | A model must be judged on data it has never seen. |
| 4 | `s2.c4` | So before training, set aside a test set, and don't touch it. |
| 5 | `s3.c5` | A model can fit its training data perfectly, and still fail on new data. |
| 6 | `s3.c6` | The test set is how you find out. |
| 7 | `s4.c7` | Data leakage is when information from the test set, or from the future, sneaks into training. |
| 8 | `s4.c8` | The model looks brilliant, because it has seen the answers. |
| 9 | `s5.c9` | A common leak: scaling, or filling gaps, using statistics from all the data, test set included. |
| 10 | `s5.c10` | Fit those steps on the training data only, then apply them to the test data. |
| 11 | `s6.c11` | With time series, a random split lets the model learn from the future. |
| 12 | `s6.c12` | Split by date instead: train on the past, test on what came after. |
| 13 | `s7.c13` | Sometimes a feature only exists because of the outcome, like the date an account closed, when you're predicting who leaves. |
| 14 | `s7.c14` | Ask of every feature: would I really know this at the moment of prediction? |
| 15 | `s8.c15` | Tune your model on a separate validation set, and touch the test set once, at the end. |
| 16 | `s9.c16` | Recap: split first, fit preprocessing on training data only, split time by date, and question every feature. |
| 17 | `s9.c17` | Follow for more machine learning, visualised. |
