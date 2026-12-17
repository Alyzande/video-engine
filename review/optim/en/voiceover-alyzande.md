# Voiceover script — Optimisers (en) — Alyzande

Version 1 · 13 lines · 264 words · about 117 s of video.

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

`optim-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Optimisers

**1.** A water company trains a model to predict tomorrow's demand. Training means finding the weights with the lowest error: the bottom of this valley.  <sub>`s1.c1`</sub>

⏸

**2.** The optimiser decides how to step downhill. Different optimisers take very different paths.  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Step downhill

**3.** The simplest: measure the slope and step downhill. The step size is the learning rate.  <sub>`s2.c3`</sub>

⏸⏸

### Scene 3 · Small random batches

**4.** With lots of data, measuring the slope on every example is slow. Stochastic gradient descent uses a small random batch for each step: here, thirty-two days instead of all seven hundred and thirty. The steps are noisier, but much cheaper.  <sub>`s3.c4`</sub>

⏸⏸

### Scene 4 · Zigzag and crawl

**5.** In a long, narrow valley, it zigzags from side to side and crawls along the floor. Turning up the learning rate makes the zigzag worse.  <sub>`s4.c5`</sub>

⏸⏸

### Scene 5 · Momentum

**6.** Momentum works like a ball rolling downhill. Each step keeps some of the previous direction.  <sub>`s5.c6`</sub>

⏸

**7.** The side-to-side moves cancel out, and the steady move along the valley builds up speed.  <sub>`s5.c7`</sub>

⏸⏸

### Scene 6 · Adam

**8.** Adam goes further. It keeps momentum, and also gives every weight its own step size, based on how big its recent slopes have been.  <sub>`s6.c8`</sub>

⏸

**9.** It's the usual first choice for neural networks, because it works well with little tuning.  <sub>`s6.c9`</sub>

⏸⏸

### Scene 7 · Same start, same batches

**10.** From the same start, after sixty steps, plain SGD reaches an error of two point nine megalitres a day, momentum two point four, and Adam one point six, close to the best possible, one point six.  <sub>`s7.c10`</sub>

⏸⏸

### Scene 8 · Which one to use

**11.** Start with Adam, but still tune the learning rate. Some teams switch to SGD with momentum when it generalises better. Real results vary from problem to problem.  <sub>`s8.c11`</sub>

⏸⏸

### Scene 9 · Optimisers in short

**12.** Recap: SGD steps downhill on small batches, momentum smooths the path, and Adam adds a step size for every weight.  <sub>`s9.c12`</sub>

⏸

**13.** Follow for more machine learning, visualised.  <sub>`s9.c13`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
