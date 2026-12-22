# Voiceover script — Kreuzvalidierung (de) — Alyzande

Version 1 · 16 lines · 223 words · about 112 s of video.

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

`cv-de-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Kreuzvalidierung

**1.** Ein Fitnessstudio will vorhersagen, welche seiner 250 Mitglieder ihre Mitgliedschaft verlängern.  <sub>`s1.c1`</sub>

⏸

**2.** Wir halten einige Mitglieder zurück, um das Modell zu testen. Aber welche?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Ein Split ist Glückssache

**3.** Teile die Daten zufällig auf, und der Wert hängt davon ab, welche Mitglieder im Testset gelandet sind.  <sub>`s2.c3`</sub>

⏸

**4.** Fünf verschiedene Splits ergeben irgendetwas zwischen 73 % und 93 %. Ein Split kann Glück haben, oder Pech.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Jeder Fold ist mal dran

**5.** Kreuzvalidierung löst das. Teile die Daten in 5 gleich große Teile, sogenannte Folds.  <sub>`s3.c5`</sub>

⏸

**6.** Trainiere auf vier, teste auf dem fünften. Dann rotiere, bis jeder Fold einmal das Testset war.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Fünf Werte statt einem

**7.** Du bekommst 5 Werte statt einem. Ihr Mittelwert, 85 %, ist eine stabilere Schätzung.  <sub>`s4.c7`</sub>

⏸

**8.** Und ihre Streuung, plus minus 3 %, zeigt dir, wie weit du ihr trauen kannst.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Einstellungen auf Folds wählen

**9.** So wählt man auch Einstellungen, etwa das k bei den k-nächsten Nachbarn.  <sub>`s5.c9`</sub>

⏸

**10.** Probiere jeden Wert, validiere jeden kreuzweise und behalte den besten. Hier ist k gleich 25.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · Schließ das Testset weg

**11.** Schließ vor all dem ein finales Testset weg. Nutze es nur einmal, ganz am Ende.  <sub>`s6.c11`</sub>

⏸⏸

### Scene 7 · Seltene Klassen und Zeit

**12.** Wenn eine Klasse selten ist, nutze stratifizierte Folds, damit jeder Fold dieselbe Mischung behält.  <sub>`s7.c12`</sub>

⏸

**13.** Bei Daten über die Zeit: niemals mischen. Trainiere auf der Vergangenheit und teste auf der Zukunft, sonst sickern Informationen durch.  <sub>`s7.c13`</sub>

⏸⏸

### Scene 8 · Fünf Folds, fünf Modelle

**14.** Der Preis ist Zeit: 5 Folds heißt 5 Modelle trainieren.  <sub>`s8.c14`</sub>

⏸⏸

### Scene 9 · Kreuzvalidierung kurz gefasst

**15.** Kurz gesagt: Testset rotieren, Werte mitteln, auf Folds abstimmen und ein finales Testset wegschließen.  <sub>`s9.c15`</sub>

⏸

**16.** Folge mir für mehr Machine Learning, visualisiert.  <sub>`s9.c16`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
