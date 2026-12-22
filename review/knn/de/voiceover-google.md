# Google Gemini TTS script — k-nächste Nachbarn (de)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Hier sind 40 Songs aus einer Streaming-App, nach Tempo und Energie, jeder in einer Workout- oder einer Chill-Playlist. |
| 2 | `s1.c2` | Ein neuer Song kommt dazu. In welche Playlist gehört er? |
| 3 | `s2.c3` | k-nächste Nachbarn hat eine einfache Antwort: Finde die 5 Songs, die ihm am nächsten sind, und lass sie abstimmen. |
| 4 | `s2.c4` | 4 der 5 sind Workout-Songs. Also kommt der neue Song in die Workout-Playlist. |
| 5 | `s3.c5` | Es gibt keinen Trainingsschritt. Das Modell merkt sich einfach jedes Beispiel und erledigt die ganze Arbeit erst, wenn eine Frage kommt. |
| 6 | `s4.c6` | Nähe wird als Abstand gemessen, also skaliere zuerst deine Merkmale. |
| 7 | `s4.c7` | In rohen Einheiten übertönt das Tempo die Energie, und die Nachbarn sind die falschen Songs. |
| 8 | `s5.c8` | Die Wahl von k ist wichtig. Mit k gleich eins zählt jeder Song, auch Ausreißer, und die Grenze ist zackig. Das ist Overfitting. |
| 9 | `s5.c9` | Mit einem sehr großen k ist die Grenze zu glatt und übersieht echte Details. Das ist Underfitting. |
| 10 | `s5.c10` | Nimm bei zwei Klassen ein ungerades k, um Gleichstände zu vermeiden, und wähle seinen Wert per Kreuzvalidierung. |
| 11 | `s6.c11` | Es kann auch Zahlen vorhersagen. Mittle die Bewertungen der Nachbarn, und der neue Song bekommt vorhergesagt 3,8 Sterne. |
| 12 | `s7.c12` | Der Haken: Jede Vorhersage misst den Abstand zu jedem gespeicherten Beispiel. Bei Millionen Songs ist das ohne clevere Indizierung langsam. |
| 13 | `s8.c13` | Die Idee steckt hinter „Mehr davon“-Empfehlungen, und hinter dem Auffüllen fehlender Werte aus ähnlichen Zeilen. |
| 14 | `s9.c14` | Kurz gesagt: Merk dir die Beispiele, skaliere die Merkmale, finde die k nächsten und lass sie abstimmen. |
| 15 | `s9.c15` | Folge mir für mehr Machine Learning, visualisiert. |
