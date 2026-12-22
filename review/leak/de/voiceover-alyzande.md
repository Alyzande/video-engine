# Voiceover script — Train/Test-Split und Data Leakage (de) — Alyzande

Version 1 · 17 lines · 215 words · about 105 s of video.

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

`leak-de-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Train/Test-Split und Data Leakage

**1.** Ein Modell erreicht im Test 99 Prozent und scheitert dann in der echten Welt.  <sub>`s1.c1`</sub>

⏸

**2.** Was ist schiefgelaufen?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Schließ das Testset weg

**3.** Ein Modell muss an Daten gemessen werden, die es nie gesehen hat.  <sub>`s2.c3`</sub>

⏸

**4.** Leg also vor dem Training ein Testset beiseite, und rühre es nicht an.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Perfekt im Training, falsch bei neuen Daten

**5.** Ein Modell kann seine Trainingsdaten perfekt treffen und bei neuen Daten trotzdem scheitern.  <sub>`s3.c5`</sub>

⏸

**6.** Das Testset zeigt dir, ob das passiert.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Wenn das Testset durchsickert

**7.** Data Leakage heißt: Informationen aus dem Testset, oder aus der Zukunft, schleichen sich ins Training.  <sub>`s4.c7`</sub>

⏸

**8.** Das Modell wirkt brillant, weil es die Antworten schon gesehen hat.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Vorverarbeitung nur auf Trainingsdaten

**9.** Ein häufiges Leck: Skalieren oder Lücken füllen mit Statistiken aus allen Daten, das Testset eingeschlossen.  <sub>`s5.c9`</sub>

⏸

**10.** Pass diese Schritte nur auf den Trainingsdaten an. Dann wende sie auf die Testdaten an.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · Lern nicht aus der Zukunft

**11.** Bei Zeitreihen lässt ein zufälliger Split das Modell aus der Zukunft lernen.  <sub>`s6.c11`</sub>

⏸

**12.** Teil lieber nach Datum: Trainier auf der Vergangenheit, teste auf dem, was danach kam.  <sub>`s6.c12`</sub>

⏸⏸

### Scene 7 · Die Antwort, gut getarnt

**13.** Manchmal gibt es ein Merkmal nur wegen des Ergebnisses, etwa das Kündigungsdatum, wenn du vorhersagen willst, wer kündigt.  <sub>`s7.c13`</sub>

⏸

**14.** Frag bei jedem Merkmal: Wüsste ich das wirklich im Moment der Vorhersage?  <sub>`s7.c14`</sub>

⏸⏸

### Scene 8 · Drei Stapel, nicht zwei

**15.** Tune dein Modell auf einem eigenen Validierungsset, und fass das Testset nur einmal an, ganz am Ende.  <sub>`s8.c15`</sub>

⏸⏸

### Scene 9 · Leakage vermeiden, kurz gefasst

**16.** Kurz gesagt: zuerst teilen, Vorverarbeitung nur auf Trainingsdaten anpassen, Zeitreihen nach Datum teilen, und jedes Merkmal hinterfragen.  <sub>`s9.c16`</sub>

⏸

**17.** Folge mir für mehr Machine Learning, visualisiert.  <sub>`s9.c17`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
