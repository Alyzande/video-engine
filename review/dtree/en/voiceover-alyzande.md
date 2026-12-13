# Voiceover script — Decision Trees (en) — Alyzande

Version 1 · 19 lines · 222 words · about 99 s of video.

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

`dtree-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Decision Trees

**1.** Here are one hundred and twenty parcel deliveries. Some arrived on time, some were late.  <sub>`s1.c1`</sub>

⏸

**2.** Can we find simple rules that tell them apart?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Try every cut

**3.** A decision tree asks one yes-or-no question at a time.  <sub>`s2.c3`</sub>

⏸

**4.** It tries every possible cut, and keeps the one that best separates the groups.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Make each side pure

**5.** "Best" means the groups on each side are as pure as possible.  <sub>`s3.c5`</sub>

⏸

**6.** A common measure is Gini impurity: zero means one colour only.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Repeat on each side

**7.** Then it repeats on each side, asking a new question.  <sub>`s4.c7`</sub>

⏸

**8.** Each answer adds a branch, and the plot becomes a set of rectangles.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Follow the questions

**9.** To predict, follow the questions from the top.  <sub>`s5.c9`</sub>

⏸

**10.** More than thirty point three kilometres, and more than thirty-five stops? Likely to be late.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · A box for every point

**11.** Keep splitting, and the tree can carve a box for every single delivery.  <sub>`s6.c11`</sub>

⏸

**12.** It scores one hundred percent on the data it learned from, and only seventy-eight percent on new deliveries.  <sub>`s6.c12`</sub>

⏸

**13.** That's overfitting: it memorised the noise.  <sub>`s6.c13`</sub>

⏸⏸

### Scene 7 · Limit the depth

**14.** Limit the depth, or require a minimum number of deliveries per leaf.  <sub>`s7.c14`</sub>

⏸

**15.** Here, a depth of two works best on new data.  <sub>`s7.c15`</sub>

⏸⏸

### Scene 8 · Simple, but unstable

**16.** Trees are easy to explain, and need no feature scaling.  <sub>`s8.c16`</sub>

⏸

**17.** But a single tree is unstable: small changes in the data can change it a lot. Forests fix that, in another video.  <sub>`s8.c17`</sub>

⏸⏸

### Scene 9 · Decision trees in short

**18.** Recap: ask the question that best separates the groups, repeat, and stop before it memorises.  <sub>`s9.c18`</sub>

⏸

**19.** Follow for more machine learning, visualised.  <sub>`s9.c19`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
