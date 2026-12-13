# Voiceover script — Logistic regression (en) — Alyzande

Version 1 · 17 lines · 247 words · about 110 s of video.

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

`logreg-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Logistic regression

**1.** Here are one hundred shots at goal, and whether each one went in.  <sub>`s1.c1`</sub>

⏸

**2.** Can we predict the chance a shot scores, from how far out it was taken?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · A straight line breaks

**3.** A straight line doesn't work. Far out, it predicts a chance below zero, which is impossible.  <sub>`s2.c3`</sub>

⏸⏸

### Scene 3 · Bend it into an S

**4.** Logistic regression bends the line into an S-shaped curve that always stays between zero and one.  <sub>`s3.c4`</sub>

⏸

**5.** The curve is called the sigmoid.  <sub>`s3.c5`</sub>

⏸⏸

### Scene 4 · Read off a probability

**6.** Read it like this: a shot from eight metres scores about sixty-five percent of the time.  <sub>`s4.c6`</sub>

⏸⏸

### Scene 5 · Punish confident mistakes

**7.** Training adjusts the curve to give high chances to the shots that scored, and low chances to the misses.  <sub>`s5.c7`</sub>

⏸

**8.** Confident wrong answers are punished hardest. This penalty is called log loss.  <sub>`s5.c8`</sub>

⏸⏸

### Scene 6 · A straight line inside

**9.** Inside, it's still a straight line, a weighted sum of the inputs. The sigmoid squeezes it into a probability.  <sub>`s6.c9`</sub>

⏸

**10.** Each extra metre multiplies the odds of scoring by zero point eight three.  <sub>`s6.c10`</sub>

⏸⏸

### Scene 7 · From chance to decision

**11.** To make a yes-or-no call, pick a cut-off. At fifty percent, shots from inside eleven point two metres are predicted goals.  <sub>`s7.c11`</sub>

⏸

**12.** Choose the cut-off the way we did for precision and recall: by the cost of each mistake.  <sub>`s7.c12`</sub>

⏸⏸

### Scene 8 · A straight boundary

**13.** With two inputs, like distance and angle, the boundary between goals and misses becomes a straight line.  <sub>`s8.c13`</sub>

⏸

**14.** That's why logistic regression is called a linear classifier.  <sub>`s8.c14`</sub>

⏸⏸

### Scene 9 · Where it's used

**15.** It's the idea behind expected goals in football, and it's used to score loan applications, because its weights are easy to explain.  <sub>`s9.c15`</sub>

⏸⏸

### Scene 10 · Logistic regression in short

**16.** Recap: a straight line inside, a sigmoid outside, trained with log loss, and a cut-off to decide.  <sub>`s10.c16`</sub>

⏸

**17.** Follow for more machine learning, visualised.  <sub>`s10.c17`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
