# Google Gemini TTS script — Hauptkomponentenanalyse (de)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Echte Datensätze können Hunderte Spalten haben, und viele sagen fast dasselbe, wie Körpergröße und Armspannweite. |
| 2 | `s1.c2` | Können wir die Geschichte behalten und die Wiederholung weglassen? |
| 3 | `s2.c3` | Such die Richtung, in der die Daten am stärksten streuen. |
| 4 | `s2.c4` | Das ist die erste Hauptkomponente. |
| 5 | `s3.c5` | Projizier jeden Punkt auf diese Gerade, und eine Zahl ersetzt zwei. |
| 6 | `s3.c6` | Hier behält sie 96 % der Streuung. |
| 7 | `s4.c7` | Die zweite Komponente steht im rechten Winkel zur ersten und erfasst den Rest. |
| 8 | `s4.c8` | Zusammen beschreiben sie die Daten vollständig, nur aus einem besseren Blickwinkel. |
| 9 | `s5.c9` | Jetzt nehmen wir Bilder handgeschriebener Ziffern: 8 mal 8 Pixel, also 64 Spalten. |
| 10 | `s5.c10` | Die ersten paar Komponenten tragen den Großteil der Information. |
| 11 | `s5.c11` | Hier behalten 10 Komponenten 74 % davon. |
| 12 | `s6.c12` | Drück alles auf zwei Komponenten zusammen, dann siehst du es endlich und erkennst Gruppen. |
| 13 | `s7.c13` | Wie K-Means reagiert PCA empfindlich auf Einheiten. Euro erdrücken Prozente. |
| 14 | `s7.c14` | Standardisiere zuerst deine Merkmale. |
| 15 | `s8.c15` | Der Haken: Jede Komponente ist eine Mischung der ursprünglichen Spalten und daher schwerer zu erklären. |
| 16 | `s8.c16` | Und PCA findet nur geradlinige Muster. |
| 17 | `s9.c17` | Kurz gesagt: Finde die Richtungen der größten Streuung, behalte die ersten paar, und skaliere zuerst. |
| 18 | `s9.c18` | Folge mir für mehr Machine Learning, visualisiert. |
