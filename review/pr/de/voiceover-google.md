# Google Gemini TTS script — Precision und Recall (de)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Stell dir 1.000 Kartenzahlungen vor, und 10 davon sind Betrug. |
| 2 | `s1.c2` | Ein Modell, das „nie Betrug“ sagt, ist zu 99 % genau, und völlig nutzlos. |
| 3 | `s2.c3` | Teile die Vorhersagen also in vier Gruppen. |
| 4 | `s2.c4` | Erkannter Betrug: richtig positiv. Markierte echte Zahlungen: falsch positiv. |
| 5 | `s2.c5` | Übersehener Betrug: falsch negativ. Und unbehelligte echte Zahlungen: richtig negativ. |
| 6 | `s3.c6` | Die Precision fragt: Von den markierten Zahlungen, wie viele waren wirklich Betrug? |
| 7 | `s3.c7` | Hier 8 von 14: 57 %. |
| 8 | `s4.c8` | Der Recall fragt: Wie viel vom gesamten Betrug haben wir erwischt? |
| 9 | `s4.c9` | Hier 8 von 10: 80 %. |
| 10 | `s5.c10` | Das Modell gibt jeder Zahlung einen Risikoscore, und wir wählen die Schwelle. |
| 11 | `s5.c11` | Senkst du sie, erwischst du mehr Betrug, markierst aber mehr gute Kunden. |
| 12 | `s5.c12` | Hebst du sie, markierst du weniger gute Kunden, übersiehst aber mehr Betrug. |
| 13 | `s6.c13` | Beides zu maximieren geht meist nicht. Diese Kurve zeigt den Zielkonflikt. |
| 14 | `s7.c14` | Ein Spamfilter braucht eine hohe Precision, damit keine echten E-Mails im Papierkorb landen. |
| 15 | `s7.c15` | Ein Screening auf eine häufige Krankheit wie Diabetes braucht einen hohen Recall: Ein Fehlalarm bedeutet einen zweiten Test, ein übersehener Fall bleibt unbehandelt. |
| 16 | `s8.c16` | Um beides in einer Zahl zusammenzufassen, nimm den F1-Score, eine Balance aus beiden. |
| 17 | `s8.c17` | Hier liegt der F1-Score bei 0,67. |
| 18 | `s9.c18` | Zusammengefasst: Die Genauigkeit kann täuschen, wenn eine Klasse selten ist. |
| 19 | `s9.c19` | Prüfe Precision und Recall, und wähle die Schwelle nach den Kosten jedes Fehlers. |
| 20 | `s9.c20` | Folge mir für mehr Machine Learning, visualisiert. |
