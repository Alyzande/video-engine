# Google Gemini TTS script — Gradient boosting (fr)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Voici la consommation d'électricité quotidienne d'un foyer sur 80 jours, en fonction de la température extérieure. |
| 2 | `s1.c2` | Peut-on prédire la consommation de demain à partir de la météo ? |
| 3 | `s2.c3` | Le gradient boosting commence par la supposition la plus simple : la moyenne, 11,0 kilowattheures, chaque jour. |
| 4 | `s2.c4` | Puis il regarde les erreurs : l'écart entre chaque jour et cette supposition. |
| 5 | `s3.c5` | Le modèle suivant est un petit arbre de décision, entraîné à prédire ces erreurs. |
| 6 | `s3.c6` | Il apprend, par exemple, que les jours froids consomment plus que la moyenne. |
| 7 | `s4.c7` | On ajoute une petite part de la réponse de cet arbre à la prédiction. Ici, 0,1. Cette fraction s'appelle le taux d'apprentissage. |
| 8 | `s4.c8` | Les petits pas sont plus sûrs : aucun arbre ne domine à lui seul. |
| 9 | `s5.c9` | Puis on répète. Chaque nouvel arbre apprend les erreurs qui restent, et la courbe colle de mieux en mieux. |
| 10 | `s5.c10` | Après 28 arbres, l'erreur moyenne passe de 2,2 à 0,7 kilowattheure. |
| 11 | `s6.c11` | Si l'on continue trop longtemps, il se met à apprendre le bruit. C'est du surapprentissage. |
| 12 | `s6.c12` | On surveille donc l'erreur sur des données de validation, et on s'arrête quand elle ne s'améliore plus. C'est l'arrêt précoce. |
| 13 | `s7.c13` | Une forêt aléatoire fait pousser ses arbres indépendamment et en fait la moyenne. Le boosting les fait pousser l'un après l'autre, chacun corrigeant les erreurs du précédent. |
| 14 | `s8.c14` | Des bibliothèques comme XGBoost et LightGBM le rendent rapide, et c'est souvent le modèle le plus performant sur des données tabulaires. |
| 15 | `s9.c15` | En bref : commencez par la moyenne, ajustez un petit arbre aux erreurs, ajoutez-en un peu, répétez, et arrêtez-vous avant le surapprentissage. |
| 16 | `s9.c16` | Abonnez-vous pour plus de machine learning, visualisé. |
