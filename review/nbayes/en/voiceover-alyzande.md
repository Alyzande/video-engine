# Voiceover script — Naive Bayes (en) — Alyzande

Version 1 · 13 lines · 267 words · about 116 s of video.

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

`nbayes-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Naive Bayes

**1.** A broadband provider gets two thousand customer messages a day. Each one needs to reach the billing team or the technical team.  <sub>`s1.c1`</sub>

⏸

**2.** Can a model route them from the words alone?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Words as clues

**3.** Some words are strong clues. "Refund" turns up in twenty percent of billing messages, but only four percent of fault messages.  <sub>`s2.c3`</sub>

⏸

**4.** Naive Bayes learns, for every word, how often it appears in each kind of message.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Combine the clues

**5.** For a new message, it starts with how common each kind is. Then each word tips the balance, by how much more likely it is in one kind than the other.  <sub>`s3.c5`</sub>

⏸

**6.** Here, "charged" pulls towards billing, but "router" and "dropping" pull harder towards fault. Fault wins, with eighty-nine percent.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Why "naive"?

**7.** It's called naive because it treats every word as a separate clue, as if words didn't go together. "Router" and "dropping" often appear together, so it counts that evidence twice.  <sub>`s4.c7`</sub>

⏸

**8.** That makes its probabilities too confident, but it still picks the right team surprisingly often.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Words it's never seen

**9.** One catch: a word never seen in billing messages would get a chance of zero, and wipe out all the other clues. So we add a small count to every word. This is called smoothing.  <sub>`s5.c9`</sub>

⏸⏸

### Scene 6 · How well it does

**10.** On messages it hasn't seen, it routes ninety-four percent correctly, and it trains in a fraction of a second.  <sub>`s6.c10`</sub>

⏸⏸

### Scene 7 · Naive Bayes in practice

**11.** Naive Bayes is a fast, simple first model for text, like routing, tagging or spam filters. Try it before anything heavier.  <sub>`s7.c11`</sub>

⏸⏸

### Scene 8 · Naive Bayes in short

**12.** Recap: learn how often each word appears in each class, start from how common each class is, let every word tip the balance, and smooth so no word scores zero.  <sub>`s8.c12`</sub>

⏸

**13.** Follow for more machine learning, visualised.  <sub>`s8.c13`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
