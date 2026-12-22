# Google Gemini TTS script — Forêts aléatoires (fr)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Voici 300 vols, avec leur heure de départ, la vitesse du vent et l'affluence à l'aéroport, et pour chacun, s'il a été retardé. |
| 2 | `s1.c2` | Peut-on prédire quels vols seront en retard ? |
| 3 | `s2.c3` | Un arbre de décision est un bon début, mais il est fragile. Changez un peu les données, et vous pouvez obtenir un arbre très différent. |
| 4 | `s2.c4` | C'est une variance élevée : l'arbre fait du surapprentissage. |
| 5 | `s3.c5` | Une forêt aléatoire fait pousser de nombreux arbres, chacun sur un échantillon aléatoire différent des lignes, tiré avec remise. |
| 6 | `s3.c6` | C'est ce qu'on appelle le bootstrap. Chaque échantillon laisse de côté environ un tiers des lignes. |
| 7 | `s4.c7` | Il y a une deuxième dose de hasard. À chaque coupure, un arbre ne peut choisir que parmi quelques variables tirées au hasard. |
| 8 | `s4.c8` | Ainsi, les arbres ne s'appuient pas tous sur la même variable forte, et ils divergent de façon utile. |
| 9 | `s5.c9` | Pour prédire, chaque arbre vote. 78 arbres sur 100 disent que ce vol sera retardé : la forêt dit donc retardé. |
| 10 | `s5.c10` | Pour des nombres, elle fait plutôt la moyenne des arbres. |
| 11 | `s6.c11` | Chaque arbre fait ses propres erreurs, et la moyenne en compense beaucoup. Un arbre seul a raison sur 76 % des nouveaux vols. La forêt, sur 82 %. |
| 12 | `s6.c12` | Ajouter des arbres ne cause pas de surapprentissage. L'exactitude se stabilise, simplement. |
| 13 | `s7.c13` | Les lignes qu'un arbre n'a jamais vues donnent un score de test gratuit, appelé l'estimation out-of-bag. Ici, 80 %, proche du vrai score de test. |
| 14 | `s8.c14` | Le prix : on perd l'arbre unique et lisible. Une forêt est plus difficile à expliquer, et plus lente à exécuter. |
| 15 | `s9.c15` | En bref : des lignes au hasard, des variables au hasard, beaucoup d'arbres, un seul vote. |
| 16 | `s9.c16` | Abonnez-vous pour plus de machine learning, visualisé. |
