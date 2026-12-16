# Voiceover script — Cross-validation (en) — Alyzande

Version 1 · 16 lines · 235 words · about 107 s of video.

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

`cv-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Cross-validation

**1.** A gym wants to predict which of its two hundred and fifty members will renew their membership.  <sub>`s1.c1`</sub>

⏸

**2.** We hold back some members to test the model. But which ones?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · One split is luck

**3.** Split the data at random, and the score depends on which members landed in the test set.  <sub>`s2.c3`</sub>

⏸

**4.** Five different splits give anywhere from seventy-three percent to ninety-three percent. One split can be lucky, or unlucky.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Every fold takes a turn

**5.** Cross-validation fixes this. Divide the data into five equal parts, called folds.  <sub>`s3.c5`</sub>

⏸

**6.** Train on four, test on the fifth. Then rotate, until every fold has been the test set once.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Five scores, not one

**7.** You get five scores instead of one. Their average, eighty-five percent, is a steadier estimate.  <sub>`s4.c7`</sub>

⏸

**8.** And their spread, plus or minus three percent, tells you how far to trust it.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Choose settings on folds

**9.** It's also how we choose settings, like the k in k-nearest neighbours.  <sub>`s5.c9`</sub>

⏸

**10.** Try each value, cross-validate each one, and keep the best. Here, k equals twenty-five.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · Lock the test set away

**11.** Before any of this, lock away a final test set. Use it only once, at the very end.  <sub>`s6.c11`</sub>

⏸⏸

### Scene 7 · Rare classes and time

**12.** If one class is rare, use stratified folds, so each fold keeps the same mix.  <sub>`s7.c12`</sub>

⏸

**13.** For data over time, never shuffle. Train on the past and test on the future, or you'll leak, as we saw in data leakage.  <sub>`s7.c13`</sub>

⏸⏸

### Scene 8 · Five folds, five models

**14.** The cost is time: five folds means training five models.  <sub>`s8.c14`</sub>

⏸⏸

### Scene 9 · Cross-validation in short

**15.** Recap: rotate the test set, average the scores, tune on folds, and keep a final test set locked away.  <sub>`s9.c15`</sub>

⏸

**16.** Follow for more machine learning, visualised.  <sub>`s9.c16`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
