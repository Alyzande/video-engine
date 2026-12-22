# Google Gemini TTS script — Kreuzvalidierung (de)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Ein Fitnessstudio will vorhersagen, welche seiner 250 Mitglieder ihre Mitgliedschaft verlängern. |
| 2 | `s1.c2` | Wir halten einige Mitglieder zurück, um das Modell zu testen. Aber welche? |
| 3 | `s2.c3` | Teile die Daten zufällig auf, und der Wert hängt davon ab, welche Mitglieder im Testset gelandet sind. |
| 4 | `s2.c4` | Fünf verschiedene Splits ergeben irgendetwas zwischen 73 % und 93 %. Ein Split kann Glück haben, oder Pech. |
| 5 | `s3.c5` | Kreuzvalidierung löst das. Teile die Daten in 5 gleich große Teile, sogenannte Folds. |
| 6 | `s3.c6` | Trainiere auf vier, teste auf dem fünften. Dann rotiere, bis jeder Fold einmal das Testset war. |
| 7 | `s4.c7` | Du bekommst 5 Werte statt einem. Ihr Mittelwert, 85 %, ist eine stabilere Schätzung. |
| 8 | `s4.c8` | Und ihre Streuung, plus minus 3 %, zeigt dir, wie weit du ihr trauen kannst. |
| 9 | `s5.c9` | So wählt man auch Einstellungen, etwa das k bei den k-nächsten Nachbarn. |
| 10 | `s5.c10` | Probiere jeden Wert, validiere jeden kreuzweise und behalte den besten. Hier ist k gleich 25. |
| 11 | `s6.c11` | Schließ vor all dem ein finales Testset weg. Nutze es nur einmal, ganz am Ende. |
| 12 | `s7.c12` | Wenn eine Klasse selten ist, nutze stratifizierte Folds, damit jeder Fold dieselbe Mischung behält. |
| 13 | `s7.c13` | Bei Daten über die Zeit: niemals mischen. Trainiere auf der Vergangenheit und teste auf der Zukunft, sonst sickern Informationen durch. |
| 14 | `s8.c14` | Der Preis ist Zeit: 5 Folds heißt 5 Modelle trainieren. |
| 15 | `s9.c15` | Kurz gesagt: Testset rotieren, Werte mitteln, auf Folds abstimmen und ein finales Testset wegschließen. |
| 16 | `s9.c16` | Folge mir für mehr Machine Learning, visualisiert. |
