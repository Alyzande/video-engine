# Voiceover script — Tokenisation (en) — Alyzande

Version 1 · 10 lines · 262 words · about 115 s of video.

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

`tokenise-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Tokenisation

**1.** A holiday cottage company wants a model to read thousands of guest reviews. But a model only works with numbers. So first, the text has to be cut into pieces, called tokens.  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · Words or letters?

**2.** One option is whole words. But any word the model hasn't seen, like "unbookable", is unknown. Another is single letters: nothing is unknown, but this review becomes fifty-three tokens long.  <sub>`s2.c2`</sub>

⏸⏸

### Scene 3 · Somewhere in between

**3.** Modern models sit in between. Common words stay whole, and rarer words split into familiar parts: "unreliable" becomes "un" and "reliable".  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · Byte-pair encoding

**4.** The pieces are learned from text. Start with single letters. Find the pair that appears side by side most often, and merge it into a new token. Repeat: here, five hundred and eighty-seven times, and in large models, tens of thousands. This is byte-pair encoding.  <sub>`s4.c4`</sub>

⏸⏸

### Scene 5 · From tokens to numbers

**5.** Each token has a number in the vocabulary. The review becomes a list of thirteen numbers, and that's what the model actually reads.  <sub>`s5.c5`</sub>

⏸⏸

### Scene 6 · Tokens cost money

**6.** Tokens matter in practice. Models are priced and limited by tokens, not words. And a tokeniser trained mostly on English splits numbers, and other languages, into more pieces: the same review in German takes thirty tokens instead of thirteen.  <sub>`s6.c6`</sub>

⏸⏸

### Scene 7 · Tokens, not letters

**7.** Watch out: the model sees tokens, not letters. "Strawberry" arrives as four pieces, so counting its r's is surprisingly hard.  <sub>`s7.c7`</sub>

⏸

**8.** And always use the tokeniser that came with the model. The same numbers mean something completely different in another vocabulary.  <sub>`s7.c8`</sub>

⏸⏸

### Scene 8 · Recap

**9.** Recap: text is split into tokens before a model reads it. Subwords balance vocabulary size against length, byte-pair encoding learns them from data, and tokens decide cost and limits.  <sub>`s8.c9`</sub>

⏸

**10.** Follow for more machine learning, visualised.  <sub>`s8.c10`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
