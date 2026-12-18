# Voiceover script — ROC curves and AUC (en) — Alyzande

Version 1 · 14 lines · 279 words · about 122 s of video.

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

`roc-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · ROC curves and AUC

**1.** A charity can afford to post its winter appeal to only some of its four thousand supporters. A model scores each one: how likely are they to give?  <sub>`s1.c1`</sub>

⏸

**2.** But where should it draw the line?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · One cut-off, one trade-off

**3.** Pick a threshold, and you get one trade-off. At a score of zero point two, the charity reaches sixty-three percent of the people who would give, but thirteen percent of the people who won't also get a letter.  <sub>`s2.c3`</sub>

⏸⏸

### Scene 3 · Slide the cut-off

**4.** Slide the threshold down and both go up: more givers reached, but more letters wasted.  <sub>`s3.c4`</sub>

⏸

**5.** Plot every threshold at once and you get the ROC curve.  <sub>`s3.c5`</sub>

⏸⏸

### Scene 4 · Aim for the corner

**6.** A model that guesses at random follows the diagonal. A perfect model goes straight up to the top-left corner. The closer to that corner, the better.  <sub>`s4.c6`</sub>

⏸⏸

### Scene 5 · Area under the curve

**7.** The area under the curve, or AUC, sums it up in one number. Here it's zero point eight five.  <sub>`s5.c7`</sub>

⏸

**8.** It has a neat meaning: pick one giver and one non-giver at random, and the model scores the giver higher eighty-five percent of the time. Random guessing scores zero point five.  <sub>`s5.c8`</sub>

⏸⏸

### Scene 6 · Let the costs choose

**9.** The curve doesn't choose the threshold for you. If a letter costs two pounds and the average gift is fifteen pounds, the best point is the one that raises the most money: here, writing to the top twenty-seven percent of supporters.  <sub>`s6.c9`</sub>

⏸

**10.** That raises three thousand seven hundred and ninety-nine pounds after postage. Writing to everyone would raise just one hundred and fifteen pounds.  <sub>`s6.c10`</sub>

⏸⏸

### Scene 7 · Same AUC, different models

**11.** Watch out: AUC looks at every threshold, but you'll only use one. Two models can share an AUC and still differ where it matters.  <sub>`s7.c11`</sub>

⏸

**12.** And when givers are rare, check precision too.  <sub>`s7.c12`</sub>

⏸⏸

### Scene 8 · Recap

**13.** Recap: each threshold is a trade-off, the ROC curve shows them all, AUC is the chance a giver outranks a non-giver, and the costs pick the point.  <sub>`s8.c13`</sub>

⏸

**14.** Follow for more machine learning, visualised.  <sub>`s8.c14`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
