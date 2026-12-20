# Voiceover script — Sampling and the central limit theorem (en) — Alyzande

Version 1 · 9 lines · 293 words · about 126 s of video.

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

`sampling-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Sampling and the central limit theorem

**1.** A government department wants to publish how long licence applications take to process. It handled twenty-four thousand last year, but checking each case file properly takes time. Could a sample tell it enough?  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · Sampling

**2.** A sample is a smaller set drawn from the whole population. If it's drawn at random, every case has the same chance of being picked, so the sample's average is a fair estimate of the true one: here, seven point three days against a true eight point two.  <sub>`s2.c2`</sub>

⏸⏸

### Scene 3 · Many samples

**3.** Take another random sample of fifty, and you get a slightly different average. Repeat that a thousand times and plot all the averages. Something surprising happens.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · The central limit theorem

**4.** The processing times themselves are lopsided: most quick, a few very slow. But the averages of samples form a bell-shaped, normal curve, centred on the true average. That's the central limit theorem: averages of enough independent values are close to normally distributed, whatever the original shape.  <sub>`s4.c4`</sub>

⏸⏸

### Scene 5 · Sample size

**5.** Bigger samples give narrower curves. The spread of the averages, the standard error, shrinks with the square root of the sample size. Samples of two hundred give averages within about one point two days of the truth, ninety-five times in a hundred.  <sub>`s5.c5`</sub>

⏸⏸

### Scene 6 · Why it matters

**6.** This is why so much of statistics works. Confidence intervals, significance tests and A/B tests all rely on averages being roughly normal, even when the data isn't.  <sub>`s6.c6`</sub>

⏸⏸

### Scene 7 · Watch out

**7.** Watch out: the theorem needs independent values and large enough samples. An outage delays hundreds of cases together, and very heavy tails, like rare cases that take a year, need much bigger samples before the averages settle.  <sub>`s7.c7`</sub>

⏸⏸

### Scene 8 · Recap

**8.** Recap: a random sample gives a fair estimate. Averages of many samples form a normal curve, whatever the data's shape, and bigger samples make it narrower. Check that values are independent, and beware heavy tails.  <sub>`s8.c8`</sub>

⏸

**9.** Follow for more machine learning, visualised.  <sub>`s8.c9`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
