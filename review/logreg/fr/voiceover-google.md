# Google Gemini TTS script — Régression logistique (fr)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Voici 100 tirs au but, et pour chacun, s'il est entré. |
| 2 | `s1.c2` | Peut-on prédire la chance qu'un tir soit marqué, d'après la distance d'où il part ? |
| 3 | `s2.c3` | Une droite ne fonctionne pas. De loin, elle prédit une chance inférieure à zéro, ce qui est impossible. |
| 4 | `s3.c4` | La régression logistique courbe la droite en forme de S, et la courbe reste toujours entre zéro et un. |
| 5 | `s3.c5` | Cette courbe s'appelle la sigmoïde. |
| 6 | `s4.c6` | Lisez-la ainsi : un tir à 8 mètres est marqué environ 65 % du temps. |
| 7 | `s5.c7` | L'entraînement ajuste la courbe pour donner de fortes chances aux tirs marqués, et de faibles chances aux tirs ratés. |
| 8 | `s5.c8` | Les mauvaises réponses données avec assurance sont les plus punies. Cette pénalité s'appelle la log loss. |
| 9 | `s6.c9` | À l'intérieur, c'est toujours une droite, une somme pondérée des variables. La sigmoïde la transforme en probabilité. |
| 10 | `s6.c10` | Chaque mètre de plus multiplie la cote de marquer par 0,83. |
| 11 | `s7.c11` | Pour répondre par oui ou non, choisissez un seuil. À cinquante pour cent, les tirs à moins de 11,2 mètres sont prédits comme buts. |
| 12 | `s7.c12` | Choisissez le seuil selon le coût de chaque erreur. |
| 13 | `s8.c13` | Avec deux variables, comme la distance et l'angle, la frontière entre buts et tirs ratés devient une droite. |
| 14 | `s8.c14` | C'est pourquoi on dit que la régression logistique est un classifieur linéaire. |
| 15 | `s9.c15` | C'est l'idée derrière les buts attendus au football, et on l'utilise pour noter les demandes de prêt, car ses poids s'expliquent facilement. |
| 16 | `s10.c16` | En résumé : une droite à l'intérieur, une sigmoïde à l'extérieur, un entraînement avec la log loss, et un seuil pour décider. |
| 17 | `s10.c17` | Abonnez-vous pour plus de machine learning, visualisé. |
