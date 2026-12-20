# Voiceover script — Matrices as transformations (en) — Alyzande

Version 1 · 9 lines · 332 words · about 141 s of video.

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

`matrices-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Matrices as transformations

**1.** An asset manager's client holds forty thousand pounds in a growth fund and twenty thousand pounds in an income fund. The risk team doesn't think in funds, though. It wants to know how much of the client's money is really in shares, and how much in bonds.  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · The matrix

**2.** Each fund has a recipe. Every pound in the growth fund is eighty percent shares and twenty percent bonds; every pound in the income fund is thirty percent shares and seventy percent bonds. Write those recipes side by side, one column per fund, and you have a matrix.  <sub>`s2.c2`</sub>

⏸⏸

### Scene 3 · Matrix times vector

**3.** Multiply the matrix by the client's holdings, and out comes a new list: thirty-eight thousand pounds in shares and twenty-two thousand pounds in bonds. Each row of the matrix takes a weighted sum of the inputs. The matrix is a machine that turns one list of numbers into another.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · A transformation of space

**4.** Picture every possible portfolio as a point on a grid. The matrix moves every point at once: it stretches and tilts the whole grid. Each column tells you where one unit of an input lands. That's why a matrix is called a linear transformation.  <sub>`s4.c4`</sub>

⏸⏸

### Scene 5 · Chaining

**5.** Transformations chain together. A second matrix could split shares into UK and overseas. Multiply the two matrices, and you get a single machine that goes straight from funds to UK shares, overseas shares and bonds.  <sub>`s5.c5`</sub>

⏸⏸

### Scene 6 · Where you'll see it

**6.** Matrices are everywhere in machine learning. A dataset is a matrix: one row per example, one column per feature. A layer of a neural network is a matrix of weights, turning one list of numbers into the next.  <sub>`s6.c6`</sub>

⏸⏸

### Scene 7 · Watch out

**7.** Watch out: order matters. Stretching then turning isn't the same as turning then stretching, so A times B usually differs from B times A. And the shapes must match: the matrix needs one column for every number you feed in.  <sub>`s7.c7`</sub>

⏸⏸

### Scene 8 · Recap

**8.** Recap: a matrix is a table of recipes. Multiplying it by a vector takes weighted sums, turning one list of numbers into another. Its columns show where each input lands, matrices chain by multiplying, and order matters.  <sub>`s8.c8`</sub>

⏸

**9.** Follow for more machine learning, visualised.  <sub>`s8.c9`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
