# Google Gemini TTS script — Regression metrics: MAE, RMSE, R² (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A removals firm predicts how many hours each house move will take, so it can quote a price and plan its crews. It has two models. Which one is better? You need a single number for how wrong each one is. |
| 2 | `s2.c2` | Start with the errors: actual hours minus predicted, for every job. Some are too high, some too low. Just averaging them is no use: they cancel out. Model A's average error is just two minutes. |
| 3 | `s3.c3` | So ignore the sign. The mean absolute error, or MAE, is the average size of the errors. Model A is out by thirty-seven minutes on average. It's in the same units as the thing you're predicting, so it's easy to explain. |
| 4 | `s4.c4` | The root mean squared error, or RMSE, squares each error before averaging, then takes the square root. Squaring makes big misses count much more. Model B is usually closer, with an MAE of twenty-nine minutes, but seven moves overran by hours, so its RMSE is seventy minutes, against forty-eight for model A. |
| 5 | `s5.c5` | Managers often want a percentage. The mean absolute percentage error, or MAPE, is the average miss as a share of the actual: model A is out by twelve percent. But small jobs weigh heavily: an hour over on a two-hour job counts as fifty percent. |
| 6 | `s5.c6` | R squared compares the model with always guessing the average. It's the share of the variation the model explains: one is perfect, zero is no better than the average. Model A scores zero point eight eight. |
| 7 | `s6.c7` | So which model wins? It depends on what a miss costs. Here, overruns mean overtime and late keys, so big misses hurt most. The firm picks model A, the one with the lower RMSE. |
| 8 | `s7.c8` | Watch out: R squared can look impressive just because jobs vary a lot. Report the error in real units, and compare with a simple baseline: always guessing the average is out by one hundred and seven minutes. And plot the errors: model A underestimates eight of the ten biggest moves. |
| 9 | `s8.c9` | Recap: MAE is the average miss, RMSE punishes big misses, MAPE gives a percentage, and R squared compares with guessing the average. Choose by what a miss costs, and look at the errors. |
| 10 | `s8.c10` | Follow for more machine learning, visualised. |
