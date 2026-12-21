# Google Gemini TTS script — Découpage train/test et fuite de données (fr)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Un modèle obtient 99 pour cent en test, puis échoue dans le monde réel. |
| 2 | `s1.c2` | Qu'est-ce qui n'a pas marché ? |
| 3 | `s2.c3` | Un modèle doit être jugé sur des données qu'il n'a jamais vues. |
| 4 | `s2.c4` | Alors, avant l'entraînement, mettez de côté un jeu de test, et n'y touchez pas. |
| 5 | `s3.c5` | Un modèle peut coller parfaitement à ses données d'entraînement, et pourtant échouer sur de nouvelles données. |
| 6 | `s3.c6` | C'est le jeu de test qui vous le révèle. |
| 7 | `s4.c7` | Il y a fuite de données quand une information du jeu de test, ou du futur, se glisse dans l'entraînement. |
| 8 | `s4.c8` | Le modèle semble brillant, parce qu'il a vu les réponses. |
| 9 | `s5.c9` | Une fuite courante : mettre à l'échelle, ou combler les trous, avec des statistiques calculées sur toutes les données, test compris. |
| 10 | `s5.c10` | Ajustez ces étapes sur les données d'entraînement seulement, puis appliquez-les aux données de test. |
| 11 | `s6.c11` | Avec des séries temporelles, un découpage aléatoire laisse le modèle apprendre du futur. |
| 12 | `s6.c12` | Découpez plutôt par date : entraînez sur le passé, testez sur ce qui a suivi. |
| 13 | `s7.c13` | Parfois, une variable n'existe qu'à cause du résultat, comme la date de clôture d'un compte, quand on prédit qui va partir. |
| 14 | `s7.c14` | Demandez-vous pour chaque variable : la connaîtrais-je vraiment au moment de la prédiction ? |
| 15 | `s8.c15` | Réglez votre modèle sur un jeu de validation à part, et ne touchez au jeu de test qu'une fois, à la fin. |
| 16 | `s9.c16` | En résumé : découpez d'abord, ajustez le prétraitement sur l'entraînement seulement, découpez le temps par date, et questionnez chaque variable. |
| 17 | `s9.c17` | Abonnez-vous pour plus de machine learning, visualisé. |
