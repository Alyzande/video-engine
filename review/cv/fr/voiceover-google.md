# Google Gemini TTS script — Validation croisée (fr)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Une salle de sport veut prédire lesquels de ses 250 adhérents vont renouveler leur abonnement. |
| 2 | `s1.c2` | On garde de côté des adhérents pour tester le modèle. Mais lesquels ? |
| 3 | `s2.c3` | Découpez les données au hasard, et le score dépend des adhérents tombés dans le jeu de test. |
| 4 | `s2.c4` | Cinq découpages différents donnent entre 73 % et 93 %. Un découpage peut être chanceux, ou malchanceux. |
| 5 | `s3.c5` | La validation croisée règle ce problème. Divisez les données en 5 parts égales, appelées blocs. |
| 6 | `s3.c6` | Entraînez sur quatre, testez sur le cinquième. Puis faites tourner, jusqu'à ce que chaque bloc ait servi de test une fois. |
| 7 | `s4.c7` | Vous obtenez 5 scores au lieu d'un. Leur moyenne, 85 %, est une estimation plus stable. |
| 8 | `s4.c8` | Et leur dispersion, plus ou moins 3 %, vous dit quelle confiance lui accorder. |
| 9 | `s5.c9` | C'est aussi comme ça qu'on choisit les réglages, comme le k des k plus proches voisins. |
| 10 | `s5.c10` | Essayez chaque valeur, validez chacune par validation croisée, et gardez la meilleure. Ici, k égal 25. |
| 11 | `s6.c11` | Avant tout cela, mettez de côté un jeu de test final, sous clé. Ne l'utilisez qu'une fois, tout à la fin. |
| 12 | `s7.c12` | Si une classe est rare, utilisez des blocs stratifiés, pour que chaque bloc garde le même mélange. |
| 13 | `s7.c13` | Pour des données dans le temps, ne mélangez jamais. Entraînez sur le passé et testez sur l'avenir, sinon il y a fuite. |
| 14 | `s8.c14` | Le coût, c'est le temps : 5 blocs, c'est 5 modèles à entraîner. |
| 15 | `s9.c15` | En bref : faites tourner le jeu de test, faites la moyenne des scores, réglez sur les blocs, et gardez un test final sous clé. |
| 16 | `s9.c16` | Abonnez-vous pour plus de machine learning, visualisé. |
