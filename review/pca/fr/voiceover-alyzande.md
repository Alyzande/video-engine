# Voiceover script — Analyse en composantes principales (fr) — Alyzande

Version 1 · 18 lines · 204 words · about 92 s of video.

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

`pca-fr-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Analyse en composantes principales

**1.** Les vrais jeux de données peuvent avoir des centaines de colonnes, et beaucoup disent presque la même chose, comme la taille et l'envergure d'une personne.  <sub>`s1.c1`</sub>

⏸

**2.** Peut-on garder l'histoire, et supprimer la répétition ?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Trouvez la direction de plus grande dispersion

**3.** Cherchez la direction dans laquelle les données s'étalent le plus.  <sub>`s2.c3`</sub>

⏸

**4.** C'est la première composante principale.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Un nombre au lieu de deux

**5.** Projetez chaque point sur cette droite, et un nombre remplace deux.  <sub>`s3.c5`</sub>

⏸

**6.** Ici, elle conserve 96 % de la variation.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · À angle droit

**7.** La deuxième composante est à angle droit de la première, et capte ce qui reste.  <sub>`s4.c7`</sub>

⏸

**8.** Ensemble, elles décrivent entièrement les données, simplement sous un meilleur angle.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Quelques composantes portent l'essentiel

**9.** Prenons maintenant des images de chiffres manuscrits : 8 pixels sur 8, soit 64 colonnes.  <sub>`s5.c9`</sub>

⏸

**10.** Les premières composantes portent l'essentiel de l'information.  <sub>`s5.c10`</sub>

⏸

**11.** Ici, 10 composantes en conservent 74 %.  <sub>`s5.c11`</sub>

⏸⏸

### Scene 6 · 64 colonnes, vues en 2

**12.** Réduisez à deux composantes, et vous pouvez enfin les voir, et repérer des groupes.  <sub>`s6.c12`</sub>

⏸⏸

### Scene 7 · Les euros écrasent les pourcentages

**13.** Comme le K-means, l'ACP est sensible aux unités. Les euros écrasent les pourcentages.  <sub>`s7.c13`</sub>

⏸

**14.** Standardisez d'abord vos variables.  <sub>`s7.c14`</sub>

⏸⏸

### Scene 8 · Plus difficile à expliquer

**15.** Le revers : chaque composante est un mélange des colonnes d'origine, donc plus difficile à expliquer.  <sub>`s8.c15`</sub>

⏸

**16.** Et l'ACP ne trouve que des tendances en ligne droite.  <sub>`s8.c16`</sub>

⏸⏸

### Scene 9 · L'ACP en bref

**17.** En résumé : trouvez les directions de plus grande dispersion, gardez les premières, et mettez d'abord à l'échelle.  <sub>`s9.c17`</sub>

⏸

**18.** Abonnez-vous pour plus de machine learning, visualisé.  <sub>`s9.c18`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
