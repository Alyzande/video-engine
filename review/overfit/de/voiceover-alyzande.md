# Voiceover script — Overfitting und der Bias-Varianz-Kompromiss (de) — Alyzande

Version 1 · 16 lines · 211 words · about 104 s of video.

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

## Export

File → Export → Export as WAV, **signed 16-bit PCM**, mono. Name it:

`overfit-de-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Overfitting und der Bias-Varianz-Kompromiss

**1.** Ein Café notiert jeden Tag seinen Eisverkauf und die Temperatur.  <sub>`s1.c1`</sub>

⏸

**2.** Wie komplex sollte ein Modell dafür sein?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Zu einfach: Underfitting

**3.** Eine Gerade ist zu einfach. Sie verfehlt die Krümmung, an den Trainingstagen genauso wie an neuen Tagen.  <sub>`s2.c3`</sub>

⏸

**4.** Das ist Underfitting, auch hoher Bias genannt.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Zu schlau: Overfitting

**5.** Eine sehr flexible Kurve kommt jedem Trainingspunkt nahe. Sie jagt dem Rauschen nach.  <sub>`s3.c5`</sub>

⏸

**6.** An neuen Tagen schneidet sie schlechter ab. Das ist Overfitting, auch hohe Varianz genannt.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Genau richtig

**7.** Dazwischen erfasst ein Modell das Muster und ignoriert das Rauschen.  <sub>`s4.c7`</sub>

⏸⏸

### Scene 5 · Finde den Boden des U

**8.** Je komplexer ein Modell wird, desto weiter sinkt sein Trainingsfehler.  <sub>`s5.c8`</sub>

⏸

**9.** Aber der Fehler an neuen Tagen sinkt erst und steigt dann wieder. Das beste Modell liegt am Boden des U.  <sub>`s5.c9`</sub>

⏸⏸

### Scene 6 · Wackelig oder falsch?

**10.** Varianz heißt: Das Modell ändert sich stark mit der Stichprobe. Pass die flexible Kurve an neuen Tagen neu an, und sie schwankt hin und her.  <sub>`s6.c10`</sub>

⏸

**11.** Die Gerade bewegt sich kaum, liegt aber jedes Mal auf die gleiche Weise falsch. Das ist Bias.  <sub>`s6.c11`</sub>

⏸⏸

### Scene 7 · Was jeweils hilft

**12.** Gegen Overfitting: mehr Daten, ein einfacheres Modell oder Regularisierung, die extreme Kurven bestraft.  <sub>`s7.c12`</sub>

⏸

**13.** Gegen Underfitting: ein flexibleres Modell oder bessere Merkmale.  <sub>`s7.c13`</sub>

⏸⏸

### Scene 8 · Mehr Daten beruhigen

**14.** Mit 150 Tagen statt 15 beruhigt sich sogar die flexible Kurve.  <sub>`s8.c14`</sub>

⏸⏸

### Scene 9 · Der Kompromiss kurz gefasst

**15.** Kurz gesagt: Zu einfach heißt Bias, zu flexibel heißt Varianz, und der Fehler auf neuen Daten zeigt dir, wo die Balance liegt.  <sub>`s9.c15`</sub>

⏸

**16.** Folge mir für mehr Machine Learning, visualisiert.  <sub>`s9.c16`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
