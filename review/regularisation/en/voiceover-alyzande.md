# Voiceover script — Regularisation (en) — Alyzande

Version 1 · 12 lines · 317 words · about 136 s of video.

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

`regularisation-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Regularisation

**1.** A building society wants to predict how much its savers will deposit next month. It has seventy-two months of history, and forty economic indicators for each one.  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · Fitting the noise

**2.** Train a straight-line model on the first forty-eight months, using every column. On those months, it's out by just one point one million pounds. On the twenty-four months it hasn't seen, it's out by fourteen point one million: worse than just guessing the average.  <sub>`s2.c2`</sub>

⏸

**3.** With so many columns and so few months, the model can tune its weights to fit the noise. Look at them: huge, and pulling in opposite directions.  <sub>`s2.c3`</sub>

⏸⏸

### Scene 3 · A cost for big weights

**4.** Regularisation adds a cost for big weights. The model now has to balance two things: fitting the data, and keeping its weights small. A single setting, the strength, controls how hard that pull is.  <sub>`s3.c4`</sub>

⏸⏸

### Scene 4 · Ridge shrinks

**5.** Ridge regression penalises the squared weights. Turn up the strength, and every weight shrinks. The swings calm down, and the error on new months falls to three point four million.  <sub>`s4.c6`</sub>

⏸⏸

### Scene 5 · Lasso selects

**6.** Lasso penalises the size of the weights instead. As it gets stronger, many weights hit exactly zero. Here it keeps only nine of the forty columns, including the four that really drive deposits, and the error falls to two point two million.  <sub>`s5.c7`</sub>

⏸⏸

### Scene 6 · How strong?

**7.** Too little, and you still overfit. Too much, and the model ignores the data and just predicts the average.  <sub>`s6.c8`</sub>

⏸

**8.** So pick the strength with cross-validation: try a range, and keep the one with the lowest error on held-out data.  <sub>`s6.c9`</sub>

⏸⏸

### Scene 7 · Scale first

**9.** Watch out: the penalty treats every weight the same. A savings rate is measured in percent, so it needs a big weight and pays a big penalty. House prices are in pounds, so the weight is tiny, and gets off lightly.  <sub>`s7.c10`</sub>

⏸

**10.** So put your columns on the same scale first.  <sub>`s7.c11`</sub>

⏸⏸

### Scene 8 · Recap

**11.** Recap: regularisation adds a cost for big weights. Ridge shrinks them all, lasso sets many to zero, and cross-validation picks the strength. Scale your data first.  <sub>`s8.c12`</sub>

⏸

**12.** Follow for more machine learning, visualised.  <sub>`s8.c13`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
