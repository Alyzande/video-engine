# Voiceover script — k-nearest neighbours (en) — Alyzande

Version 1 · 15 lines · 245 words · about 109 s of video.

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

`knn-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · k-nearest neighbours

**1.** Here are forty songs from a streaming app, by tempo and energy, each in a workout or a chill playlist.  <sub>`s1.c1`</sub>

⏸

**2.** A new song arrives. Which playlist should it go in?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Let the neighbours vote

**3.** k-nearest neighbours has a simple answer: find the five songs closest to it, and let them vote.  <sub>`s2.c3`</sub>

⏸

**4.** four of the five are workout songs. So the new song joins the workout playlist.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · It just remembers

**5.** There's no training step. The model just remembers every example, and does all its work when a question arrives.  <sub>`s3.c5`</sub>

⏸⏸

### Scene 4 · Tempo drowns out energy

**6.** Closeness is measured by distance, so scale your features first.  <sub>`s4.c6`</sub>

⏸

**7.** In raw units, tempo swamps energy, and the neighbours are the wrong songs. We covered this in feature scaling.  <sub>`s4.c7`</sub>

⏸⏸

### Scene 5 · Jagged or smooth?

**8.** The choice of k matters. With k equals one, every song counts, even odd ones, and the border is jagged. That's overfitting.  <sub>`s5.c8`</sub>

⏸

**9.** With a very large k, the border is too smooth and misses real detail. That's underfitting.  <sub>`s5.c9`</sub>

⏸

**10.** Pick an odd k for two classes to avoid ties, and choose its value with cross-validation, coming up in this series.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · Average the neighbours

**11.** It can predict numbers too. Average the neighbours' ratings, and the new song is predicted three point eight stars.  <sub>`s6.c11`</sub>

⏸⏸

### Scene 7 · Every prediction checks everything

**12.** The catch: each prediction measures the distance to every stored example. With millions of songs, that's slow without clever indexing.  <sub>`s7.c12`</sub>

⏸⏸

### Scene 8 · Where you'll meet it

**13.** You'll find the idea behind "more like this" recommendations, and in filling in missing values from similar rows.  <sub>`s8.c13`</sub>

⏸⏸

### Scene 9 · k-nearest neighbours in short

**14.** Recap: remember the examples, scale the features, find the k nearest, and let them vote.  <sub>`s9.c14`</sub>

⏸

**15.** Follow for more machine learning, visualised.  <sub>`s9.c15`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
