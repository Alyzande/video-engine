# Google Gemini TTS script — Cross-validation (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A gym wants to predict which of its two hundred and fifty members will renew their membership. |
| 2 | `s1.c2` | We hold back some members to test the model. But which ones? |
| 3 | `s2.c3` | Split the data at random, and the score depends on which members landed in the test set. |
| 4 | `s2.c4` | Five different splits give anywhere from seventy-three percent to ninety-three percent. One split can be lucky, or unlucky. |
| 5 | `s3.c5` | Cross-validation fixes this. Divide the data into five equal parts, called folds. |
| 6 | `s3.c6` | Train on four, test on the fifth. Then rotate, until every fold has been the test set once. |
| 7 | `s4.c7` | You get five scores instead of one. Their average, eighty-five percent, is a steadier estimate. |
| 8 | `s4.c8` | And their spread, plus or minus three percent, tells you how far to trust it. |
| 9 | `s5.c9` | It's also how we choose settings, like the k in k-nearest neighbours. |
| 10 | `s5.c10` | Try each value, cross-validate each one, and keep the best. Here, k equals twenty-five. |
| 11 | `s6.c11` | Before any of this, lock away a final test set. Use it only once, at the very end. |
| 12 | `s7.c12` | If one class is rare, use stratified folds, so each fold keeps the same mix. |
| 13 | `s7.c13` | For data over time, never shuffle. Train on the past and test on the future, or you'll leak, as we saw in data leakage. |
| 14 | `s8.c14` | The cost is time: five folds means training five models. |
| 15 | `s9.c15` | Recap: rotate the test set, average the scores, tune on folds, and keep a final test set locked away. |
| 16 | `s9.c16` | Follow for more machine learning, visualised. |
