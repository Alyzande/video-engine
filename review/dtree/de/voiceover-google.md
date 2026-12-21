# Google Gemini TTS script — Entscheidungsbäume (de)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Hier sind 120 Paketlieferungen. Manche kamen pünktlich, manche verspätet. |
| 2 | `s1.c2` | Finden wir einfache Regeln, die sie unterscheiden? |
| 3 | `s2.c3` | Ein Entscheidungsbaum stellt immer nur eine Ja-oder-Nein-Frage. |
| 4 | `s2.c4` | Er probiert jede mögliche Teilung und behält die, die die Gruppen am besten trennt. |
| 5 | `s3.c5` | „Am besten“ heißt: Die Gruppen auf beiden Seiten sind so rein wie möglich. |
| 6 | `s3.c6` | Ein gängiges Maß ist die Gini-Unreinheit: Null heißt nur eine Farbe. |
| 7 | `s4.c7` | Dann wiederholt er das auf jeder Seite mit einer neuen Frage. |
| 8 | `s4.c8` | Jede Antwort fügt einen Ast hinzu, und das Diagramm wird zu lauter Rechtecken. |
| 9 | `s5.c9` | Für eine Vorhersage folgst du den Fragen von oben. |
| 10 | `s5.c10` | Mehr als 30,3 Kilometer und mehr als 35 Stopps? Wahrscheinlich verspätet. |
| 11 | `s6.c11` | Teilst du immer weiter, kann der Baum für jede einzelne Lieferung ein eigenes Kästchen schneiden. |
| 12 | `s6.c12` | Auf seinen Trainingsdaten erreicht er 100 Prozent, auf neuen Lieferungen nur 78 %. |
| 13 | `s6.c13` | Das ist Overfitting: Er hat das Rauschen auswendig gelernt. |
| 14 | `s7.c14` | Begrenz die Tiefe, oder verlang eine Mindestzahl an Lieferungen pro Blatt. |
| 15 | `s7.c15` | Hier funktioniert eine Tiefe von 2 auf neuen Daten am besten. |
| 16 | `s8.c16` | Bäume sind leicht zu erklären und brauchen keine Skalierung der Merkmale. |
| 17 | `s8.c17` | Aber ein einzelner Baum ist instabil: Kleine Änderungen an den Daten können ihn stark verändern. Random Forests lösen das. |
| 18 | `s9.c18` | Kurz gesagt: Stell die Frage, die die Gruppen am besten trennt, wiederhol das, und hör auf, bevor er auswendig lernt. |
| 19 | `s9.c19` | Folge mir für mehr Machine Learning, visualisiert. |
