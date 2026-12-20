# Voiceover script — Feature engineering (en) — Alyzande

Version 1 · 9 lines · 288 words · about 125 s of video.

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

`features-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Feature engineering

**1.** A mortgage lender wants to predict which applications will complete, so its team can help the ones at risk. It has the raw columns: dates, the property price, the loan, the applicant's income. A model trained on them scores zero point seven eight. Can better columns do better?  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · What feature engineering is

**2.** Feature engineering means building new columns from the ones you have, so the pattern is easier for the model to find. It uses what you know about the problem, not just the data.  <sub>`s2.c2`</sub>

⏸⏸

### Scene 3 · Ratios

**3.** Lenders think in ratios. A loan of two hundred thousand pounds means something very different on a house worth two hundred and ten thousand pounds than on one worth five hundred thousand pounds. Loan-to-value and loan-to-income capture that in one number each.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · Dates and time

**4.** Raw dates mean little to a model. "Days since we last heard from the applicant" means a lot: applications that go quiet are the ones that stall. Dates can also become the day of the week or the month.  <sub>`s4.c4`</sub>

⏸⏸

### Scene 5 · The payoff

**5.** With the same model and the same data, adding these features lifts the score from zero point seven eight to zero point eight six. The model didn't get cleverer; the columns did.  <sub>`s5.c5`</sub>

⏸⏸

### Scene 6 · Categories and counts

**6.** Other common moves: group rare categories together, count things, like documents still outstanding, and turn text or addresses into useful flags. Each one should have a reason you can explain.  <sub>`s6.c6`</sub>

⏸⏸

### Scene 7 · Watch out

**7.** Watch out: never build features from information you wouldn't have at prediction time. A column like "completion fee paid" looks brilliant but only exists after the outcome. That's leakage. And build every feature the same way in training and in use.  <sub>`s7.c7`</sub>

⏸⏸

### Scene 8 · Recap

**8.** Recap: feature engineering builds better columns from the ones you have. Ratios, time since events, counts and grouped categories often beat raw values. Use what you know about the problem, and never use information from the future.  <sub>`s8.c8`</sub>

⏸

**9.** Follow for more machine learning, visualised.  <sub>`s8.c9`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
