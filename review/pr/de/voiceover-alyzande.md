# Voiceover script — Precision und Recall (de) — Alyzande

Version 1 · 20 lines · 217 words · about 110 s of video.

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

`pr-de-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Precision und Recall

**1.** Stell dir 1.000 Kartenzahlungen vor, und 10 davon sind Betrug.  <sub>`s1.c1`</sub>

⏸

**2.** Ein Modell, das „nie Betrug“ sagt, ist zu 99 % genau, und völlig nutzlos.  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Teile die Vorhersagen in vier

**3.** Teile die Vorhersagen also in vier Gruppen.  <sub>`s2.c3`</sub>

⏸

**4.** Erkannter Betrug: richtig positiv. Markierte echte Zahlungen: falsch positiv.  <sub>`s2.c4`</sub>

⏸

**5.** Übersehener Betrug: falsch negativ. Und unbehelligte echte Zahlungen: richtig negativ.  <sub>`s2.c5`</sub>

⏸⏸

### Scene 3 · Von den Markierten: wie viele?

**6.** Die Precision fragt: Von den markierten Zahlungen, wie viele waren wirklich Betrug?  <sub>`s3.c6`</sub>

⏸

**7.** Hier 8 von 14: 57 %.  <sub>`s3.c7`</sub>

⏸⏸

### Scene 4 · Wie viel Betrug erwischt?

**8.** Der Recall fragt: Wie viel vom gesamten Betrug haben wir erwischt?  <sub>`s4.c8`</sub>

⏸

**9.** Hier 8 von 10: 80 %.  <sub>`s4.c9`</sub>

⏸⏸

### Scene 5 · Wähle die Schwelle

**10.** Das Modell gibt jeder Zahlung einen Risikoscore, und wir wählen die Schwelle.  <sub>`s5.c10`</sub>

⏸

**11.** Senkst du sie, erwischst du mehr Betrug, markierst aber mehr gute Kunden.  <sub>`s5.c11`</sub>

⏸

**12.** Hebst du sie, markierst du weniger gute Kunden, übersiehst aber mehr Betrug.  <sub>`s5.c12`</sub>

⏸⏸

### Scene 6 · Beides maximal geht nicht

**13.** Beides zu maximieren geht meist nicht. Diese Kurve zeigt den Zielkonflikt.  <sub>`s6.c13`</sub>

⏸⏸

### Scene 7 · Welcher Fehler kostet mehr?

**14.** Ein Spamfilter braucht eine hohe Precision, damit keine echten E-Mails im Papierkorb landen.  <sub>`s7.c14`</sub>

⏸

**15.** Ein Screening auf eine häufige Krankheit wie Diabetes braucht einen hohen Recall: Ein Fehlalarm bedeutet einen zweiten Test, ein übersehener Fall bleibt unbehandelt.  <sub>`s7.c15`</sub>

⏸⏸

### Scene 8 · Der F1-Score

**16.** Um beides in einer Zahl zusammenzufassen, nimm den F1-Score, eine Balance aus beiden.  <sub>`s8.c16`</sub>

⏸

**17.** Hier liegt der F1-Score bei 0,67.  <sub>`s8.c17`</sub>

⏸⏸

### Scene 9 · Precision und Recall kurz gefasst

**18.** Zusammengefasst: Die Genauigkeit kann täuschen, wenn eine Klasse selten ist.  <sub>`s9.c18`</sub>

⏸

**19.** Prüfe Precision und Recall, und wähle die Schwelle nach den Kosten jedes Fehlers.  <sub>`s9.c19`</sub>

⏸

**20.** Folge mir für mehr Machine Learning, visualisiert.  <sub>`s9.c20`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
