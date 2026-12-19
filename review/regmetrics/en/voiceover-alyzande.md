# Voiceover script — Regression metrics: MAE, RMSE, R² (en) — Alyzande

Version 1 · 10 lines · 366 words · about 154 s of video.

## Before you press record

1. **Audacity settings:** Project Rate **48000 Hz**, recording channels **1 (Mono)**. Input level so your loudest words peak around **−12 dB** (the meter should never hit 0).
2. Quiet room, phone on silent, a glass of water. Soft furnishings help.
3. Microphone about a hand-span (15–20 cm) from your mouth, slightly off to the side.
4. Press record, then stay silent for **3 seconds** (room tone — the tool uses it to measure background noise).

## How to read it

- Read in **one take**, top to bottom, at a relaxed teaching pace.
- **⏸** means pause: **count two in your head** (about 1.5 s). The splitting tool cuts the recording at these pauses, so please don't skip them — and try not to pause that long mid-line.
- **⏸⏸** between scenes: pause a little longer (count three).
- **Mistake?** Stop, pause (count three), and say the **whole line again** from its start. Keep going. You can either delete the bad attempt in Audacity afterwards, or leave it and tell me the line number; I'll cut it out.
- Commas are breaths, not pauses.
- End with 3 seconds of silence, then stop.

## Pronunciation

- **Numbers** are written out below exactly as they should be read.

## Export

File → Export → Export as WAV, **signed 16-bit PCM**, mono. Name it:

`regmetrics-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Regression metrics: MAE, RMSE, R²

**1.** A removals firm predicts how many hours each house move will take, so it can quote a price and plan its crews. It has two models. Which one is better? You need a single number for how wrong each one is.  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · Start with the errors

**2.** Start with the errors: actual hours minus predicted, for every job. Some are too high, some too low. Just averaging them is no use: they cancel out. Model A's average error is just two minutes.  <sub>`s2.c2`</sub>

⏸⏸

### Scene 3 · Mean absolute error

**3.** So ignore the sign. The mean absolute error, or MAE, is the average size of the errors. Model A is out by thirty-seven minutes on average. It's in the same units as the thing you're predicting, so it's easy to explain.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · Root mean squared error

**4.** The root mean squared error, or RMSE, squares each error before averaging, then takes the square root. Squaring makes big misses count much more. Model B is usually closer, with an MAE of twenty-nine minutes, but seven moves overran by hours, so its RMSE is seventy minutes, against forty-eight for model A.  <sub>`s4.c4`</sub>

⏸⏸

### Scene 5 · Percentages and R²

**5.** Managers often want a percentage. The mean absolute percentage error, or MAPE, is the average miss as a share of the actual: model A is out by twelve percent. But small jobs weigh heavily: an hour over on a two-hour job counts as fifty percent.  <sub>`s5.c5`</sub>

⏸

**6.** R squared compares the model with always guessing the average. It's the share of the variation the model explains: one is perfect, zero is no better than the average. Model A scores zero point eight eight.  <sub>`s5.c6`</sub>

⏸⏸

### Scene 6 · Pick by what a miss costs

**7.** So which model wins? It depends on what a miss costs. Here, overruns mean overtime and late keys, so big misses hurt most. The firm picks model A, the one with the lower RMSE.  <sub>`s6.c7`</sub>

⏸⏸

### Scene 7 · Look at the errors

**8.** Watch out: R squared can look impressive just because jobs vary a lot. Report the error in real units, and compare with a simple baseline: always guessing the average is out by one hundred and seven minutes. And plot the errors: model A underestimates eight of the ten biggest moves.  <sub>`s7.c8`</sub>

⏸⏸

### Scene 8 · Recap

**9.** Recap: MAE is the average miss, RMSE punishes big misses, MAPE gives a percentage, and R squared compares with guessing the average. Choose by what a miss costs, and look at the errors.  <sub>`s8.c9`</sub>

⏸

**10.** Follow for more machine learning, visualised.  <sub>`s8.c10`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
