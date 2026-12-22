# Google Gemini TTS script — Overfitting und der Bias-Varianz-Kompromiss (de)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Ein Café notiert jeden Tag seinen Eisverkauf und die Temperatur. |
| 2 | `s1.c2` | Wie komplex sollte ein Modell dafür sein? |
| 3 | `s2.c3` | Eine Gerade ist zu einfach. Sie verfehlt die Krümmung, an den Trainingstagen genauso wie an neuen Tagen. |
| 4 | `s2.c4` | Das ist Underfitting, auch hoher Bias genannt. |
| 5 | `s3.c5` | Eine sehr flexible Kurve kommt jedem Trainingspunkt nahe. Sie jagt dem Rauschen nach. |
| 6 | `s3.c6` | An neuen Tagen schneidet sie schlechter ab. Das ist Overfitting, auch hohe Varianz genannt. |
| 7 | `s4.c7` | Dazwischen erfasst ein Modell das Muster und ignoriert das Rauschen. |
| 8 | `s5.c8` | Je komplexer ein Modell wird, desto weiter sinkt sein Trainingsfehler. |
| 9 | `s5.c9` | Aber der Fehler an neuen Tagen sinkt erst und steigt dann wieder. Das beste Modell liegt am Boden des U. |
| 10 | `s6.c10` | Varianz heißt: Das Modell ändert sich stark mit der Stichprobe. Pass die flexible Kurve an neuen Tagen neu an, und sie schwankt hin und her. |
| 11 | `s6.c11` | Die Gerade bewegt sich kaum, liegt aber jedes Mal auf die gleiche Weise falsch. Das ist Bias. |
| 12 | `s7.c12` | Gegen Overfitting: mehr Daten, ein einfacheres Modell oder Regularisierung, die extreme Kurven bestraft. |
| 13 | `s7.c13` | Gegen Underfitting: ein flexibleres Modell oder bessere Merkmale. |
| 14 | `s8.c14` | Mit 150 Tagen statt 15 beruhigt sich sogar die flexible Kurve. |
| 15 | `s9.c15` | Kurz gesagt: Zu einfach heißt Bias, zu flexibel heißt Varianz, und der Fehler auf neuen Daten zeigt dir, wo die Balance liegt. |
| 16 | `s9.c16` | Folge mir für mehr Machine Learning, visualisiert. |
