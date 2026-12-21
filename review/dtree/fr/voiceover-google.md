# Google Gemini TTS script — Arbres de décision (fr)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Voici 120 livraisons de colis. Certaines sont arrivées à l'heure, d'autres en retard. |
| 2 | `s1.c2` | Peut-on trouver des règles simples pour les distinguer ? |
| 3 | `s2.c3` | Un arbre de décision pose une seule question à la fois, à laquelle on répond par oui ou par non. |
| 4 | `s2.c4` | Il essaie toutes les coupures possibles, et garde celle qui sépare le mieux les groupes. |
| 5 | `s3.c5` | « Le mieux », c'est quand les groupes de chaque côté sont aussi purs que possible. |
| 6 | `s3.c6` | Une mesure courante est l'impureté de Gini : zéro veut dire une seule couleur. |
| 7 | `s4.c7` | Puis il recommence de chaque côté, avec une nouvelle question. |
| 8 | `s4.c8` | Chaque réponse ajoute une branche, et le graphique devient un ensemble de rectangles. |
| 9 | `s5.c9` | Pour prédire, suivez les questions depuis le haut. |
| 10 | `s5.c10` | Plus de 30,3 kilomètres, et plus de 35 arrêts ? Probablement en retard. |
| 11 | `s6.c11` | Continuez à couper, et l'arbre peut tailler une case pour chaque livraison. |
| 12 | `s6.c12` | Il obtient 100 pour cent sur les données apprises, et seulement 78 % sur les nouvelles livraisons. |
| 13 | `s6.c13` | C'est le surapprentissage : il a mémorisé le bruit. |
| 14 | `s7.c14` | Limitez la profondeur, ou exigez un nombre minimum de livraisons par feuille. |
| 15 | `s7.c15` | Ici, une profondeur de 2 fonctionne le mieux sur de nouvelles données. |
| 16 | `s8.c16` | Les arbres sont faciles à expliquer, et n'exigent aucune mise à l'échelle. |
| 17 | `s8.c17` | Mais un arbre seul est instable : un petit changement dans les données peut beaucoup le modifier. Les forêts aléatoires corrigent cela. |
| 18 | `s9.c18` | En résumé : posez la question qui sépare le mieux les groupes, répétez, et arrêtez avant qu'il ne mémorise. |
| 19 | `s9.c19` | Abonnez-vous pour plus de machine learning, visualisé. |
