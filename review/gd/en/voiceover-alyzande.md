# Voiceover script — Gradient Descent (en) — Alyzande

Version 1 · 19 lines · 215 words · about 98 s of video.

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

`gd-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Gradient Descent

**1.** Linear regression has a formula for the best line.  <sub>`s1.c1`</sub>

⏸

**2.** Most models don't. So how do they learn?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Error forms a valley

**3.** Plot the error for every possible slope, and you get a valley.  <sub>`s2.c3`</sub>

⏸

**4.** The best slope is at the bottom.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Feel the slope

**5.** Start anywhere. You can't see the whole valley, but you can feel which way is downhill.  <sub>`s3.c5`</sub>

⏸

**6.** That steepness is the gradient.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Step downhill

**7.** Take a step downhill, in proportion to the gradient. Then measure again.  <sub>`s4.c7`</sub>

⏸

**8.** Near the bottom the ground flattens, so the steps get smaller on their own.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · How big a step?

**9.** The step size is set by the learning rate.  <sub>`s5.c9`</sub>

⏸

**10.** Too small, and it takes forever. Too large, and it overshoots and can fly off.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · The valley becomes a bowl

**11.** With two settings, the valley becomes a bowl, and the path heads for the lowest point.  <sub>`s6.c11`</sub>

⏸

**12.** After thirty-two steps, its slope is within zero point zero one pounds per square metre of the exact answer from the formula.  <sub>`s6.c12`</sub>

⏸⏸

### Scene 7 · Scale your features

**13.** If one feature is measured in much bigger units than the other, the bowl gets stretched and the path zigzags.  <sub>`s7.c13`</sub>

⏸

**14.** Scale your features, and it heads straight down.  <sub>`s7.c14`</sub>

⏸⏸

### Scene 8 · Mini-batches

**15.** With millions of rows, models estimate the gradient from a small random batch.  <sub>`s8.c15`</sub>

⏸

**16.** Each step is a bit noisy, but much cheaper.  <sub>`s8.c16`</sub>

⏸⏸

### Scene 9 · Gradient descent in short

**17.** Recap: measure the gradient, step downhill, repeat.  <sub>`s9.c17`</sub>

⏸

**18.** Choose the learning rate with care, and scale your features.  <sub>`s9.c18`</sub>

⏸

**19.** Follow for more machine learning, visualised.  <sub>`s9.c19`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
