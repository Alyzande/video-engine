# Voiceover script — Attention and transformers (en) — Alyzande

Version 1 · 12 lines · 279 words · about 119 s of video.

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

`attention-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Attention and transformers

**1.** A housing association gets thousands of repair requests a week. A model reads each one and sends it to the right trade. But take this one: what does "it" mean?  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · Embeddings

**2.** First, each word becomes a list of numbers, called an embedding. The model learns these so that words used in similar ways end up close together.  <sub>`s2.c2`</sub>

⏸⏸

### Scene 3 · Context matters

**3.** But a word on its own isn't enough. "It" could be the boiler, the window or the door. The meaning comes from the rest of the message.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · Where each word looks

**4.** Attention lets each word look at every other word and decide how much to listen. Here, "it" gives sixty-five percent of its attention to "boiler".  <sub>`s4.c4`</sub>

⏸

**5.** Its new embedding is a blend of the words it attends to, so "it" now carries the meaning of "boiler".  <sub>`s4.c5`</sub>

⏸⏸

### Scene 5 · Queries, keys, values

**6.** Under the hood, each word asks a question, called a query. Every word shows a key. Where a query matches a key, the score is high, and that word's value is passed on.  <sub>`s5.c6`</sub>

⏸⏸

### Scene 6 · Stack it up

**7.** A transformer stacks these attention layers, with small networks in between. Several heads run side by side, each looking for a different kind of link.  <sub>`s6.c7`</sub>

⏸

**8.** For this message, it picks a heating engineer and marks the job urgent.  <sub>`s6.c8`</sub>

⏸⏸

### Scene 7 · Costs and caveats

**9.** Watch out: every word looks at every other word, so the work grows with the square of the length. And attention weights hint at what the model used, but they're not a full explanation.  <sub>`s7.c9`</sub>

⏸

**10.** In practice, teams start from a model pretrained on huge amounts of text and fine-tune it on their own messages.  <sub>`s7.c10`</sub>

⏸⏸

### Scene 8 · Recap

**11.** Recap: embeddings turn words into numbers, attention lets each word borrow meaning from the others, and transformers stack many attention layers.  <sub>`s8.c11`</sub>

⏸

**12.** Follow for more machine learning, visualised.  <sub>`s8.c12`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
