# Google Gemini TTS script — Train/Test-Split und Data Leakage (de)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Ein Modell erreicht im Test 99 Prozent und scheitert dann in der echten Welt. |
| 2 | `s1.c2` | Was ist schiefgelaufen? |
| 3 | `s2.c3` | Ein Modell muss an Daten gemessen werden, die es nie gesehen hat. |
| 4 | `s2.c4` | Leg also vor dem Training ein Testset beiseite, und rühre es nicht an. |
| 5 | `s3.c5` | Ein Modell kann seine Trainingsdaten perfekt treffen und bei neuen Daten trotzdem scheitern. |
| 6 | `s3.c6` | Das Testset zeigt dir, ob das passiert. |
| 7 | `s4.c7` | Data Leakage heißt: Informationen aus dem Testset, oder aus der Zukunft, schleichen sich ins Training. |
| 8 | `s4.c8` | Das Modell wirkt brillant, weil es die Antworten schon gesehen hat. |
| 9 | `s5.c9` | Ein häufiges Leck: Skalieren oder Lücken füllen mit Statistiken aus allen Daten, das Testset eingeschlossen. |
| 10 | `s5.c10` | Pass diese Schritte nur auf den Trainingsdaten an. Dann wende sie auf die Testdaten an. |
| 11 | `s6.c11` | Bei Zeitreihen lässt ein zufälliger Split das Modell aus der Zukunft lernen. |
| 12 | `s6.c12` | Teil lieber nach Datum: Trainier auf der Vergangenheit, teste auf dem, was danach kam. |
| 13 | `s7.c13` | Manchmal gibt es ein Merkmal nur wegen des Ergebnisses, etwa das Kündigungsdatum, wenn du vorhersagen willst, wer kündigt. |
| 14 | `s7.c14` | Frag bei jedem Merkmal: Wüsste ich das wirklich im Moment der Vorhersage? |
| 15 | `s8.c15` | Tune dein Modell auf einem eigenen Validierungsset, und fass das Testset nur einmal an, ganz am Ende. |
| 16 | `s9.c16` | Kurz gesagt: zuerst teilen, Vorverarbeitung nur auf Trainingsdaten anpassen, Zeitreihen nach Datum teilen, und jedes Merkmal hinterfragen. |
| 17 | `s9.c17` | Folge mir für mehr Machine Learning, visualisiert. |
