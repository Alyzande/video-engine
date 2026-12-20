# Voiceover script — Gradients, the intuition (en) — Alyzande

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

`gradients-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Gradients, the intuition

**1.** A TV channel sets two dials: how many minutes of adverts to show each hour, and how much to spend promoting its new drama. Revenue depends on both. Right now it runs eight minutes and spends thirty K a week. Which way should it turn the dials?  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · A landscape

**2.** Think of revenue as a landscape. Each spot on the map is one choice of the two dials, and the height is the revenue it brings in. More adverts earn more per viewer, but too many drive viewers away, so somewhere there's a hilltop.  <sub>`s2.c2`</sub>

⏸⏸

### Scene 3 · One dial at a time

**3.** Nudge one dial and hold the other still. One more minute of adverts changes revenue by about twenty-five K a week. Another ten thousand pounds of promotion changes it by about twenty-two K. Each of those is a partial derivative: the slope in one direction.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · The gradient

**4.** Put the two slopes together and you get the gradient: an arrow pointing in the direction where revenue rises fastest. It always crosses the contour lines at right angles, and the steeper the hill, the longer the arrow.  <sub>`s4.c4`</sub>

⏸⏸

### Scene 5 · Following it

**5.** Take a small step that way, work out the gradient again, and repeat. The path climbs towards the top, where the ground is flat and the gradient is zero. Here, that's about eleven minutes of adverts and sixty K of promotion.  <sub>`s5.c5`</sub>

⏸⏸

### Scene 6 · Why it matters

**6.** Training a model is the same idea, turned upside down. The landscape is the model's error, with one dial for every weight, and the model steps against the gradient, downhill, to reduce the error.  <sub>`s6.c6`</sub>

⏸⏸

### Scene 7 · Watch out

**7.** Watch out: the gradient only describes the ground right where you stand. It can lead you up a smaller hill and stop there. And it depends on units: measure promotion in pounds instead of tens of thousands, and the arrow points somewhere else.  <sub>`s7.c7`</sub>

⏸⏸

### Scene 8 · Recap

**8.** Recap: a gradient is the set of slopes in every direction at once. It points the way up, fastest, and its length shows how steep the ground is. It's zero at the top, it only sees nearby, and it depends on your units.  <sub>`s8.c8`</sub>

⏸

**9.** Follow for more machine learning, visualised.  <sub>`s8.c9`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
