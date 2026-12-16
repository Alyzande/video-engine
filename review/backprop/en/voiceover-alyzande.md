# Voiceover script — Backpropagation (en) — Alyzande

Version 1 · 14 lines · 236 words · about 105 s of video.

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

`backprop-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Backpropagation

**1.** A government service wants to spot online applications that will need a follow-up, so staff can help sooner. This small neural network has nine weights, all set at random.  <sub>`s1.c1`</sub>

⏸

**2.** How does it learn which weights to change?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · The forward pass

**3.** First, one application's data flows forward through the network. It predicts zero point two eight. This application did need a follow-up.  <sub>`s2.c3`</sub>

⏸

**4.** The loss measures how wrong that is: here, one point two six.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Who's to blame?

**5.** To improve, we need to know how much each weight is to blame. That's the gradient: how much the loss changes if we nudge that weight.  <sub>`s3.c5`</sub>

⏸⏸

### Scene 4 · The backward pass

**6.** Backpropagation starts at the output and works backwards, layer by layer.  <sub>`s4.c6`</sub>

⏸

**7.** Each layer passes the blame back to the layer before, multiplied by its own local slope. This is the chain rule from calculus.  <sub>`s4.c7`</sub>

⏸⏸

### Scene 5 · Nudge every weight

**8.** Then every weight takes a small step in the direction that lowers the loss. The step size is the learning rate.  <sub>`s5.c8`</sub>

⏸

**9.** Run the same application through again, and the prediction rises from zero point two eight to zero point four nine.  <sub>`s5.c9`</sub>

⏸⏸

### Scene 6 · Then repeat

**10.** Repeat for every application, many times over. The loss falls from zero point six eight to zero point four two.  <sub>`s6.c10`</sub>

⏸⏸

### Scene 7 · Why it matters

**11.** One backward pass gives the gradient for every weight, for about the cost of a forward pass. That's what makes networks with billions of weights trainable.  <sub>`s7.c11`</sub>

⏸

**12.** Libraries like PyTorch and TensorFlow do it automatically.  <sub>`s7.c12`</sub>

⏸⏸

### Scene 8 · Backpropagation in short

**13.** Recap: run forward to make a prediction, measure the loss, pass the blame backwards with the chain rule, and nudge every weight. Repeat.  <sub>`s8.c13`</sub>

⏸

**14.** Follow for more machine learning, visualised.  <sub>`s8.c14`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
