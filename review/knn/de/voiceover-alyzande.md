# Voiceover script — k-nächste Nachbarn (de) — Alyzande

Version 1 · 15 lines · 240 words · about 116 s of video.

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

`knn-de-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · k-nächste Nachbarn

**1.** Hier sind 40 Songs aus einer Streaming-App, nach Tempo und Energie, jeder in einer Workout- oder einer Chill-Playlist.  <sub>`s1.c1`</sub>

⏸

**2.** Ein neuer Song kommt dazu. In welche Playlist gehört er?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Lass die Nachbarn abstimmen

**3.** k-nächste Nachbarn hat eine einfache Antwort: Finde die 5 Songs, die ihm am nächsten sind, und lass sie abstimmen.  <sub>`s2.c3`</sub>

⏸

**4.** 4 der 5 sind Workout-Songs. Also kommt der neue Song in die Workout-Playlist.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Es merkt sich einfach alles

**5.** Es gibt keinen Trainingsschritt. Das Modell merkt sich einfach jedes Beispiel und erledigt die ganze Arbeit erst, wenn eine Frage kommt.  <sub>`s3.c5`</sub>

⏸⏸

### Scene 4 · Tempo übertönt Energie

**6.** Nähe wird als Abstand gemessen, also skaliere zuerst deine Merkmale.  <sub>`s4.c6`</sub>

⏸

**7.** In rohen Einheiten übertönt das Tempo die Energie, und die Nachbarn sind die falschen Songs.  <sub>`s4.c7`</sub>

⏸⏸

### Scene 5 · Zackig oder glatt?

**8.** Die Wahl von k ist wichtig. Mit k gleich eins zählt jeder Song, auch Ausreißer, und die Grenze ist zackig. Das ist Overfitting.  <sub>`s5.c8`</sub>

⏸

**9.** Mit einem sehr großen k ist die Grenze zu glatt und übersieht echte Details. Das ist Underfitting.  <sub>`s5.c9`</sub>

⏸

**10.** Nimm bei zwei Klassen ein ungerades k, um Gleichstände zu vermeiden, und wähle seinen Wert per Kreuzvalidierung.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · Mittle die Nachbarn

**11.** Es kann auch Zahlen vorhersagen. Mittle die Bewertungen der Nachbarn, und der neue Song bekommt vorhergesagt 3,8 Sterne.  <sub>`s6.c11`</sub>

⏸⏸

### Scene 7 · Jede Vorhersage prüft alles

**12.** Der Haken: Jede Vorhersage misst den Abstand zu jedem gespeicherten Beispiel. Bei Millionen Songs ist das ohne clevere Indizierung langsam.  <sub>`s7.c12`</sub>

⏸⏸

### Scene 8 · Wo du es triffst

**13.** Die Idee steckt hinter „Mehr davon“-Empfehlungen, und hinter dem Auffüllen fehlender Werte aus ähnlichen Zeilen.  <sub>`s8.c13`</sub>

⏸⏸

### Scene 9 · k-nächste Nachbarn kurz gefasst

**14.** Kurz gesagt: Merk dir die Beispiele, skaliere die Merkmale, finde die k nächsten und lass sie abstimmen.  <sub>`s9.c14`</sub>

⏸

**15.** Folge mir für mehr Machine Learning, visualisiert.  <sub>`s9.c15`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
