# Voiceover script — Vectors, dot products and distance (en) — Alyzande

Version 1 · 9 lines · 311 words · about 133 s of video.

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

`vectors-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Vectors, dot products and distance

**1.** An independent bookshop wants to suggest a next book to a customer who loved a slow, dark mystery. To a computer, "similar" has to be a number. That starts with turning each book into a vector.  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · A list of numbers

**2.** A vector is just a list of numbers. Count each book's fast-paced, dark and funny chapters, add its length in chapters, and every book becomes a list of four numbers: a point, or an arrow, in space.  <sub>`s2.c2`</sub>

⏸⏸

### Scene 3 · Distance

**3.** One way to measure similarity is distance. Take the difference on each feature, square them, add them up, and take the square root. Small distance means similar books. Here, the closest match is The Lantern Keeper, at a distance of three point two.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · The dot product

**4.** The dot product multiplies matching numbers and adds them up. When two vectors point the same way, it's large. When they're at right angles, it's zero. When they point opposite ways, it's negative.  <sub>`s4.c4`</sub>

⏸⏸

### Scene 5 · Cosine similarity

**5.** Divide the dot product by both lengths, and you get cosine similarity: it only cares about direction. A short novella and a long saga with the same feel are far apart in distance, forty-eight point three, but their cosine similarity is zero point nine nine nine, almost a perfect match.  <sub>`s5.c5`</sub>

⏸⏸

### Scene 6 · Many dimensions

**6.** Real systems use hundreds of numbers per item, often learned rather than hand-scored. You can't picture it, but the maths is the same: distances and dot products, just with more terms.  <sub>`s6.c6`</sub>

⏸⏸

### Scene 7 · Scale first

**7.** Watch out: features on bigger scales dominate. If length is in pages and everything else is counted in chapters, distance mostly measures length, and the nearest book becomes a romance of about the same length. Put features on comparable scales first, and choose cosine or distance on purpose.  <sub>`s7.c7`</sub>

⏸⏸

### Scene 8 · Recap

**8.** Recap: a vector is a list of numbers describing something. Distance measures how far apart two vectors are; the dot product and cosine similarity measure whether they point the same way. Scale your features first.  <sub>`s8.c8`</sub>

⏸

**9.** Follow for more machine learning, visualised.  <sub>`s8.c9`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
