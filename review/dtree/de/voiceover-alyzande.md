# Voiceover script — Entscheidungsbäume (de) — Alyzande

Version 1 · 19 lines · 221 words · about 107 s of video.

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

`dtree-de-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Entscheidungsbäume

**1.** Hier sind 120 Paketlieferungen. Manche kamen pünktlich, manche verspätet.  <sub>`s1.c1`</sub>

⏸

**2.** Finden wir einfache Regeln, die sie unterscheiden?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Probier jede Teilung

**3.** Ein Entscheidungsbaum stellt immer nur eine Ja-oder-Nein-Frage.  <sub>`s2.c3`</sub>

⏸

**4.** Er probiert jede mögliche Teilung und behält die, die die Gruppen am besten trennt.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Mach jede Seite rein

**5.** „Am besten“ heißt: Die Gruppen auf beiden Seiten sind so rein wie möglich.  <sub>`s3.c5`</sub>

⏸

**6.** Ein gängiges Maß ist die Gini-Unreinheit: Null heißt nur eine Farbe.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Wiederhol es auf jeder Seite

**7.** Dann wiederholt er das auf jeder Seite mit einer neuen Frage.  <sub>`s4.c7`</sub>

⏸

**8.** Jede Antwort fügt einen Ast hinzu, und das Diagramm wird zu lauter Rechtecken.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Folge den Fragen

**9.** Für eine Vorhersage folgst du den Fragen von oben.  <sub>`s5.c9`</sub>

⏸

**10.** Mehr als 30,3 Kilometer und mehr als 35 Stopps? Wahrscheinlich verspätet.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · Ein Kästchen pro Punkt

**11.** Teilst du immer weiter, kann der Baum für jede einzelne Lieferung ein eigenes Kästchen schneiden.  <sub>`s6.c11`</sub>

⏸

**12.** Auf seinen Trainingsdaten erreicht er 100 Prozent, auf neuen Lieferungen nur 78 %.  <sub>`s6.c12`</sub>

⏸

**13.** Das ist Overfitting: Er hat das Rauschen auswendig gelernt.  <sub>`s6.c13`</sub>

⏸⏸

### Scene 7 · Begrenz die Tiefe

**14.** Begrenz die Tiefe, oder verlang eine Mindestzahl an Lieferungen pro Blatt.  <sub>`s7.c14`</sub>

⏸

**15.** Hier funktioniert eine Tiefe von 2 auf neuen Daten am besten.  <sub>`s7.c15`</sub>

⏸⏸

### Scene 8 · Einfach, aber instabil

**16.** Bäume sind leicht zu erklären und brauchen keine Skalierung der Merkmale.  <sub>`s8.c16`</sub>

⏸

**17.** Aber ein einzelner Baum ist instabil: Kleine Änderungen an den Daten können ihn stark verändern. Random Forests lösen das.  <sub>`s8.c17`</sub>

⏸⏸

### Scene 9 · Entscheidungsbäume kurz gefasst

**18.** Kurz gesagt: Stell die Frage, die die Gruppen am besten trennt, wiederhol das, und hör auf, bevor er auswendig lernt.  <sub>`s9.c18`</sub>

⏸

**19.** Folge mir für mehr Machine Learning, visualisiert.  <sub>`s9.c19`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
