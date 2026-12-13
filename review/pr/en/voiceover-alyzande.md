# Voiceover script — Precision and Recall (en) — Alyzande

Version 1 · 20 lines · 212 words · about 100 s of video.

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

`pr-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Precision and Recall

**1.** Imagine one thousand card payments, and ten of them are fraud.  <sub>`s1.c1`</sub>

⏸

**2.** A model that says "never fraud" is ninety-nine percent accurate, and completely useless.  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Split the predictions four ways

**3.** So split the predictions four ways.  <sub>`s2.c3`</sub>

⏸

**4.** Fraud caught: true positives. Good payments flagged: false positives.  <sub>`s2.c4`</sub>

⏸

**5.** Fraud missed: false negatives. And good payments left alone: true negatives.  <sub>`s2.c5`</sub>

⏸⏸

### Scene 3 · Of those flagged, how many?

**6.** Precision asks: of the payments we flagged, how many really were fraud?  <sub>`s3.c6`</sub>

⏸

**7.** Here, eight of fourteen: fifty-seven percent.  <sub>`s3.c7`</sub>

⏸⏸

### Scene 4 · Of all fraud, how much caught?

**8.** Recall asks: of all the fraud, how much did we catch?  <sub>`s4.c8`</sub>

⏸

**9.** Here, eight of ten: eighty percent.  <sub>`s4.c9`</sub>

⏸⏸

### Scene 5 · Choose the cut-off

**10.** The model gives each payment a risk score, and we choose the cut-off.  <sub>`s5.c10`</sub>

⏸

**11.** Lower it, and we catch more fraud, but flag more good customers.  <sub>`s5.c11`</sub>

⏸

**12.** Raise it, and we flag fewer good customers, but miss more fraud.  <sub>`s5.c12`</sub>

⏸⏸

### Scene 6 · You can't max out both

**13.** You can't usually max out both. This curve shows the trade-off.  <sub>`s6.c13`</sub>

⏸⏸

### Scene 7 · Which mistake costs more?

**14.** A spam filter needs high precision, so real emails aren't binned.  <sub>`s7.c14`</sub>

⏸

**15.** Screening for a common condition, like diabetes, needs high recall: a false alarm means a second test, but a missed case goes untreated.  <sub>`s7.c15`</sub>

⏸⏸

### Scene 8 · The F1 score

**16.** To sum up both in one number, use the Fone score, a balance of the two.  <sub>`s8.c16`</sub>

⏸

**17.** Here, Fone is zero point six seven.  <sub>`s8.c17`</sub>

⏸⏸

### Scene 9 · Precision and recall in short

**18.** Recap: accuracy can mislead when one class is rare.  <sub>`s9.c18`</sub>

⏸

**19.** Check precision and recall, and choose the cut-off for the cost of each mistake.  <sub>`s9.c19`</sub>

⏸

**20.** Follow for more machine learning, visualised.  <sub>`s9.c20`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
