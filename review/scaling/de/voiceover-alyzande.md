# Voiceover script — Feature Scaling (de) — Alyzande

Version 1 · 17 lines · 203 words · about 101 s of video.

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

`scaling-de-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Feature Scaling

**1.** Hier sind 40 Gebrauchtwagen, nach Kilometerstand und Alter.  <sub>`s1.c1`</sub>

⏸

**2.** Welches Auto ist diesem am ähnlichsten: A oder B?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Kilometer übertönen Jahre

**3.** Viele Modelle messen Ähnlichkeit als Abstand.  <sub>`s2.c3`</sub>

⏸

**4.** Aber in rohen Einheiten zählen tausend Kilometer tausendmal so viel wie ein Jahr Alter.  <sub>`s2.c4`</sub>

⏸

**5.** Also entscheidet der Kilometerstand alles, und das Alter wird ignoriert.  <sub>`s2.c5`</sub>

⏸⏸

### Scene 3 · Alle Spalten auf eine Skala

**6.** Standardisieren behebt das: Zieh von jeder Spalte ihren Mittelwert ab und teile durch ihre Standardabweichung.  <sub>`s3.c6`</sub>

⏸

**7.** Jetzt bedeutet eine Einheit eine Standardabweichung, in jeder Spalte.  <sub>`s3.c7`</sub>

⏸⏸

### Scene 4 · Jetzt zählt das Alter

**8.** Und das nächste Auto ändert sich, weil das Alter endlich zählt.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Ein runderes Tal

**9.** Skalierung hilft auch beim Training. Unskaliert läuft der Gradientenabstieg im Zickzack durch ein enges Tal.  <sub>`s5.c9`</sub>

⏸

**10.** Skaliert ist das Tal viel runder, und er ist in 5 Schritten am Ziel statt in 224.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · Ein einziger Extremwert

**11.** Eine andere Möglichkeit, die Min-Max-Skalierung, drückt jede Spalte zwischen null und eins.  <sub>`s6.c11`</sub>

⏸

**12.** Aber ein einziger Extremwert, etwa ein Taxi mit 500.000 Kilometern, quetscht alles andere zusammen.  <sub>`s6.c12`</sub>

⏸⏸

### Scene 7 · Welche Modelle brauchen Skalierung?

**13.** Modelle, die auf Abständen oder Gradienten beruhen, brauchen Skalierung: K-Means, nächste Nachbarn, PCA und neuronale Netze.  <sub>`s7.c13`</sub>

⏸

**14.** Baumbasierte Modelle nicht. Ein Split funktioniert in jeder Einheit gleich.  <sub>`s7.c14`</sub>

⏸⏸

### Scene 8 · Scaler nur auf Trainingsdaten

**15.** Und pass den Scaler nur auf den Trainingsdaten an, sonst sickert das Testset durch.  <sub>`s8.c15`</sub>

⏸⏸

### Scene 9 · Feature Scaling kurz gefasst

**16.** Kurz gesagt: Standardisiere für Abstands- und Gradientenmodelle, achte auf Extremwerte und passe nur auf Trainingsdaten an.  <sub>`s9.c16`</sub>

⏸

**17.** Folge mir für mehr Machine Learning, visualisiert.  <sub>`s9.c17`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
