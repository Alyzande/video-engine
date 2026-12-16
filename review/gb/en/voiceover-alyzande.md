# Voiceover script — Gradient boosting (en) — Alyzande

Version 1 · 16 lines · 235 words · about 106 s of video.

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

`gb-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Gradient boosting

**1.** Here's a household's daily electricity use over eighty days, against the outside temperature.  <sub>`s1.c1`</sub>

⏸

**2.** Can we predict tomorrow's use from the weather forecast?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Start with the average

**3.** Gradient boosting starts with the simplest guess: the average, eleven point zero kilowatt-hours, every day.  <sub>`s2.c3`</sub>

⏸

**4.** Then it looks at the errors: how far each day is from that guess.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Fit a tree to the errors

**5.** The next model is a small decision tree, trained to predict those errors.  <sub>`s3.c5`</sub>

⏸

**6.** It learns, for example, that cold days use more than the average.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Add a little of it

**7.** We add a small part of that tree's answer to the prediction. Here it's zero point one. This fraction is called the learning rate.  <sub>`s4.c7`</sub>

⏸

**8.** Small steps are safer: no single tree gets to dominate.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Then repeat

**9.** Then repeat. Each new tree learns the errors that are left, and the curve fits better and better.  <sub>`s5.c9`</sub>

⏸

**10.** After twenty-eight trees, the average error falls from two point two to zero point seven kilowatt-hours.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · Know when to stop

**11.** Keep going too long and it starts fitting noise. That's overfitting.  <sub>`s6.c11`</sub>

⏸

**12.** So we watch the error on validation data, and stop when it stops improving. This is called early stopping.  <sub>`s6.c12`</sub>

⏸⏸

### Scene 7 · Side by side, or in a chain

**13.** A random forest grows its trees independently and averages them. Boosting grows them one after another, each fixing the last one's mistakes.  <sub>`s7.c13`</sub>

⏸⏸

### Scene 8 · Gradient boosting in practice

**14.** Libraries like XGBoost and LightGBM make it fast, and it's often the strongest model for tables of data.  <sub>`s8.c14`</sub>

⏸⏸

### Scene 9 · Gradient boosting in short

**15.** Recap: start with the average, fit a small tree to the errors, add a little of it, repeat, and stop before it overfits.  <sub>`s9.c15`</sub>

⏸

**16.** Follow for more machine learning, visualised.  <sub>`s9.c16`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
