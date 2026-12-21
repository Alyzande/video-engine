# Voiceover script — K-Means-Clustering (de) — Alyzande

Version 1 · 29 lines · 300 words · about 147 s of video.

## Before you press record

1. **Audacity settings:** Project Rate **48000 Hz**, recording channels **1 (Mono)**. Input level so your loudest words peak around **−12 dB** (the meter should never hit 0).
2. Quiet room, phone on silent, a glass of water. Soft furnishings help.
3. Microphone about a hand-span (15–20 cm) from your mouth, slightly off to the side.
4. Press record, then stay silent for **3 seconds** (room tone — the tool uses it to measure background noise).

## How to read it

- Read in **one take**, top to bottom, at a relaxed teaching pace.
- **⏸** means pause: **count two in your head** (about 1.5 s). The splitting tool cuts the recording at these pauses, so please don't skip them — and try not to pause that long mid-line.
- **⏸⏸** between scenes: pause a little longer (count three).
- **Mistake?** Stop, pause (count three), and say the **whole line again** from its start. Keep going. You can either delete the bad attempt in Audacity afterwards, or leave it and tell me the line number; I'll cut it out.
- Commas are breaths, not pauses.
- End with 3 seconds of silence, then stop.

## Export

File → Export → Export as WAV, **signed 16-bit PCM**, mono. Name it:

`kmeans-de-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · K-Means-Clustering

**1.** Hier sind 60 Datenpunkte. Keiner davon hat ein Label.  <sub>`s1.c1`</sub>

⏸

**2.** Kann ein Algorithmus die Gruppen selbst finden?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Daten in K Cluster gruppieren

**3.** K-Means teilt Daten in K Cluster auf, jeden mit einem Mittelpunkt, dem Zentroid.  <sub>`s2.c1`</sub>

⏸

**4.** Das Ziel: Jeder Punkt soll nah an seinem Zentroid liegen. Dazu wird die Summe der quadrierten Abstände minimiert.  <sub>`s2.c3`</sub>

⏸⏸

### Scene 3 · K Zentroide platzieren

**5.** Wähle zuerst K. Hier ist es 3.  <sub>`s3.c1`</sub>

⏸

**6.** Platziere dann 3 Zentroide zufällig.  <sub>`s3.c2`</sub>

⏸

**7.** Bibliotheken nutzen einen klügeren Start, K-Means plus plus, aber der Zufall zeigt die Idee.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · Der nächste Zentroid gewinnt

**8.** Schritt eins, Zuordnen: Jeder Punkt schließt sich seinem nächsten Zentroid an.  <sub>`s4.c1`</sub>

⏸

**9.** Gestrichelte Linien markieren das Gebiet jedes Zentroids.  <sub>`s4.c2`</sub>

⏸⏸

### Scene 5 · Ab zum Mittelwert

**10.** Schritt zwei, Aktualisieren: Jeder Zentroid wandert zum Mittelwert seiner Punkte.  <sub>`s5.c1`</sub>

⏸

**11.** Die Summe der quadrierten Abstände sinkt von 407 auf 249.  <sub>`s5.c2`</sub>

⏸⏸

### Scene 6 · Bis sich nichts mehr ändert

**12.** Dann wiederholen: Punkte wechseln den Cluster, und die Zentroide folgen.  <sub>`s6.c1`</sub>

⏸

**13.** Mit jeder Runde bewegen sich weniger Punkte.  <sub>`s6.c2`</sub>

⏸

**14.** In Runde 4 ändert sich nichts mehr: Der Algorithmus ist konvergiert.  <sub>`s6.c3`</sub>

⏸⏸

### Scene 7 · Wie viele Cluster?

**15.** Aber wie wählst du K?  <sub>`s7.c1`</sub>

⏸

**16.** Hier sind dieselben Daten mit K von eins bis sechs.  <sub>`s7.c2`</sub>

⏸

**17.** Mehr Cluster passen immer enger, also ist der kleinste Abstand nicht die Antwort.  <sub>`s7.c3`</sub>

⏸⏸

### Scene 8 · Die Ellbogenmethode

**18.** Trage die Summe der quadrierten Abstände für jedes K auf.  <sub>`s8.c1`</sub>

⏸

**19.** Sie fällt erst steil ab und flacht dann ab.  <sub>`s8.c2`</sub>

⏸

**20.** Der Knick, der Ellbogen, bei K gleich 3, ist eine gute Wahl.  <sub>`s8.c3`</sub>

⏸

**21.** Echte Daten sind selten so ordentlich: Nimm den Ellbogen als Richtwert, nicht als Regel.  <sub>`s8.c4`</sub>

⏸⏸

### Scene 9 · Kundensegmentierung

**22.** In der Praxis: Clustere Kunden nach Besuchen pro Monat und Ausgaben pro Besuch,  <sub>`s9.c1`</sub>

⏸

**23.** und es zeigen sich drei Segmente: Gelegenheitskunden, Stammkunden und Großeinkäufer.  <sub>`s9.c2`</sub>

⏸⏸

### Scene 10 · Skaliere deine Merkmale

**24.** Ein Haken: K-Means vergleicht rohe Abstände.  <sub>`s10.c1`</sub>

⏸

**25.** Unskaliert überdecken die Ausgaben in Euro die Besuche, und die Segmente stimmen nicht. Standardisiere zuerst, dann werden sie gefunden.  <sub>`s10.c2`</sub>

⏸

**26.** Außerdem wird es von Ausreißern verzerrt und erwartet runde Cluster ähnlicher Größe.  <sub>`s10.c4`</sub>

⏸⏸

### Scene 11 · K-Means in Kürze

**27.** Kurz gesagt: K wählen, zuordnen, aktualisieren und wiederholen, bis sich nichts mehr ändert.  <sub>`s11.c1`</sub>

⏸

**28.** Skaliere deine Merkmale und wähle K mit Bedacht.  <sub>`s11.c2`</sub>

⏸

**29.** Folge mir für mehr Machine Learning, visualisiert.  <sub>`s11.c3`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
