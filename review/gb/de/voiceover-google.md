# Google Gemini TTS script — Gradient Boosting (de)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Hier ist der tägliche Stromverbrauch eines Haushalts über 80 Tage, aufgetragen gegen die Außentemperatur. |
| 2 | `s1.c2` | Können wir den Verbrauch von morgen aus der Wettervorhersage vorhersagen? |
| 3 | `s2.c3` | Gradient Boosting beginnt mit der einfachsten Schätzung: dem Mittelwert, 11,0 Kilowattstunden, jeden Tag. |
| 4 | `s2.c4` | Dann schaut es sich die Fehler an: wie weit jeder Tag von dieser Schätzung entfernt ist. |
| 5 | `s3.c5` | Das nächste Modell ist ein kleiner Entscheidungsbaum, trainiert darauf, diese Fehler vorherzusagen. |
| 6 | `s3.c6` | Er lernt zum Beispiel, dass an kalten Tagen mehr als der Durchschnitt verbraucht wird. |
| 7 | `s4.c7` | Wir addieren einen kleinen Teil der Antwort dieses Baums zur Vorhersage. Hier sind es 0,1. Dieser Anteil heißt Lernrate. |
| 8 | `s4.c8` | Kleine Schritte sind sicherer: Kein einzelner Baum kann dominieren. |
| 9 | `s5.c9` | Dann wiederholen. Jeder neue Baum lernt die verbleibenden Fehler, und die Kurve passt immer besser. |
| 10 | `s5.c10` | Nach 28 Bäumen sinkt der mittlere Fehler von 2,2 auf 0,7 Kilowattstunden. |
| 11 | `s6.c11` | Machst du zu lange weiter, passt es sich an das Rauschen an. Das ist Overfitting. |
| 12 | `s6.c12` | Also beobachten wir den Fehler auf Validierungsdaten und hören auf, wenn er sich nicht mehr verbessert. Das nennt man Early Stopping. |
| 13 | `s7.c13` | Ein Random Forest lässt seine Bäume unabhängig wachsen und mittelt sie. Boosting lässt sie nacheinander wachsen, und jeder korrigiert die Fehler des letzten. |
| 14 | `s8.c14` | Bibliotheken wie XGBoost und LightGBM machen es schnell, und bei Tabellendaten ist es oft das stärkste Modell. |
| 15 | `s9.c15` | Kurz gesagt: Fang mit dem Mittelwert an, pass einen kleinen Baum an die Fehler an, addiere ein bisschen davon, wiederhole, und hör auf, bevor es overfittet. |
| 16 | `s9.c16` | Folge mir für mehr Machine Learning, visualisiert. |
