# Voiceover script — Monitoring and data drift (en) — Alyzande

Version 1 · 11 lines · 298 words · about 130 s of video.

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

`drift-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Monitoring and data drift

**1.** A food delivery app uses a model to estimate delivery times. At launch, it was out by three point six minutes on average. Six months later, it's out by seven point one. Nothing in the code changed. So what did?  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · Data drift

**2.** The world moved. The app expanded into a new suburb, so orders now travel further than anything the model saw in training. That's data drift: the inputs no longer look like the training data.  <sub>`s2.c2`</sub>

⏸⏸

### Scene 3 · A drift score per input

**3.** You can measure it. For each input, compare this month's values with the training data. A drift score, like the population stability index, or PSI, shows which inputs have shifted, and by how much.  <sub>`s3.c3`</sub>

⏸

**4.** Here, distance scores zero point seven four. Anything over zero point two five usually means a real shift.  <sub>`s3.c4`</sub>

⏸⏸

### Scene 4 · Concept drift

**5.** Sometimes the inputs look the same, but the relationship changes. A new low-traffic scheme makes trips in the centre slower: three kilometres now takes about thirty-one minutes, not twenty-six. That's concept drift, and you only see it when the real delivery times come in.  <sub>`s4.c5`</sub>

⏸⏸

### Scene 5 · Watch four things

**6.** So monitor four things: the inputs, the predictions, the errors once the real outcomes arrive, and the business numbers the model is there to help. Here, late deliveries rose from two percent to twenty-four percent.  <sub>`s5.c6`</sub>

⏸⏸

### Scene 6 · Retrain on recent data

**7.** When drift hurts accuracy, retrain on recent data. Here, retraining on the last three months brings the error back to three point six minutes. Many teams retrain on a schedule, with alerts to trigger it early.  <sub>`s6.c7`</sub>

⏸⏸

### Scene 7 · Not every drift matters

**8.** Watch out: not every drift matters. A promo campaign set off an alert, but the model barely uses promo codes. Tie alerts to what affects the predictions.  <sub>`s7.c8`</sub>

⏸

**9.** And when outcomes arrive late, like loan defaults, input drift may be your only early warning.  <sub>`s7.c9`</sub>

⏸⏸

### Scene 8 · Recap

**10.** Recap: models decay as the world changes. Measure drift, watch the inputs, the predictions and the errors, and retrain on recent data.  <sub>`s8.c10`</sub>

⏸

**11.** Follow for more machine learning, visualised.  <sub>`s8.c11`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
