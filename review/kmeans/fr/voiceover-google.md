# Google Gemini TTS script — Clustering K-means (fr)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Voici 60 points de données. Aucun n'a d'étiquette. |
| 2 | `s1.c2` | Un algorithme peut-il trouver les groupes tout seul ? |
| 3 | `s2.c1` | K-means répartit les données en K clusters, chacun avec un centre, appelé centroïde. |
| 4 | `s2.c3` | L'objectif : garder chaque point près de son centroïde, en minimisant la somme des distances au carré. |
| 5 | `s3.c1` | D'abord, choisissez K. Ici, K vaut 3. |
| 6 | `s3.c2` | Puis placez 3 centroïdes au hasard. |
| 7 | `s3.c3` | Les bibliothèques utilisent un départ plus malin, K-means plus plus, mais le hasard suffit à montrer l'idée. |
| 8 | `s4.c1` | Étape un, l'affectation : chaque point rejoint le centroïde le plus proche. |
| 9 | `s4.c2` | Les pointillés marquent le territoire de chaque centroïde. |
| 10 | `s5.c1` | Étape deux, la mise à jour : chaque centroïde se déplace vers la moyenne de ses points. |
| 11 | `s5.c2` | La somme des distances au carré passe de 407 à 249. |
| 12 | `s6.c1` | Puis on répète : des points changent de cluster, et les centroïdes suivent. |
| 13 | `s6.c2` | À chaque tour, moins de points bougent. |
| 14 | `s6.c3` | Au tour 4, plus rien ne change : l'algorithme a convergé. |
| 15 | `s7.c1` | Mais comment choisir K ? |
| 16 | `s7.c2` | Voici les mêmes données, avec K de un à six. |
| 17 | `s7.c3` | Plus il y a de clusters, plus l'ajustement est serré : la plus petite distance n'est donc pas la réponse. |
| 18 | `s8.c1` | Tracez la somme des distances au carré pour chaque K. |
| 19 | `s8.c2` | Elle chute fortement, puis se stabilise. |
| 20 | `s8.c3` | La cassure, ou coude, à K égal 3, est un bon choix. |
| 21 | `s8.c4` | Les vraies données sont rarement aussi nettes : prenez le coude comme un repère, pas comme une règle. |
| 22 | `s9.c1` | En pratique, regroupez des clients selon leurs visites par mois et leur dépense par visite, |
| 23 | `s9.c2` | et trois segments apparaissent : visiteurs occasionnels, habitués fidèles et gros dépensiers. |
| 24 | `s10.c1` | Un piège : K-means compare des distances brutes. |
| 25 | `s10.c2` | Sans mise à l'échelle, la dépense en euros écrase les visites, et les segments sont faux. Standardisez d'abord, et on les retrouve. |
| 26 | `s10.c4` | K-means est aussi sensible aux valeurs aberrantes, et suppose des clusters ronds de taille similaire. |
| 27 | `s11.c1` | En résumé : choisir K, affecter, mettre à jour, et répéter jusqu'à ce que rien ne change. |
| 28 | `s11.c2` | Mettez vos variables à l'échelle, et choisissez K avec soin. |
| 29 | `s11.c3` | Abonnez-vous pour plus de machine learning, visualisé. |
