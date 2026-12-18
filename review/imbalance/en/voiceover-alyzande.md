# Voiceover script — Imbalanced classes (en) — Alyzande

Version 1 · 11 lines · 244 words · about 107 s of video.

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

`imbalance-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Imbalanced classes

**1.** A rail operator wants a model to flag sections of track that need an urgent inspection. Out of ten thousand sections, only one hundred and ninety-five have a fault: about two percent.  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · Accurate and useless

**2.** Here's a model that's ninety-eight percent accurate. It says every section is fine.  <sub>`s2.c2`</sub>

⏸

**3.** It never finds a single fault. When one class is rare, accuracy hides the thing you care about.  <sub>`s2.c3`</sub>

⏸⏸

### Scene 3 · Playing safe

**4.** A model trained the usual way does little better. Faults are so rare that it learns playing safe is almost always right. At the usual cut-off, it finds only thirty-three percent of the faults.  <sub>`s3.c4`</sub>

⏸⏸

### Scene 4 · Precision and recall

**5.** So measure what matters: recall, the share of real faults it finds, and precision, the share of its alarms that are real.  <sub>`s4.c5`</sub>

⏸⏸

### Scene 5 · Make faults count

**6.** Then fix the training. Give each fault more weight, so missing one costs more. Or rebalance the data, by repeating faults or using fewer of the fine sections.  <sub>`s5.c6`</sub>

⏸

**7.** Or keep the model and lower the threshold for raising an alarm.  <sub>`s5.c7`</sub>

⏸⏸

### Scene 6 · More faults found

**8.** With class weights, the model now finds ninety-one percent of the faults. Accuracy drops to ninety percent, and more alarms turn out to be false. For a railway, that's a good trade.  <sub>`s6.c8`</sub>

⏸⏸

### Scene 7 · Split with care

**9.** Watch out: split your data so every part gets its share of the rare class. And reweighting changes the scores, so don't read them as probabilities without checking.  <sub>`s7.c9`</sub>

⏸⏸

### Scene 8 · Recap

**10.** Recap: accuracy can lie when one class is rare. Measure precision and recall, reweight or rebalance the training, and choose the threshold for the cost of a miss.  <sub>`s8.c10`</sub>

⏸

**11.** Follow for more machine learning, visualised.  <sub>`s8.c11`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
