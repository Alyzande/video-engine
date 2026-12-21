# Voiceover script — Lending: credit scoring, accuracy vs fairness (en) — Alyzande

Version 1 · 9 lines · 394 words · about 166 s of video.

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

`lending-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Lending: credit scoring, accuracy vs fairness

**1.** A lender receives ten thousand applications for personal loans a month. A model scores each applicant's chance of repaying, and everyone above a cut-off is approved. The lender wants the model to be accurate, profitable, and fair.  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · Setting the cut-off

**2.** Where to set the cut-off is a business decision. A loan repaid earns about six hundred pounds in interest; a default loses about four thousand pounds. Lower the cut-off and more people are approved, but more of them default. The most profitable cut-off approves fifty-four percent of applicants.  <sub>`s2.c2`</sub>

⏸⏸

### Scene 3 · Is the score any good?

**3.** Lenders judge a score two ways. Does it rank people well? Here the Gini is zero point five zero, a common measure in credit scoring. And is it calibrated: of applicants given a five percent chance of default, do about five in one hundred actually default? Here, they do.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · Check it by group

**4.** Now split the results by group. The model approves fifty percent of women and fifty-seven percent of men. Look only at applicants who went on to repay, and it approves fifty-six percent of the women against sixty-two percent of the men. Sex isn't in the model, but features like part-time work and years with the same employer carry some of it.  <sub>`s4.c4`</sub>

⏸⏸

### Scene 5 · The trade-off

**5.** Fixing it has a cost, so measure it. Train candidate models: without those proxy features, with a fairer feature, like years in work out of the last ten, and with extra weight on women who repaid. Plot each one's profit against its gap. Dropping the proxies outright costs fifteen percent of profit. The best option narrows the gap from six point two to one point five points, for two percent of profit. That's a choice for the business, made openly.  <sub>`s5.c5`</sub>

⏸⏸

### Scene 6 · The same rule for everyone

**6.** One shortcut isn't allowed: separate cut-offs for men and women. Under the Equality Act two thousand and ten, treating people differently because of their sex is unlawful discrimination. So fix the gap in the data and the model, keep one rule for everyone, and tell declined applicants the main reasons.  <sub>`s6.c6`</sub>

⏸⏸

### Scene 7 · Watch out

**7.** Watch out: you only ever see repayments from people you approved, so the data hides how declined applicants would have done. Results drift as the economy changes, so keep monitoring both accuracy and fairness. And the FCA's Consumer Duty expects good outcomes for all groups of customers, so document what you checked.  <sub>`s7.c7`</sub>

⏸⏸

### Scene 8 · Recap

**8.** Recap: set the cut-off by profit, check that the score ranks well and is calibrated, and split the results by group. Measure what closing a gap costs, keep one rule for everyone, and keep monitoring.  <sub>`s8.c8`</sub>

⏸

**9.** Follow for more machine learning, visualised.  <sub>`s8.c9`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
