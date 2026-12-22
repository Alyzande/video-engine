# Voiceover script — Validation croisée (fr) — Alyzande

Version 1 · 16 lines · 265 words · about 116 s of video.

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

`cv-fr-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Validation croisée

**1.** Une salle de sport veut prédire lesquels de ses 250 adhérents vont renouveler leur abonnement.  <sub>`s1.c1`</sub>

⏸

**2.** On garde de côté des adhérents pour tester le modèle. Mais lesquels ?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Un découpage, c'est de la chance

**3.** Découpez les données au hasard, et le score dépend des adhérents tombés dans le jeu de test.  <sub>`s2.c3`</sub>

⏸

**4.** Cinq découpages différents donnent entre 73 % et 93 %. Un découpage peut être chanceux, ou malchanceux.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Chaque bloc passe à son tour

**5.** La validation croisée règle ce problème. Divisez les données en 5 parts égales, appelées blocs.  <sub>`s3.c5`</sub>

⏸

**6.** Entraînez sur quatre, testez sur le cinquième. Puis faites tourner, jusqu'à ce que chaque bloc ait servi de test une fois.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Cinq scores, pas un

**7.** Vous obtenez 5 scores au lieu d'un. Leur moyenne, 85 %, est une estimation plus stable.  <sub>`s4.c7`</sub>

⏸

**8.** Et leur dispersion, plus ou moins 3 %, vous dit quelle confiance lui accorder.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Réglez sur les blocs

**9.** C'est aussi comme ça qu'on choisit les réglages, comme le k des k plus proches voisins.  <sub>`s5.c9`</sub>

⏸

**10.** Essayez chaque valeur, validez chacune par validation croisée, et gardez la meilleure. Ici, k égal 25.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · Mettez le test sous clé

**11.** Avant tout cela, mettez de côté un jeu de test final, sous clé. Ne l'utilisez qu'une fois, tout à la fin.  <sub>`s6.c11`</sub>

⏸⏸

### Scene 7 · Classes rares et temps

**12.** Si une classe est rare, utilisez des blocs stratifiés, pour que chaque bloc garde le même mélange.  <sub>`s7.c12`</sub>

⏸

**13.** Pour des données dans le temps, ne mélangez jamais. Entraînez sur le passé et testez sur l'avenir, sinon il y a fuite.  <sub>`s7.c13`</sub>

⏸⏸

### Scene 8 · Cinq blocs, cinq modèles

**14.** Le coût, c'est le temps : 5 blocs, c'est 5 modèles à entraîner.  <sub>`s8.c14`</sub>

⏸⏸

### Scene 9 · La validation croisée en bref

**15.** En bref : faites tourner le jeu de test, faites la moyenne des scores, réglez sur les blocs, et gardez un test final sous clé.  <sub>`s9.c15`</sub>

⏸

**16.** Abonnez-vous pour plus de machine learning, visualisé.  <sub>`s9.c16`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
