# Voiceover script — Encoding categories (en) — Alyzande

Version 1 · 13 lines · 272 words · about 117 s of video.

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

`encode-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Encoding categories

**1.** A recruitment agency wants to predict the salary for three thousand job adverts. Most of the columns are words, not numbers: region, contract type, seniority.  <sub>`s1.c1`</sub>

⏸

**2.** Models need numbers. How do we turn categories into numbers?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Just number them?

**3.** The quick fix is to number them: North East is one London is two and so on.  <sub>`s2.c3`</sub>

⏸

**4.** But now the model thinks London sits between the North East and the North West, and that the South West is "bigger" than Wales. The numbers invent an order that isn't there.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · When order is real

**5.** Numbering is fine when the order is real. Junior, mid and senior can be one two and three. This is called ordinal encoding.  <sub>`s3.c5`</sub>

⏸⏸

### Scene 4 · One column per region

**6.** For categories with no order, give each one its own column: one if the advert is in that region, zero if not. This is one-hot encoding.  <sub>`s4.c6`</sub>

⏸

**7.** Now no region is "bigger" than another, and the model learns a separate effect for each one.  <sub>`s4.c7`</sub>

⏸⏸

### Scene 5 · Too many categories

**8.** But job title has one hundred and nineteen different values. One-hot would add one hundred and nineteen columns, and rare titles have too few adverts to learn from.  <sub>`s5.c8`</sub>

⏸

**9.** One option is target encoding: replace each title with the average salary for that title.  <sub>`s5.c9`</sub>

⏸⏸

### Scene 6 · Training data only

**10.** Work out those averages from training data only, or the column leaks the answer. And pull rare titles towards the overall average: two adverts are not enough to trust.  <sub>`s6.c10`</sub>

⏸⏸

### Scene 7 · Never seen before

**11.** And plan for categories you've never seen: a new job title next month needs a sensible default, such as the overall average.  <sub>`s7.c11`</sub>

⏸⏸

### Scene 8 · Encoding in short

**12.** Recap: number categories only when the order is real, one-hot encode the rest, use target encoding for many categories, fit it on training data, and plan for new ones.  <sub>`s8.c12`</sub>

⏸

**13.** Follow for more machine learning, visualised.  <sub>`s8.c13`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
