# Google Gemini TTS script — Mise à l'échelle des variables (fr)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Voici 40 voitures d'occasion, selon leur kilométrage et leur âge. |
| 2 | `s1.c2` | Quelle voiture ressemble le plus à celle-ci : A, ou B ? |
| 3 | `s2.c3` | Beaucoup de modèles mesurent la ressemblance par une distance. |
| 4 | `s2.c4` | Mais en unités brutes, mille kilomètres comptent mille fois plus qu'une année d'âge. |
| 5 | `s2.c5` | Le kilométrage décide donc de tout, et l'âge est ignoré. |
| 6 | `s3.c6` | La standardisation corrige cela : retirez la moyenne de chaque colonne, puis divisez par son écart-type. |
| 7 | `s3.c7` | Désormais, une unité veut dire un écart-type, dans chaque colonne. |
| 8 | `s4.c8` | Et la voiture la plus proche change, parce que l'âge compte enfin. |
| 9 | `s5.c9` | La mise à l'échelle aide aussi l'entraînement. Sans elle, la descente de gradient zigzague au fond d'une vallée étroite. |
| 10 | `s5.c10` | Avec elle, la vallée est bien plus ronde, et le minimum est atteint en 5 pas au lieu de 224. |
| 11 | `s6.c11` | Autre option, la normalisation min-max ramène chaque colonne entre zéro et un. |
| 12 | `s6.c12` | Mais une seule valeur extrême, comme un taxi à 500 000 kilomètres, écrase tout le reste. |
| 13 | `s7.c13` | Les modèles fondés sur des distances ou des gradients en ont besoin : K-means, plus proches voisins, ACP et réseaux de neurones. |
| 14 | `s7.c14` | Les modèles à base d'arbres, non. Une coupure fonctionne pareil dans n'importe quelle unité. |
| 15 | `s8.c15` | Et ajustez le scaler sur les données d'entraînement seulement, sinon le jeu de test fuit dans le modèle. |
| 16 | `s9.c16` | En résumé : standardisez pour les modèles à distances et à gradient, méfiez-vous des valeurs extrêmes, et ajustez sur l'entraînement seulement. |
| 17 | `s9.c17` | Abonnez-vous pour plus de machine learning, visualisé. |
