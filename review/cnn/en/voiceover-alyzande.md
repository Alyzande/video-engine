# Voiceover script — Convolutional networks (en) — Alyzande

Version 1 · 13 lines · 261 words · about 115 s of video.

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

`cnn-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Convolutional networks

**1.** An archive is digitising handwritten record cards. Each digit is a small grid of sixty-four pixels. Can a network read them?  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · Flattening loses the picture

**2.** A plain network flattens the image into one long row of numbers. It loses which pixels are neighbours.  <sub>`s2.c2`</sub>

⏸

**3.** And move the digit one pixel to the right, and the network sees a completely different input.  <sub>`s2.c3`</sub>

⏸⏸

### Scene 3 · Slide a small filter

**4.** A convolutional network looks at small patches instead. A filter, a tiny three by three grid of weights, slides across the image.  <sub>`s3.c4`</sub>

⏸

**5.** At each position, it multiplies and adds. Where the patch matches the filter's pattern, say a vertical edge, the output lights up.  <sub>`s3.c5`</sub>

⏸⏸

### Scene 4 · Filters it learns

**6.** The network doesn't use hand-made filters. It learns eight of them during training, each picking out a different pattern.  <sub>`s4.c6`</sub>

⏸

**7.** And the same filter is used everywhere in the image, so a pattern is found wherever it appears.  <sub>`s4.c7`</sub>

⏸⏸

### Scene 5 · Shrink, then combine

**8.** Pooling shrinks each map by keeping the strongest response in each small block. Later layers combine edges into loops, strokes and whole digits.  <sub>`s5.c8`</sub>

⏸⏸

### Scene 6 · Fewer weights, steadier

**9.** On digits it hasn't seen, the convolutional network gets ninety-eight point five percent right, with two thousand six hundred and ninety-eight weights. A plain network with four thousand nine hundred and seventy weights gets the same: ninety-eight point five percent.  <sub>`s6.c9`</sub>

⏸

**10.** Shift every test digit by one pixel, and the plain network drops to forty-seven percent. The convolutional network drops less, to sixty-six percent.  <sub>`s6.c10`</sub>

⏸⏸

### Scene 7 · Beyond digits

**11.** Convolutional networks work on images, video frames, audio and other grids. In practice, teams usually start from a network pretrained on millions of images and fine-tune it.  <sub>`s7.c11`</sub>

⏸⏸

### Scene 8 · Recap

**12.** Recap: filters slide across the image, the same weights find a pattern anywhere, pooling shrinks the maps, and layers build edges into shapes.  <sub>`s8.c12`</sub>

⏸

**13.** Follow for more machine learning, visualised.  <sub>`s8.c13`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
