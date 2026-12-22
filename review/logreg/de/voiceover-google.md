# Google Gemini TTS script — Logistische Regression (de)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Hier sind 100 Torschüsse, und ob jeder davon reinging. |
| 2 | `s1.c2` | Können wir die Chance vorhersagen, dass ein Schuss ein Tor wird, je nachdem, aus welcher Entfernung er kam? |
| 3 | `s2.c3` | Eine Gerade funktioniert nicht. Aus großer Entfernung sagt sie eine Chance unter null vorher, und das ist unmöglich. |
| 4 | `s3.c4` | Die logistische Regression biegt die Gerade zu einer S-förmigen Kurve, die immer zwischen null und eins bleibt. |
| 5 | `s3.c5` | Diese Kurve heißt Sigmoidfunktion. |
| 6 | `s4.c6` | Lies sie so: Ein Schuss aus 8 Metern wird in etwa 65 % der Fälle ein Tor. |
| 7 | `s5.c7` | Beim Training wird die Kurve so angepasst, dass Treffer hohe Chancen bekommen und Fehlschüsse niedrige. |
| 8 | `s5.c8` | Selbstsichere falsche Antworten werden am härtesten bestraft. Diese Strafe heißt Log Loss. |
| 9 | `s6.c9` | Innen ist es immer noch eine Gerade, eine gewichtete Summe der Merkmale. Die Sigmoidfunktion macht daraus eine Wahrscheinlichkeit. |
| 10 | `s6.c10` | Jeder zusätzliche Meter multipliziert die Odds für ein Tor mit 0,83. |
| 11 | `s7.c11` | Für eine Ja-Nein-Entscheidung wählst du einen Schwellenwert. Bei fünfzig Prozent gelten Schüsse aus weniger als 11,2 Metern als Tore. |
| 12 | `s7.c12` | Wähle den Schwellenwert nach den Kosten jedes Fehlers. |
| 13 | `s8.c13` | Mit zwei Merkmalen, etwa Entfernung und Winkel, wird die Grenze zwischen Toren und Fehlschüssen eine Gerade. |
| 14 | `s8.c14` | Darum nennt man die logistische Regression einen linearen Klassifikator. |
| 15 | `s9.c15` | Das ist die Idee hinter Expected Goals im Fußball, und Banken bewerten damit Kreditanträge, weil die Gewichte leicht zu erklären sind. |
| 16 | `s10.c16` | Kurz gesagt: innen eine Gerade, außen eine Sigmoidfunktion, trainiert mit Log Loss, und ein Schwellenwert für die Entscheidung. |
| 17 | `s10.c17` | Folge mir für mehr Machine Learning, visualisiert. |
