# Voiceover script — Overfitting and the bias–variance trade-off (en) — Alyzande

Version 1 · 16 lines · 216 words · about 98 s of video.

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

`overfit-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Overfitting and the bias–variance trade-off

**1.** A café records its ice-cream sales and the temperature each day.  <sub>`s1.c1`</sub>

⏸

**2.** How complex should a model of this be?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Too simple: underfitting

**3.** A straight line is too simple. It misses the bend, on the training days and on new days alike.  <sub>`s2.c3`</sub>

⏸

**4.** That's underfitting, also called high bias.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Too clever: overfitting

**5.** A very flexible curve gets close to every training point. It's chasing the noise.  <sub>`s3.c5`</sub>

⏸

**6.** On new days it does worse. That's overfitting, also called high variance.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Just right

**7.** In between, a model captures the pattern and ignores the noise.  <sub>`s4.c7`</sub>

⏸⏸

### Scene 5 · Find the bottom of the U

**8.** As a model gets more complex, its training error keeps falling.  <sub>`s5.c8`</sub>

⏸

**9.** But error on new days falls, then rises again. The best model sits at the bottom of the U.  <sub>`s5.c9`</sub>

⏸⏸

### Scene 6 · Wobbly or wrong?

**10.** Variance means the model changes a lot with the sample. Refit the flexible curve on new days, and it swings about.  <sub>`s6.c10`</sub>

⏸

**11.** The straight line barely moves, but it's wrong in the same way every time. That's bias.  <sub>`s6.c11`</sub>

⏸⏸

### Scene 7 · How to fix each

**12.** To fix overfitting: get more data, use a simpler model, or add regularisation, which penalises extreme curves.  <sub>`s7.c12`</sub>

⏸

**13.** To fix underfitting: use a more flexible model, or give it better features.  <sub>`s7.c13`</sub>

⏸⏸

### Scene 8 · More data calms it down

**14.** With one hundred and fifty days instead of fifteen even the flexible curve calms down.  <sub>`s8.c14`</sub>

⏸⏸

### Scene 9 · The trade-off in short

**15.** Recap: too simple means bias, too flexible means variance, and error on new data shows you where the balance lies.  <sub>`s9.c15`</sub>

⏸

**16.** Follow for more machine learning, visualised.  <sub>`s9.c16`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
