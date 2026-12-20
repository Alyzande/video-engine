# Voiceover script — ML pipelines and experiment tracking (en) — Alyzande

Version 1 · 9 lines · 337 words · about 142 s of video.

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

`pipelines-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · ML pipelines and experiment tracking

**1.** An insurer retrains its motor pricing model every month. An auditor asks why one driver's premium changed in March, but nobody can rebuild March's model: the notebook has changed, and the data has moved on. Retraining it today gives premiums up to seventy-two percent different.  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · A pipeline

**2.** A pipeline turns the steps into code that runs the same way every time: extract the data, check it, build the features, train, evaluate, and register the model. No copying and pasting, no steps done by hand.  <sub>`s2.c2`</sub>

⏸⏸

### Scene 3 · Reproducibility

**3.** To rebuild a model exactly, pin four things: a snapshot of the data, the version of the code, the settings and random seed, and the software environment. Rerun with all four, and you get the same model and the same premiums.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · Experiment tracking

**4.** Experiment tracking records every run: what went in, which settings, and how well it scored. Instead of "I think the March model used the new postcode features", you can look it up, and compare any two runs side by side.  <sub>`s4.c4`</sub>

⏸⏸

### Scene 5 · Automation and checks

**5.** Then automate it. The pipeline runs on a schedule each month, and a gate decides what happens next: the new model goes live only if it scores as well as the current one and passes the checks, like stable prices for similar drivers.  <sub>`s5.c5`</sub>

⏸⏸

### Scene 6 · Why it matters

**6.** Now any premium can be traced back: to the model version, the run that built it, its data and its code. That answers auditors, makes mistakes easy to roll back, and lets new team members see exactly how the model was made.  <sub>`s6.c6`</sub>

⏸⏸

### Scene 7 · Watch out

**7.** Watch out: build features with the same code in training and in live pricing, or they drift apart. A seed alone doesn't make a run reproducible if the data underneath has changed. And a tracker only helps if every run is logged, not just the good ones.  <sub>`s7.c7`</sub>

⏸⏸

### Scene 8 · Recap

**8.** Recap: a pipeline runs every step as code, the same way each time. Pin data, code, settings and environment to rebuild any model. Track every run, gate what goes live, and you can explain any prediction later.  <sub>`s8.c8`</sub>

⏸

**9.** Follow for more machine learning, visualised.  <sub>`s8.c9`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
