# Google Gemini TTS script — K-Means-Clustering (de)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Hier sind 60 Datenpunkte. Keiner davon hat ein Label. |
| 2 | `s1.c2` | Kann ein Algorithmus die Gruppen selbst finden? |
| 3 | `s2.c1` | K-Means teilt Daten in K Cluster auf, jeden mit einem Mittelpunkt, dem Zentroid. |
| 4 | `s2.c3` | Das Ziel: Jeder Punkt soll nah an seinem Zentroid liegen. Dazu wird die Summe der quadrierten Abstände minimiert. |
| 5 | `s3.c1` | Wähle zuerst K. Hier ist es 3. |
| 6 | `s3.c2` | Platziere dann 3 Zentroide zufällig. |
| 7 | `s3.c3` | Bibliotheken nutzen einen klügeren Start, K-Means plus plus, aber der Zufall zeigt die Idee. |
| 8 | `s4.c1` | Schritt eins, Zuordnen: Jeder Punkt schließt sich seinem nächsten Zentroid an. |
| 9 | `s4.c2` | Gestrichelte Linien markieren das Gebiet jedes Zentroids. |
| 10 | `s5.c1` | Schritt zwei, Aktualisieren: Jeder Zentroid wandert zum Mittelwert seiner Punkte. |
| 11 | `s5.c2` | Die Summe der quadrierten Abstände sinkt von 407 auf 249. |
| 12 | `s6.c1` | Dann wiederholen: Punkte wechseln den Cluster, und die Zentroide folgen. |
| 13 | `s6.c2` | Mit jeder Runde bewegen sich weniger Punkte. |
| 14 | `s6.c3` | In Runde 4 ändert sich nichts mehr: Der Algorithmus ist konvergiert. |
| 15 | `s7.c1` | Aber wie wählst du K? |
| 16 | `s7.c2` | Hier sind dieselben Daten mit K von eins bis sechs. |
| 17 | `s7.c3` | Mehr Cluster passen immer enger, also ist der kleinste Abstand nicht die Antwort. |
| 18 | `s8.c1` | Trage die Summe der quadrierten Abstände für jedes K auf. |
| 19 | `s8.c2` | Sie fällt erst steil ab und flacht dann ab. |
| 20 | `s8.c3` | Der Knick, der Ellbogen, bei K gleich 3, ist eine gute Wahl. |
| 21 | `s8.c4` | Echte Daten sind selten so ordentlich: Nimm den Ellbogen als Richtwert, nicht als Regel. |
| 22 | `s9.c1` | In der Praxis: Clustere Kunden nach Besuchen pro Monat und Ausgaben pro Besuch, |
| 23 | `s9.c2` | und es zeigen sich drei Segmente: Gelegenheitskunden, Stammkunden und Großeinkäufer. |
| 24 | `s10.c1` | Ein Haken: K-Means vergleicht rohe Abstände. |
| 25 | `s10.c2` | Unskaliert überdecken die Ausgaben in Euro die Besuche, und die Segmente stimmen nicht. Standardisiere zuerst, dann werden sie gefunden. |
| 26 | `s10.c4` | Außerdem wird es von Ausreißern verzerrt und erwartet runde Cluster ähnlicher Größe. |
| 27 | `s11.c1` | Kurz gesagt: K wählen, zuordnen, aktualisieren und wiederholen, bis sich nichts mehr ändert. |
| 28 | `s11.c2` | Skaliere deine Merkmale und wähle K mit Bedacht. |
| 29 | `s11.c3` | Folge mir für mehr Machine Learning, visualisiert. |
