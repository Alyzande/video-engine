# Voiceover script — Fine-tuning vs prompting (en) — Alyzande

Version 1 · 9 lines · 317 words · about 136 s of video.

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

`finetune-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Fine-tuning vs prompting

**1.** A media company wants a language model to suggest headlines in its house style: short, active, no puns on serious stories. Out of the box, the model's headlines are accurate but don't sound like the paper. Should the team tell the model what it wants, or teach it?  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · Prompting

**2.** Prompting means telling. You put instructions in the request itself: the style rules, the audience, the length. The model's weights don't change at all. It's quick to try, and you can change it in minutes.  <sub>`s2.c2`</sub>

⏸⏸

### Scene 3 · Examples in the prompt

**3.** Showing works better than describing. Add a handful of the paper's best past headlines as examples, and the model picks up the pattern. Editors accept sixty-one percent of these suggestions, against thirty-eight percent with instructions alone.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · Fine-tuning

**4.** Fine-tuning means teaching. You train the model further on thousands of your own examples, an article and the headline it got. Its weights change, so the house style is built in, and the prompt can be short. Here, editors accept seventy-eight percent.  <sub>`s4.c4`</sub>

⏸⏸

### Scene 5 · The trade-offs

**5.** Each has a cost. Prompting needs no training data and changes instantly, but long prompts cost more on every request. Fine-tuning needs thousands of clean examples and a training run, and every style change means training again.  <sub>`s5.c5`</sub>

⏸⏸

### Scene 6 · When to use which

**6.** Start with prompting and examples; often that's enough. Fine-tune when you need a consistent style or format, at high volume, and prompts can't get you there. And if the model needs facts, like today's news, look them up and put them in the prompt instead.  <sub>`s6.c6`</sub>

⏸⏸

### Scene 7 · Watch out

**7.** Watch out: fine-tuning teaches style and habits, not reliable facts. It copies whatever is in the examples, mistakes included, so clean them first. And whichever you choose, keep humans checking before anything is published.  <sub>`s7.c7`</sub>

⏸⏸

### Scene 8 · Recap

**8.** Recap: prompting tells the model what you want, and changes nothing inside it. Fine-tuning teaches it from your examples, and changes its weights. Try prompts and examples first, fine-tune for style at scale, and look facts up.  <sub>`s8.c8`</sub>

⏸

**9.** Follow for more machine learning, visualised.  <sub>`s8.c9`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
