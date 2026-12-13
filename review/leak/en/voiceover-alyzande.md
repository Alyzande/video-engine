# Voiceover script — Train/test splits and data leakage (en) — Alyzande

Version 1 · 17 lines · 218 words · about 98 s of video.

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

`leak-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Train/test splits and data leakage

**1.** A model scores ninety-nine percent in testing, then fails in the real world.  <sub>`s1.c1`</sub>

⏸

**2.** What went wrong?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Lock the test set away

**3.** A model must be judged on data it has never seen.  <sub>`s2.c3`</sub>

⏸

**4.** So before training, set aside a test set, and don't touch it.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Perfect on training, wrong on new data

**5.** A model can fit its training data perfectly, and still fail on new data.  <sub>`s3.c5`</sub>

⏸

**6.** The test set is how you find out.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · When the test set leaks

**7.** Data leakage is when information from the test set, or from the future, sneaks into training.  <sub>`s4.c7`</sub>

⏸

**8.** The model looks brilliant, because it has seen the answers.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Fit preprocessing on training data

**9.** A common leak: scaling, or filling gaps, using statistics from all the data, test set included.  <sub>`s5.c9`</sub>

⏸

**10.** Fit those steps on the training data only, then apply them to the test data.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · Don't learn from the future

**11.** With time series, a random split lets the model learn from the future.  <sub>`s6.c11`</sub>

⏸

**12.** Split by date instead: train on the past, test on what came after.  <sub>`s6.c12`</sub>

⏸⏸

### Scene 7 · The answer in disguise

**13.** Sometimes a feature only exists because of the outcome, like the date an account closed, when you're predicting who leaves.  <sub>`s7.c13`</sub>

⏸

**14.** Ask of every feature: would I really know this at the moment of prediction?  <sub>`s7.c14`</sub>

⏸⏸

### Scene 8 · Three piles, not two

**15.** Tune your model on a separate validation set, and touch the test set once, at the end.  <sub>`s8.c15`</sub>

⏸⏸

### Scene 9 · Avoiding leakage in short

**16.** Recap: split first, fit preprocessing on training data only, split time by date, and question every feature.  <sub>`s9.c16`</sub>

⏸

**17.** Follow for more machine learning, visualised.  <sub>`s9.c17`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
