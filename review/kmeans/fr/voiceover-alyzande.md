# Voiceover script — Clustering K-means (fr) — Alyzande

Version 1 · 29 lines · 343 words · about 149 s of video.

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

`kmeans-fr-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Clustering K-means

**1.** Voici 60 points de données. Aucun n'a d'étiquette.  <sub>`s1.c1`</sub>

⏸

**2.** Un algorithme peut-il trouver les groupes tout seul ?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Regrouper les données en K clusters

**3.** K-means répartit les données en K clusters, chacun avec un centre, appelé centroïde.  <sub>`s2.c1`</sub>

⏸

**4.** L'objectif : garder chaque point près de son centroïde, en minimisant la somme des distances au carré.  <sub>`s2.c3`</sub>

⏸⏸

### Scene 3 · Placer K centroïdes

**5.** D'abord, choisissez K. Ici, K vaut 3.  <sub>`s3.c1`</sub>

⏸

**6.** Puis placez 3 centroïdes au hasard.  <sub>`s3.c2`</sub>

⏸

**7.** Les bibliothèques utilisent un départ plus malin, K-means plus plus, mais le hasard suffit à montrer l'idée.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · Le plus proche l'emporte

**8.** Étape un, l'affectation : chaque point rejoint le centroïde le plus proche.  <sub>`s4.c1`</sub>

⏸

**9.** Les pointillés marquent le territoire de chaque centroïde.  <sub>`s4.c2`</sub>

⏸⏸

### Scene 5 · Cap sur la moyenne

**10.** Étape deux, la mise à jour : chaque centroïde se déplace vers la moyenne de ses points.  <sub>`s5.c1`</sub>

⏸

**11.** La somme des distances au carré passe de 407 à 249.  <sub>`s5.c2`</sub>

⏸⏸

### Scene 6 · Jusqu'à ce que rien ne change

**12.** Puis on répète : des points changent de cluster, et les centroïdes suivent.  <sub>`s6.c1`</sub>

⏸

**13.** À chaque tour, moins de points bougent.  <sub>`s6.c2`</sub>

⏸

**14.** Au tour 4, plus rien ne change : l'algorithme a convergé.  <sub>`s6.c3`</sub>

⏸⏸

### Scene 7 · Combien de clusters ?

**15.** Mais comment choisir K ?  <sub>`s7.c1`</sub>

⏸

**16.** Voici les mêmes données, avec K de un à six.  <sub>`s7.c2`</sub>

⏸

**17.** Plus il y a de clusters, plus l'ajustement est serré : la plus petite distance n'est donc pas la réponse.  <sub>`s7.c3`</sub>

⏸⏸

### Scene 8 · La méthode du coude

**18.** Tracez la somme des distances au carré pour chaque K.  <sub>`s8.c1`</sub>

⏸

**19.** Elle chute fortement, puis se stabilise.  <sub>`s8.c2`</sub>

⏸

**20.** La cassure, ou coude, à K égal 3, est un bon choix.  <sub>`s8.c3`</sub>

⏸

**21.** Les vraies données sont rarement aussi nettes : prenez le coude comme un repère, pas comme une règle.  <sub>`s8.c4`</sub>

⏸⏸

### Scene 9 · Segmentation client

**22.** En pratique, regroupez des clients selon leurs visites par mois et leur dépense par visite,  <sub>`s9.c1`</sub>

⏸

**23.** et trois segments apparaissent : visiteurs occasionnels, habitués fidèles et gros dépensiers.  <sub>`s9.c2`</sub>

⏸⏸

### Scene 10 · Mettez vos variables à l'échelle

**24.** Un piège : K-means compare des distances brutes.  <sub>`s10.c1`</sub>

⏸

**25.** Sans mise à l'échelle, la dépense en euros écrase les visites, et les segments sont faux. Standardisez d'abord, et on les retrouve.  <sub>`s10.c2`</sub>

⏸

**26.** K-means est aussi sensible aux valeurs aberrantes, et suppose des clusters ronds de taille similaire.  <sub>`s10.c4`</sub>

⏸⏸

### Scene 11 · K-means en bref

**27.** En résumé : choisir K, affecter, mettre à jour, et répéter jusqu'à ce que rien ne change.  <sub>`s11.c1`</sub>

⏸

**28.** Mettez vos variables à l'échelle, et choisissez K avec soin.  <sub>`s11.c2`</sub>

⏸

**29.** Abonnez-vous pour plus de machine learning, visualisé.  <sub>`s11.c3`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
