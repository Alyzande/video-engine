# Voiceover script — Time series forecasting (en) — Alyzande

Version 1 · 11 lines · 255 words · about 112 s of video.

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

`timeseries-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Time series forecasting

**1.** A city bike hire scheme needs to know how many bikes it will need each day, so it can move bikes and staff to the right places. It has three years of daily hires.  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · Trend, season, noise

**2.** Most time series are a few patterns stacked together: a long-term trend, a yearly season, a weekly rhythm, and noise on top.  <sub>`s2.c2`</sub>

⏸⏸

### Scene 3 · Beat a baseline

**3.** Always start with a simple baseline. "Same as yesterday" is out by nine hundred and sixty-seven hires a day. "Same day last week" does better, at eight hundred and seventeen, because it captures the weekly rhythm.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · Dates become features

**4.** A model can do better still. Turn each date into features: the day of the week, the month, bank holidays, the weather forecast, and hires from a week ago.  <sub>`s4.c4`</sub>

⏸

**5.** Here, the error falls to two hundred and sixty-three hires a day.  <sub>`s4.c5`</sub>

⏸⏸

### Scene 5 · Never split at random

**6.** Never split a time series at random. If the model trains on Tuesday and Thursday, predicting Wednesday is too easy. Train on the past, and test on the most recent months, the way it will be used.  <sub>`s5.c6`</sub>

⏸⏸

### Scene 6 · Walk forward

**7.** Better still, walk forward: train up to one date, forecast the next month, then move forward a month and repeat. That shows how the forecast holds up over time.  <sub>`s6.c7`</sub>

⏸⏸

### Scene 7 · Give a range

**8.** Watch out: forecasts get less certain the further ahead you look, so give a range, not just one number.  <sub>`s7.c8`</sub>

⏸

**9.** And no model foresees a shock it has never seen, like a week of heavy snow.  <sub>`s7.c9`</sub>

⏸⏸

### Scene 8 · Recap

**10.** Recap: a time series is trend, seasons and noise. Beat a simple baseline, turn dates into features, split by time, and give a range.  <sub>`s8.c10`</sub>

⏸

**11.** Follow for more machine learning, visualised.  <sub>`s8.c11`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
