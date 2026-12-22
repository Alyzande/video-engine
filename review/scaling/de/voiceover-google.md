# Google Gemini TTS script — Feature Scaling (de)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Hier sind 40 Gebrauchtwagen, nach Kilometerstand und Alter. |
| 2 | `s1.c2` | Welches Auto ist diesem am ähnlichsten: A oder B? |
| 3 | `s2.c3` | Viele Modelle messen Ähnlichkeit als Abstand. |
| 4 | `s2.c4` | Aber in rohen Einheiten zählen tausend Kilometer tausendmal so viel wie ein Jahr Alter. |
| 5 | `s2.c5` | Also entscheidet der Kilometerstand alles, und das Alter wird ignoriert. |
| 6 | `s3.c6` | Standardisieren behebt das: Zieh von jeder Spalte ihren Mittelwert ab und teile durch ihre Standardabweichung. |
| 7 | `s3.c7` | Jetzt bedeutet eine Einheit eine Standardabweichung, in jeder Spalte. |
| 8 | `s4.c8` | Und das nächste Auto ändert sich, weil das Alter endlich zählt. |
| 9 | `s5.c9` | Skalierung hilft auch beim Training. Unskaliert läuft der Gradientenabstieg im Zickzack durch ein enges Tal. |
| 10 | `s5.c10` | Skaliert ist das Tal viel runder, und er ist in 5 Schritten am Ziel statt in 224. |
| 11 | `s6.c11` | Eine andere Möglichkeit, die Min-Max-Skalierung, drückt jede Spalte zwischen null und eins. |
| 12 | `s6.c12` | Aber ein einziger Extremwert, etwa ein Taxi mit 500.000 Kilometern, quetscht alles andere zusammen. |
| 13 | `s7.c13` | Modelle, die auf Abständen oder Gradienten beruhen, brauchen Skalierung: K-Means, nächste Nachbarn, PCA und neuronale Netze. |
| 14 | `s7.c14` | Baumbasierte Modelle nicht. Ein Split funktioniert in jeder Einheit gleich. |
| 15 | `s8.c15` | Und pass den Scaler nur auf den Trainingsdaten an, sonst sickert das Testset durch. |
| 16 | `s9.c16` | Kurz gesagt: Standardisiere für Abstands- und Gradientenmodelle, achte auf Extremwerte und passe nur auf Trainingsdaten an. |
| 17 | `s9.c17` | Folge mir für mehr Machine Learning, visualisiert. |
