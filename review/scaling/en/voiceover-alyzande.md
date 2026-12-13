# Voiceover script — Feature scaling (en) — Alyzande

Version 1 · 17 lines · 197 words · about 92 s of video.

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

- **K-means** — “kay-means”.
- **K** on its own — the letter “kay”.
- **Numbers** are written out below exactly as they should be read.

## Export

File → Export → Export as WAV, **signed 16-bit PCM**, mono. Name it:

`scaling-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Feature scaling

**1.** Here are forty used cars, by mileage and age.  <sub>`s1.c1`</sub>

⏸

**2.** Which car is most like this one: A, or B?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Miles drown out years

**3.** Many models measure similarity as distance.  <sub>`s2.c3`</sub>

⏸

**4.** But in raw units, a thousand miles counts a thousand times more than one year of age.  <sub>`s2.c4`</sub>

⏸

**5.** So mileage decides everything, and age is ignored.  <sub>`s2.c5`</sub>

⏸⏸

### Scene 3 · Put every column on one scale

**6.** Standardising fixes this: subtract each column's mean, then divide by its standard deviation.  <sub>`s3.c6`</sub>

⏸

**7.** Now one unit means one standard deviation, in every column.  <sub>`s3.c7`</sub>

⏸⏸

### Scene 4 · Now age counts

**8.** And the nearest car changes, because age finally counts.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · A rounder valley

**9.** Scaling helps training too. Unscaled, gradient descent zig-zags down a narrow valley.  <sub>`s5.c9`</sub>

⏸

**10.** Scaled, the valley is much rounder, and it gets there in five steps instead of eighty-eight.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · One extreme value

**11.** Another option, min-max scaling, squeezes each column between zero and one.  <sub>`s6.c11`</sub>

⏸

**12.** But one extreme value, like a taxi with three hundred and ten thousand miles, squashes everything else.  <sub>`s6.c12`</sub>

⏸⏸

### Scene 7 · Which models need scaling?

**13.** Models built on distances or gradients need scaling: K-means, nearest neighbours, PCA and neural networks.  <sub>`s7.c13`</sub>

⏸

**14.** Tree-based models don't. A split works the same in any units.  <sub>`s7.c14`</sub>

⏸⏸

### Scene 8 · Fit the scaler on training data

**15.** And fit the scaler on training data only, or the test set leaks in.  <sub>`s8.c15`</sub>

⏸⏸

### Scene 9 · Feature scaling in short

**16.** Recap: standardise for distance and gradient models, watch for extreme values, and fit on training data only.  <sub>`s9.c16`</sub>

⏸

**17.** Follow for more machine learning, visualised.  <sub>`s9.c17`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
