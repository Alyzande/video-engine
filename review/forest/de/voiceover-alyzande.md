# Voiceover script — Random Forests (de) — Alyzande

Version 1 · 16 lines · 248 words · about 120 s of video.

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

`forest-de-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Random Forests

**1.** Hier sind 300 Flüge, mit Abflugzeit, Windgeschwindigkeit und Betrieb am Flughafen, und ob jeder davon verspätet war.  <sub>`s1.c1`</sub>

⏸

**2.** Können wir vorhersagen, welche Flüge sich verspäten?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Andere Daten, anderer Baum

**3.** Ein Entscheidungsbaum ist ein guter Anfang, aber er ist fragil. Ändere die Daten ein wenig, und du bekommst womöglich einen ganz anderen Baum.  <sub>`s2.c3`</sub>

⏸

**4.** Das ist hohe Varianz: Der Baum overfittet.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Viele leicht verschiedene Datensätze

**5.** Ein Random Forest lässt viele Bäume wachsen, jeden auf einer anderen Zufallsstichprobe der Zeilen, gezogen mit Zurücklegen.  <sub>`s3.c5`</sub>

⏸

**6.** Das nennt man Bootstrapping. Jede Stichprobe lässt etwa ein Drittel der Zeilen aus.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Eine zweite Dosis Zufall

**7.** Es gibt eine zweite Dosis Zufall. Bei jedem Split darf ein Baum nur aus ein paar zufälligen Merkmalen wählen.  <sub>`s4.c7`</sub>

⏸

**8.** So verlässt sich nicht jeder Baum auf dasselbe starke Merkmal, und die Bäume sind sich auf nützliche Weise uneinig.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Jeder Baum stimmt ab

**9.** Zur Vorhersage stimmt jeder Baum ab. 78 von 100 Bäumen sagen, dieser Flug wird verspätet sein, also sagt der Forest: verspätet.  <sub>`s5.c9`</sub>

⏸

**10.** Für Zahlen bildet er stattdessen den Mittelwert der Bäume.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · Fehler heben sich auf

**11.** Jeder Baum macht seine eigenen Fehler, und das Mitteln hebt viele davon auf. Ein Baum liegt bei 76 % der neuen Flüge richtig. Der Forest bei 82 %.  <sub>`s6.c11`</sub>

⏸

**12.** Mehr Bäume führen nicht zu Overfitting. Die Genauigkeit pendelt sich einfach ein.  <sub>`s6.c12`</sub>

⏸⏸

### Scene 7 · Teste an den ausgelassenen Zeilen

**13.** Die Zeilen, die ein Baum nie gesehen hat, liefern einen kostenlosen Testwert, die Out-of-Bag-Schätzung. Hier sind es 80 %, nah am echten Testwert.  <sub>`s7.c13`</sub>

⏸⏸

### Scene 8 · Genauigkeit oder Erklärbarkeit

**14.** Der Preis: Du verlierst den einzelnen, lesbaren Baum. Ein Forest ist schwerer zu erklären und langsamer.  <sub>`s8.c14`</sub>

⏸⏸

### Scene 9 · Random Forests kurz gefasst

**15.** Kurz gesagt: zufällige Zeilen, zufällige Merkmale, viele Bäume, eine Abstimmung.  <sub>`s9.c15`</sub>

⏸

**16.** Folge mir für mehr Machine Learning, visualisiert.  <sub>`s9.c16`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
