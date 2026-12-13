# Google Gemini TTS script — Overfitting and the bias–variance trade-off (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A café records its ice-cream sales and the temperature each day. |
| 2 | `s1.c2` | How complex should a model of this be? |
| 3 | `s2.c3` | A straight line is too simple. It misses the bend, on the training days and on new days alike. |
| 4 | `s2.c4` | That's underfitting, also called high bias. |
| 5 | `s3.c5` | A very flexible curve gets close to every training point. It's chasing the noise. |
| 6 | `s3.c6` | On new days it does worse. That's overfitting, also called high variance. |
| 7 | `s4.c7` | In between, a model captures the pattern and ignores the noise. |
| 8 | `s5.c8` | As a model gets more complex, its training error keeps falling. |
| 9 | `s5.c9` | But error on new days falls, then rises again. The best model sits at the bottom of the U. |
| 10 | `s6.c10` | Variance means the model changes a lot with the sample. Refit the flexible curve on new days, and it swings about. |
| 11 | `s6.c11` | The straight line barely moves, but it's wrong in the same way every time. That's bias. |
| 12 | `s7.c12` | To fix overfitting: get more data, use a simpler model, or add regularisation, which penalises extreme curves. |
| 13 | `s7.c13` | To fix underfitting: use a more flexible model, or give it better features. |
| 14 | `s8.c14` | With one hundred and fifty days instead of fifteen even the flexible curve calms down. |
| 15 | `s9.c15` | Recap: too simple means bias, too flexible means variance, and error on new data shows you where the balance lies. |
| 16 | `s9.c16` | Follow for more machine learning, visualised. |
