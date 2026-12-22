# Google Gemini TTS script — Random Forests (de)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Hier sind 300 Flüge, mit Abflugzeit, Windgeschwindigkeit und Betrieb am Flughafen, und ob jeder davon verspätet war. |
| 2 | `s1.c2` | Können wir vorhersagen, welche Flüge sich verspäten? |
| 3 | `s2.c3` | Ein Entscheidungsbaum ist ein guter Anfang, aber er ist fragil. Ändere die Daten ein wenig, und du bekommst womöglich einen ganz anderen Baum. |
| 4 | `s2.c4` | Das ist hohe Varianz: Der Baum overfittet. |
| 5 | `s3.c5` | Ein Random Forest lässt viele Bäume wachsen, jeden auf einer anderen Zufallsstichprobe der Zeilen, gezogen mit Zurücklegen. |
| 6 | `s3.c6` | Das nennt man Bootstrapping. Jede Stichprobe lässt etwa ein Drittel der Zeilen aus. |
| 7 | `s4.c7` | Es gibt eine zweite Dosis Zufall. Bei jedem Split darf ein Baum nur aus ein paar zufälligen Merkmalen wählen. |
| 8 | `s4.c8` | So verlässt sich nicht jeder Baum auf dasselbe starke Merkmal, und die Bäume sind sich auf nützliche Weise uneinig. |
| 9 | `s5.c9` | Zur Vorhersage stimmt jeder Baum ab. 78 von 100 Bäumen sagen, dieser Flug wird verspätet sein, also sagt der Forest: verspätet. |
| 10 | `s5.c10` | Für Zahlen bildet er stattdessen den Mittelwert der Bäume. |
| 11 | `s6.c11` | Jeder Baum macht seine eigenen Fehler, und das Mitteln hebt viele davon auf. Ein Baum liegt bei 76 % der neuen Flüge richtig. Der Forest bei 82 %. |
| 12 | `s6.c12` | Mehr Bäume führen nicht zu Overfitting. Die Genauigkeit pendelt sich einfach ein. |
| 13 | `s7.c13` | Die Zeilen, die ein Baum nie gesehen hat, liefern einen kostenlosen Testwert, die Out-of-Bag-Schätzung. Hier sind es 80 %, nah am echten Testwert. |
| 14 | `s8.c14` | Der Preis: Du verlierst den einzelnen, lesbaren Baum. Ein Forest ist schwerer zu erklären und langsamer. |
| 15 | `s9.c15` | Kurz gesagt: zufällige Zeilen, zufällige Merkmale, viele Bäume, eine Abstimmung. |
| 16 | `s9.c16` | Folge mir für mehr Machine Learning, visualisiert. |
