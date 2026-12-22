# Voiceover script — Logistische Regression (de) — Alyzande

Version 1 · 17 lines · 237 words · about 116 s of video.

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

`logreg-de-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Logistische Regression

**1.** Hier sind 100 Torschüsse, und ob jeder davon reinging.  <sub>`s1.c1`</sub>

⏸

**2.** Können wir die Chance vorhersagen, dass ein Schuss ein Tor wird, je nachdem, aus welcher Entfernung er kam?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Eine Gerade versagt

**3.** Eine Gerade funktioniert nicht. Aus großer Entfernung sagt sie eine Chance unter null vorher, und das ist unmöglich.  <sub>`s2.c3`</sub>

⏸⏸

### Scene 3 · Bieg sie zu einem S

**4.** Die logistische Regression biegt die Gerade zu einer S-förmigen Kurve, die immer zwischen null und eins bleibt.  <sub>`s3.c4`</sub>

⏸

**5.** Diese Kurve heißt Sigmoidfunktion.  <sub>`s3.c5`</sub>

⏸⏸

### Scene 4 · Lies eine Wahrscheinlichkeit ab

**6.** Lies sie so: Ein Schuss aus 8 Metern wird in etwa 65 % der Fälle ein Tor.  <sub>`s4.c6`</sub>

⏸⏸

### Scene 5 · Bestrafe selbstsichere Fehler

**7.** Beim Training wird die Kurve so angepasst, dass Treffer hohe Chancen bekommen und Fehlschüsse niedrige.  <sub>`s5.c7`</sub>

⏸

**8.** Selbstsichere falsche Antworten werden am härtesten bestraft. Diese Strafe heißt Log Loss.  <sub>`s5.c8`</sub>

⏸⏸

### Scene 6 · Innen eine Gerade

**9.** Innen ist es immer noch eine Gerade, eine gewichtete Summe der Merkmale. Die Sigmoidfunktion macht daraus eine Wahrscheinlichkeit.  <sub>`s6.c9`</sub>

⏸

**10.** Jeder zusätzliche Meter multipliziert die Odds für ein Tor mit 0,83.  <sub>`s6.c10`</sub>

⏸⏸

### Scene 7 · Von der Chance zur Entscheidung

**11.** Für eine Ja-Nein-Entscheidung wählst du einen Schwellenwert. Bei fünfzig Prozent gelten Schüsse aus weniger als 11,2 Metern als Tore.  <sub>`s7.c11`</sub>

⏸

**12.** Wähle den Schwellenwert nach den Kosten jedes Fehlers.  <sub>`s7.c12`</sub>

⏸⏸

### Scene 8 · Eine gerade Grenze

**13.** Mit zwei Merkmalen, etwa Entfernung und Winkel, wird die Grenze zwischen Toren und Fehlschüssen eine Gerade.  <sub>`s8.c13`</sub>

⏸

**14.** Darum nennt man die logistische Regression einen linearen Klassifikator.  <sub>`s8.c14`</sub>

⏸⏸

### Scene 9 · Wo man sie einsetzt

**15.** Das ist die Idee hinter Expected Goals im Fußball, und Banken bewerten damit Kreditanträge, weil die Gewichte leicht zu erklären sind.  <sub>`s9.c15`</sub>

⏸⏸

### Scene 10 · Logistische Regression kurz gefasst

**16.** Kurz gesagt: innen eine Gerade, außen eine Sigmoidfunktion, trainiert mit Log Loss, und ein Schwellenwert für die Entscheidung.  <sub>`s10.c16`</sub>

⏸

**17.** Folge mir für mehr Machine Learning, visualisiert.  <sub>`s10.c17`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
