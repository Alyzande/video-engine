# Voiceover script — Gradient Boosting (de) — Alyzande

Version 1 · 16 lines · 243 words · about 119 s of video.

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

`gb-de-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Gradient Boosting

**1.** Hier ist der tägliche Stromverbrauch eines Haushalts über 80 Tage, aufgetragen gegen die Außentemperatur.  <sub>`s1.c1`</sub>

⏸

**2.** Können wir den Verbrauch von morgen aus der Wettervorhersage vorhersagen?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Mit dem Mittelwert anfangen

**3.** Gradient Boosting beginnt mit der einfachsten Schätzung: dem Mittelwert, 11,0 Kilowattstunden, jeden Tag.  <sub>`s2.c3`</sub>

⏸

**4.** Dann schaut es sich die Fehler an: wie weit jeder Tag von dieser Schätzung entfernt ist.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Ein Baum für die Fehler

**5.** Das nächste Modell ist ein kleiner Entscheidungsbaum, trainiert darauf, diese Fehler vorherzusagen.  <sub>`s3.c5`</sub>

⏸

**6.** Er lernt zum Beispiel, dass an kalten Tagen mehr als der Durchschnitt verbraucht wird.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Addiere ein bisschen davon

**7.** Wir addieren einen kleinen Teil der Antwort dieses Baums zur Vorhersage. Hier sind es 0,1. Dieser Anteil heißt Lernrate.  <sub>`s4.c7`</sub>

⏸

**8.** Kleine Schritte sind sicherer: Kein einzelner Baum kann dominieren.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Dann wiederholen

**9.** Dann wiederholen. Jeder neue Baum lernt die verbleibenden Fehler, und die Kurve passt immer besser.  <sub>`s5.c9`</sub>

⏸

**10.** Nach 28 Bäumen sinkt der mittlere Fehler von 2,2 auf 0,7 Kilowattstunden.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · Wissen, wann Schluss ist

**11.** Machst du zu lange weiter, passt es sich an das Rauschen an. Das ist Overfitting.  <sub>`s6.c11`</sub>

⏸

**12.** Also beobachten wir den Fehler auf Validierungsdaten und hören auf, wenn er sich nicht mehr verbessert. Das nennt man Early Stopping.  <sub>`s6.c12`</sub>

⏸⏸

### Scene 7 · Nebeneinander oder in einer Kette

**13.** Ein Random Forest lässt seine Bäume unabhängig wachsen und mittelt sie. Boosting lässt sie nacheinander wachsen, und jeder korrigiert die Fehler des letzten.  <sub>`s7.c13`</sub>

⏸⏸

### Scene 8 · Gradient Boosting in der Praxis

**14.** Bibliotheken wie XGBoost und LightGBM machen es schnell, und bei Tabellendaten ist es oft das stärkste Modell.  <sub>`s8.c14`</sub>

⏸⏸

### Scene 9 · Gradient Boosting kurz gefasst

**15.** Kurz gesagt: Fang mit dem Mittelwert an, pass einen kleinen Baum an die Fehler an, addiere ein bisschen davon, wiederhole, und hör auf, bevor es overfittet.  <sub>`s9.c15`</sub>

⏸

**16.** Folge mir für mehr Machine Learning, visualisiert.  <sub>`s9.c16`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
