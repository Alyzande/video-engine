# Voiceover script — Mise à l'échelle des variables (fr) — Alyzande

Version 1 · 17 lines · 241 words · about 106 s of video.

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

`scaling-fr-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Mise à l'échelle des variables

**1.** Voici 40 voitures d'occasion, selon leur kilométrage et leur âge.  <sub>`s1.c1`</sub>

⏸

**2.** Quelle voiture ressemble le plus à celle-ci : A, ou B ?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Les kilomètres écrasent les années

**3.** Beaucoup de modèles mesurent la ressemblance par une distance.  <sub>`s2.c3`</sub>

⏸

**4.** Mais en unités brutes, mille kilomètres comptent mille fois plus qu'une année d'âge.  <sub>`s2.c4`</sub>

⏸

**5.** Le kilométrage décide donc de tout, et l'âge est ignoré.  <sub>`s2.c5`</sub>

⏸⏸

### Scene 3 · Toutes les colonnes à la même échelle

**6.** La standardisation corrige cela : retirez la moyenne de chaque colonne, puis divisez par son écart-type.  <sub>`s3.c6`</sub>

⏸

**7.** Désormais, une unité veut dire un écart-type, dans chaque colonne.  <sub>`s3.c7`</sub>

⏸⏸

### Scene 4 · Maintenant, l'âge compte

**8.** Et la voiture la plus proche change, parce que l'âge compte enfin.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Une vallée plus ronde

**9.** La mise à l'échelle aide aussi l'entraînement. Sans elle, la descente de gradient zigzague au fond d'une vallée étroite.  <sub>`s5.c9`</sub>

⏸

**10.** Avec elle, la vallée est bien plus ronde, et le minimum est atteint en 5 pas au lieu de 224.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · Une seule valeur extrême

**11.** Autre option, la normalisation min-max ramène chaque colonne entre zéro et un.  <sub>`s6.c11`</sub>

⏸

**12.** Mais une seule valeur extrême, comme un taxi à 500 000 kilomètres, écrase tout le reste.  <sub>`s6.c12`</sub>

⏸⏸

### Scene 7 · Quels modèles en ont besoin ?

**13.** Les modèles fondés sur des distances ou des gradients en ont besoin : K-means, plus proches voisins, ACP et réseaux de neurones.  <sub>`s7.c13`</sub>

⏸

**14.** Les modèles à base d'arbres, non. Une coupure fonctionne pareil dans n'importe quelle unité.  <sub>`s7.c14`</sub>

⏸⏸

### Scene 8 · Ajustez le scaler sur l'entraînement

**15.** Et ajustez le scaler sur les données d'entraînement seulement, sinon le jeu de test fuit dans le modèle.  <sub>`s8.c15`</sub>

⏸⏸

### Scene 9 · La mise à l'échelle en bref

**16.** En résumé : standardisez pour les modèles à distances et à gradient, méfiez-vous des valeurs extrêmes, et ajustez sur l'entraînement seulement.  <sub>`s9.c16`</sub>

⏸

**17.** Abonnez-vous pour plus de machine learning, visualisé.  <sub>`s9.c17`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
