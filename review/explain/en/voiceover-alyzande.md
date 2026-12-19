# Voiceover script — Explainability: feature importance (en) — Alyzande

Version 1 · 9 lines · 292 words · about 125 s of video.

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

`explain-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Explainability: feature importance

**1.** A vet practice uses a model to predict which appointments will be missed, so staff can call ahead. It works well. But the practice manager asks: what is it actually basing that on?  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · What the model relies on

**2.** Feature importance gives each column a score for how much the model relies on it. Here, the top three are past missed appointments, how far ahead it was booked, and the appointment type.  <sub>`s2.c2`</sub>

⏸⏸

### Scene 3 · Permutation importance

**3.** One reliable way to measure it: shuffle one column, so it no longer lines up with the outcome, and see how much worse the model gets. Shuffling past missed appointments drops the model's score from zero point seven four to zero point six five. Shuffling a column it ignores changes almost nothing.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · A trap in built-in scores

**4.** Many tree models also give a built-in importance score. But it can favour columns with lots of distinct values. Add a meaningless pet ID number, and the built-in score ranks it second of eight. Permutation importance gives it almost nothing.  <sub>`s4.c4`</sub>

⏸⏸

### Scene 5 · Shared credit

**5.** When two columns carry the same information, like distance and travel time, they share the credit. Each can look unimportant on its own, even though together they matter.  <sub>`s5.c5`</sub>

⏸⏸

### Scene 6 · Explaining one prediction

**6.** Importance describes the whole model. To explain one prediction, local methods show what pushed it up or down. For this booking, the biggest pushes were being booked thirty-four days ahead, and two missed visits before.  <sub>`s6.c6`</sub>

⏸⏸

### Scene 7 · Not cause

**7.** Watch out: importance tells you what the model uses, not what causes no-shows. Sending reminders may matter because of who gets them. Use it to check the model makes sense, spot leaks and explain decisions, not as proof of cause.  <sub>`s7.c7`</sub>

⏸⏸

### Scene 8 · Recap

**8.** Recap: feature importance shows what a model relies on. Shuffle a column to measure it, beware built-in scores and shared credit, explain single predictions locally, and don't read importance as cause.  <sub>`s8.c8`</sub>

⏸

**9.** Follow for more machine learning, visualised.  <sub>`s8.c9`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
