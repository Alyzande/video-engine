# Voiceover script — Confusion matrix (en) — Alyzande

Version 1 · 16 lines · 248 words · about 110 s of video.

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

`cm-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Confusion matrix

**1.** A wildlife charity's camera traps take thousands of photos a night. A model labels each one: fox, badger, hedgehog, or empty.  <sub>`s1.c1`</sub>

⏸

**2.** It's ninety-five percent accurate. Sounds great. But which mistakes is it making?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Truth in rows, guesses in columns

**3.** A confusion matrix sorts every prediction into a grid. Each row is the true answer, each column is the model's guess.  <sub>`s2.c3`</sub>

⏸

**4.** Correct answers land on the diagonal. Everything off the diagonal is a mistake.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Exactly which mix-ups

**5.** Now you can see exactly which mix-ups happen. eleven badgers were called hedgehogs: both are small, low and grey at night.  <sub>`s3.c5`</sub>

⏸

**6.** Read along a row for recall: of all the real badgers, only sixty percent were found.  <sub>`s3.c6`</sub>

⏸

**7.** Read down a column for precision: of everything called a hedgehog, forty-five percent really were.  <sub>`s3.c7`</sub>

⏸⏸

### Scene 4 · Most frames are empty

**8.** Here's the trap. ninety percent of the photos are empty.  <sub>`s4.c8`</sub>

⏸

**9.** A useless model that always says "empty" scores ninety percent accurate, and never finds a single animal.  <sub>`s4.c9`</sub>

⏸⏸

### Scene 5 · Accurate, and useless

**10.** Its confusion matrix gives it away: one full column, and zero recall for every animal.  <sub>`s5.c10`</sub>

⏸

**11.** So when one class dominates, look at the matrix, not just the accuracy.  <sub>`s5.c11`</sub>

⏸⏸

### Scene 6 · Show rows as percentages

**12.** With rare classes, show each row as percentages. Then a rare animal's mistakes are as easy to see as a common one's.  <sub>`s6.c12`</sub>

⏸⏸

### Scene 7 · What the matrix tells you

**13.** The matrix tells you where to improve: here, more night-time photos of badgers and hedgehogs.  <sub>`s7.c13`</sub>

⏸

**14.** And it lets you weigh mistakes by their cost, as we did in precision and recall.  <sub>`s7.c14`</sub>

⏸⏸

### Scene 8 · Confusion matrix in short

**15.** Recap: rows are the truth, columns are the guesses, the diagonal is correct, and accuracy can hide a useless model.  <sub>`s8.c15`</sub>

⏸

**16.** Follow for more machine learning, visualised.  <sub>`s8.c16`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
