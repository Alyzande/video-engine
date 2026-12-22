# Google Gemini TTS script — Konfusionsmatrix (de)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Die Wildkameras eines Naturschutzvereins machen jede Nacht Tausende Fotos. Ein Modell beschriftet jedes davon: Fuchs, Dachs, Igel oder leer. |
| 2 | `s1.c2` | Es ist zu 95 % genau. Klingt gut. Aber welche Fehler macht es? |
| 3 | `s2.c3` | Eine Konfusionsmatrix sortiert jede Vorhersage in ein Raster. Jede Zeile ist die wahre Antwort, jede Spalte die Vorhersage des Modells. |
| 4 | `s2.c4` | Richtige Antworten landen auf der Diagonale. Alles außerhalb der Diagonale ist ein Fehler. |
| 5 | `s3.c5` | Jetzt siehst du genau, welche Verwechslungen passieren. 11 Dachse wurden für Igel gehalten: Beide sind nachts klein, flach und grau. |
| 6 | `s3.c6` | Lies entlang einer Zeile für den Recall: Von allen echten Dachsen wurden nur 60 % gefunden. |
| 7 | `s3.c7` | Lies entlang einer Spalte für die Precision: Von allem, was als Igel erkannt wurde, waren 45 % wirklich welche. |
| 8 | `s4.c8` | Hier ist die Falle. 90 % der Fotos sind leer. |
| 9 | `s4.c9` | Ein nutzloses Modell, das immer „leer“ sagt, ist zu 90 % genau und findet nie ein einziges Tier. |
| 10 | `s5.c10` | Seine Konfusionsmatrix verrät es: eine volle Spalte, und null Recall für jedes Tier. |
| 11 | `s5.c11` | Wenn also eine Klasse dominiert, schau dir die Matrix an, nicht nur die Genauigkeit. |
| 12 | `s6.c12` | Zeig bei seltenen Klassen jede Zeile in Prozent. Dann sind die Fehler bei einem seltenen Tier so leicht zu sehen wie bei einem häufigen. |
| 13 | `s7.c13` | Die Matrix zeigt dir, wo du verbessern kannst: hier mit mehr Nachtfotos von Dachsen und Igeln. |
| 14 | `s7.c14` | Und sie lässt dich Fehler nach ihren Kosten gewichten. |
| 15 | `s8.c15` | Kurz gesagt: Zeilen sind die Wahrheit, Spalten die Vorhersagen, die Diagonale ist richtig, und Genauigkeit kann ein nutzloses Modell verbergen. |
| 16 | `s8.c16` | Folge mir für mehr Machine Learning, visualisiert. |
