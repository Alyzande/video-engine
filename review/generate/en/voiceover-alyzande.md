# Voiceover script — How LLMs generate text (en) — Alyzande

Version 1 · 12 lines · 320 words · about 137 s of video.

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

`generate-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · How LLMs generate text

**1.** A garden centre adds a chatbot to answer plant-care questions. Ask it how often to water a cactus, and the answer appears one word at a time. That's not a typing effect. It's how the model works.  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · Predict the next token

**2.** A language model does one thing: given the text so far, it gives a probability for every possible next token. Here, "every" is the most likely, at fifty-three percent.  <sub>`s2.c2`</sub>

⏸⏸

### Scene 3 · Pick, append, repeat

**3.** It picks one token, adds it to the text, and feeds everything back in to predict the next one. It repeats until it picks a stop token. A whole answer is just this loop, run many times.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · How adventurous?

**4.** It doesn't have to pick the top token. Temperature controls how adventurous it is. At a low temperature, it almost always takes the most likely word: safe, and repetitive. twenty-five of fifty answers were identical.  <sub>`s4.c4`</sub>

⏸

**5.** Higher temperatures spread the chances out: more varied, but more likely to wander into nonsense.  <sub>`s4.c5`</sub>

⏸⏸

### Scene 5 · Trim the long tail

**6.** Most systems also cut off the long tail of unlikely tokens, keeping only the top few that cover, say, ninety percent of the probability. That's called top-p. Here, it keeps six of one hundred and four tokens.  <sub>`s5.c6`</sub>

⏸

**7.** At a high temperature, thirty-seven of fifty answers went off the rails. With top-p, eighteen.  <sub>`s5.c7`</sub>

⏸⏸

### Scene 6 · Learned from text

**8.** The model learns these probabilities by predicting each next word across lots of text. Ours saw four thousand made-up chats; real models see trillions of tokens. A second stage of training on example conversations teaches it to answer like an assistant.  <sub>`s6.c8`</sub>

⏸⏸

### Scene 7 · Fluent isn't true

**9.** Watch out: the model predicts what sounds likely, not what's true. Ask about a lithops, a succulent it has never seen, and it confidently says to water it every day.  <sub>`s7.c9`</sub>

⏸

**10.** For facts that matter, give it trusted sources to answer from, and check what it says.  <sub>`s7.c10`</sub>

⏸⏸

### Scene 8 · Recap

**11.** Recap: a language model predicts the next token, picks one, and repeats. Temperature and top-p control how adventurous it is, and fluent isn't the same as true.  <sub>`s8.c11`</sub>

⏸

**12.** Follow for more machine learning, visualised.  <sub>`s8.c12`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
