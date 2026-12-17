# Voiceover script — Missing data (en) — Alyzande

Version 1 · 14 lines · 238 words · about 109 s of video.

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

`missing-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Missing data

**1.** A car insurer has one thousand applications. twenty-four percent of them left the income box blank.  <sub>`s1.c1`</sub>

⏸

**2.** What should we do with the blanks?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Drop the rows?

**3.** The quickest fix is to drop every row with a blank. We'd lose twenty-four percent of our data.  <sub>`s2.c3`</sub>

⏸

**4.** Worse, the rows that are left might not represent everyone.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Why it's blank matters

**5.** Here, higher earners skip the question more often. So the average income of people who answered is thirty-one thousand one hundred pounds but the true average is thirty-six thousand pounds.  <sub>`s3.c5`</sub>

⏸

**6.** When the reason for a blank is linked to the missing value itself, dropping rows gives a biased picture.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Fill with the average?

**7.** Another quick fix is to fill each blank with the average or the median. We keep every row.  <sub>`s4.c7`</sub>

⏸

**8.** But every blank gets the same number. The spread shrinks, and links to other columns get weaker.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Predict the blanks

**9.** Better: predict each blank from the other columns, for example from similar applicants. This is called imputation.  <sub>`s5.c9`</sub>

⏸⏸

### Scene 6 · Keep a flag

**10.** Also add a column that records which values were blank. The fact that someone skipped a question can itself be useful to the model.  <sub>`s6.c10`</sub>

⏸⏸

### Scene 7 · Learn from training data only

**11.** Learn the fill-in values from the training data only, then apply them to the test data. Otherwise information leaks from the test set.  <sub>`s7.c11`</sub>

⏸⏸

### Scene 8 · Missing data in practice

**12.** Always ask why data is missing. And some tree-based models can handle blanks directly.  <sub>`s8.c12`</sub>

⏸⏸

### Scene 9 · Missing data in short

**13.** Recap: blanks are rarely random. Dropping rows or filling in the average can bias your model. Predict the blanks, keep a flag, and learn from training data only.  <sub>`s9.c13`</sub>

⏸

**14.** Follow for more machine learning, visualised.  <sub>`s9.c14`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
