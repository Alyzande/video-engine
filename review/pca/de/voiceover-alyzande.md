# Voiceover script — Hauptkomponentenanalyse (de) — Alyzande

Version 1 · 18 lines · 181 words · about 92 s of video.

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

`pca-de-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Hauptkomponentenanalyse

**1.** Echte Datensätze können Hunderte Spalten haben, und viele sagen fast dasselbe, wie Körpergröße und Armspannweite.  <sub>`s1.c1`</sub>

⏸

**2.** Können wir die Geschichte behalten und die Wiederholung weglassen?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Finde die Richtung der größten Streuung

**3.** Such die Richtung, in der die Daten am stärksten streuen.  <sub>`s2.c3`</sub>

⏸

**4.** Das ist die erste Hauptkomponente.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Eine Zahl statt zwei

**5.** Projizier jeden Punkt auf diese Gerade, und eine Zahl ersetzt zwei.  <sub>`s3.c5`</sub>

⏸

**6.** Hier behält sie 96 % der Streuung.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Im rechten Winkel

**7.** Die zweite Komponente steht im rechten Winkel zur ersten und erfasst den Rest.  <sub>`s4.c7`</sub>

⏸

**8.** Zusammen beschreiben sie die Daten vollständig, nur aus einem besseren Blickwinkel.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Wenige Komponenten tragen das meiste

**9.** Jetzt nehmen wir Bilder handgeschriebener Ziffern: 8 mal 8 Pixel, also 64 Spalten.  <sub>`s5.c9`</sub>

⏸

**10.** Die ersten paar Komponenten tragen den Großteil der Information.  <sub>`s5.c10`</sub>

⏸

**11.** Hier behalten 10 Komponenten 74 % davon.  <sub>`s5.c11`</sub>

⏸⏸

### Scene 6 · 64 Spalten, in 2 gesehen

**12.** Drück alles auf zwei Komponenten zusammen, dann siehst du es endlich und erkennst Gruppen.  <sub>`s6.c12`</sub>

⏸⏸

### Scene 7 · Euro erdrücken Prozente

**13.** Wie K-Means reagiert PCA empfindlich auf Einheiten. Euro erdrücken Prozente.  <sub>`s7.c13`</sub>

⏸

**14.** Standardisiere zuerst deine Merkmale.  <sub>`s7.c14`</sub>

⏸⏸

### Scene 8 · Schwerer zu erklären

**15.** Der Haken: Jede Komponente ist eine Mischung der ursprünglichen Spalten und daher schwerer zu erklären.  <sub>`s8.c15`</sub>

⏸

**16.** Und PCA findet nur geradlinige Muster.  <sub>`s8.c16`</sub>

⏸⏸

### Scene 9 · PCA kurz gefasst

**17.** Kurz gesagt: Finde die Richtungen der größten Streuung, behalte die ersten paar, und skaliere zuerst.  <sub>`s9.c17`</sub>

⏸

**18.** Folge mir für mehr Machine Learning, visualisiert.  <sub>`s9.c18`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
