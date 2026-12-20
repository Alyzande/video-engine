# Voiceover script — Deploying models: batch vs real-time (en) — Alyzande

Version 1 · 9 lines · 337 words · about 144 s of video.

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

`deploying-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Deploying models: batch vs real-time

**1.** An investment platform has a model that spots customers taking on more risk than suits them. It wants to use it twice: to review every portfolio overnight, and to warn a customer the moment they're about to place a risky trade. Same model, two very different ways to deploy it.  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · Batch

**2.** Batch deployment scores everyone on a schedule. Each night, the platform runs the model over all four hundred and twenty thousand customers in about seventeen minutes and stores the results. In the morning, the team works through the list. It's simple, cheap and easy to check.  <sub>`s2.c2`</sub>

⏸⏸

### Scene 3 · Real-time

**3.** Real-time deployment scores one case on request. When a customer taps "buy", the app asks the model and waits for an answer. It has to come back fast: the budget here is two hundred milliseconds, so the customer barely notices.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · The trade-offs

**4.** Batch results are only as fresh as last night's run, but the system is simple and a failed run can just be rerun. Real-time is always up to date, but the service must be running all day, answer quickly every time, and have a plan when it can't.  <sub>`s4.c4`</sub>

⏸⏸

### Scene 5 · Latency

**5.** For real-time, look at the slow requests, not the average. Here, ninety-five in every hundred answers arrive within sixty-one milliseconds, under the budget. The features matter too: anything the model needs must be available instantly.  <sub>`s5.c5`</sub>

⏸⏸

### Scene 6 · Mixing both

**6.** Many systems mix the two. Slow-to-build features, like a customer's year of trading history, are computed overnight. The live request adds only what's new, the trade itself, so the answer is both quick and up to date.  <sub>`s6.c6`</sub>

⏸⏸

### Scene 7 · Watch out

**7.** Watch out: plan for the moments the model can't answer, with a simple fallback rule instead. Version every model so you can roll back. And compute features the same way in the overnight run and in the live service.  <sub>`s7.c7`</sub>

⏸⏸

### Scene 8 · Recap

**8.** Recap: batch scores everyone on a schedule: simple, cheap, a little stale. Real-time scores each case on request: fresh, but fast, always on, and harder to run. Watch the slow tail, have a fallback, and mix the two where it helps.  <sub>`s8.c8`</sub>

⏸

**9.** Follow for more machine learning, visualised.  <sub>`s8.c9`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
