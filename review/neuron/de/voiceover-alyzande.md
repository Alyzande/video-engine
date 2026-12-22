# Voiceover script — Das Neuron (de) — Alyzande

Version 1 · 15 lines · 251 words · about 120 s of video.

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

`neuron-de-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Das Neuron

**1.** Eine Gärtnerin öffnet die Lüftung des Gewächshauses, wenn es zu warm oder zu feucht wird. Hier sind 120 Stunden ihrer Entscheidungen.  <sub>`s1.c1`</sub>

⏸

**2.** Kann ein einziges künstliches Neuron lernen, wann die Lüftung aufgeht?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Im Inneren eines Neurons

**3.** Ein Neuron nimmt seine Eingaben, multipliziert jede mit einem Gewicht, addiert sie und addiert einen Bias.  <sub>`s2.c3`</sub>

⏸

**4.** Die Gewichte sagen, wie wichtig jede Eingabe ist. Der Bias verschiebt den Punkt, an dem es anspringt.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Dann eine Aktivierungsfunktion

**5.** Die Summe geht dann durch eine Aktivierungsfunktion. Die einfachste ist eine Stufe: unter null bleibt die Lüftung zu, über null geht sie auf.  <sub>`s3.c5`</sub>

⏸

**6.** Das ist ein Perzeptron, eine der ersten Ideen für neuronale Netze, aus den 1950er-Jahren.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Ein Neuron, eine gerade Linie

**7.** In einem Diagramm zieht ein einzelnes Neuron eine gerade Linie. Auf der einen Seite auf, auf der anderen zu.  <sub>`s4.c7`</sub>

⏸⏸

### Scene 5 · Aus Fehlern lernen

**8.** Es lernt aus Fehlern. Jedes Mal, wenn es eine Stunde falsch einschätzt, stupst es die Gewichte an, und die Linie verschiebt sich.  <sub>`s5.c8`</sub>

⏸

**9.** Nach 10 Durchläufen durch die Daten liegt es bei 97 % der Stunden richtig.  <sub>`s5.c9`</sub>

⏸⏸

### Scene 6 · Weichere Aktivierungen

**10.** Moderne Netze nutzen weichere Aktivierungsfunktionen. Die Sigmoidfunktion liefert eine Wahrscheinlichkeit; ein Sigmoid-Neuron ist genau die logistische Regression.  <sub>`s6.c10`</sub>

⏸

**11.** ReLU, die positive Werte behält und den Rest auf null setzt, ist in heutigen Netzen am häufigsten.  <sub>`s6.c11`</sub>

⏸⏸

### Scene 7 · Eine Linie reicht nicht

**12.** Aber ein Neuron kann nur eine gerade Linie ziehen. Manche Muster brauchen mehr.  <sub>`s7.c12`</sub>

⏸

**13.** Verbinde Neuronen in Schichten, und die Linien setzen sich zu Kurven und Bereichen zusammen. Das ist ein neuronales Netz.  <sub>`s7.c13`</sub>

⏸⏸

### Scene 8 · Das Neuron kurz gefasst

**14.** Kurz gesagt: Gewichte die Eingaben, addiere einen Bias und schick das Ganze durch eine Aktivierungsfunktion. Staple Neuronen in Schichten für schwierigere Probleme.  <sub>`s8.c14`</sub>

⏸

**15.** Folge mir für mehr Machine Learning, visualisiert.  <sub>`s8.c15`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
