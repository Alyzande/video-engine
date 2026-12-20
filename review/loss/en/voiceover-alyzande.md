# Voiceover script — Loss functions (en) — Alyzande

Version 1 · 9 lines · 316 words · about 135 s of video.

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

`loss-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Loss functions

**1.** A florist uses a model to decide how many bouquets to make each day before Valentine's Day. But what counts as a good forecast? That depends on how you score its mistakes. That score is the loss function.  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · A penalty for each mistake

**2.** A loss function turns each mistake into a single number, a penalty. Training means adjusting the model to make the average penalty as small as possible. Change the loss, and you change what the model learns.  <sub>`s2.c2`</sub>

⏸⏸

### Scene 3 · Squared error

**3.** The most common choice is squared error. Square each mistake, then average. Big mistakes count far more: missing by twenty costs a hundred times more than missing by two. Minimising it gives you the mean.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · Absolute error

**4.** Absolute error just takes the size of each mistake. It's gentler on big misses, so one unusual day, like a huge wedding order, pulls the forecast less: sixty-one bouquets with squared error, fifty-five with absolute error. Minimising it gives you the median.  <sub>`s4.c4`</sub>

⏸⏸

### Scene 5 · When mistakes aren't equal

**5.** But for the florist, mistakes aren't equal. An unsold bouquet wastes eight pounds of flowers; a missed sale loses twenty-four pounds of profit. A loss that charges more for running out pushes the forecast up, to sixty-six bouquets a day, and cuts the cost of mistakes by twelve percent compared with squared error.  <sub>`s5.c5`</sub>

⏸⏸

### Scene 6 · Log loss

**6.** For yes-or-no predictions, the usual choice is log loss. It rewards confident right answers, and punishes confident wrong ones hard: saying ninety-nine percent sure and being wrong costs far more than saying sixty percent.  <sub>`s6.c6`</sub>

⏸⏸

### Scene 7 · A choice, not a law

**7.** Watch out: the loss you train on is a choice, not a law. If it doesn't match what mistakes really cost, the model can score well and still make bad decisions. Pick it from the problem, not out of habit.  <sub>`s7.c7`</sub>

⏸⏸

### Scene 8 · Recap

**8.** Recap: a loss function scores mistakes, and training minimises it. Squared error punishes big misses and aims for the mean; absolute error aims for the median. When mistakes cost different amounts, choose a loss that says so.  <sub>`s8.c8`</sub>

⏸

**9.** Follow for more machine learning, visualised.  <sub>`s8.c9`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
