# Google Gemini TTS script — Descente de gradient (fr)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | La régression linéaire a une formule pour la meilleure droite. |
| 2 | `s1.c2` | La plupart des modèles n'en ont pas. Alors comment apprennent-ils ? |
| 3 | `s2.c3` | Tracez l'erreur pour chaque pente possible, et vous obtenez une vallée. |
| 4 | `s2.c4` | La meilleure pente est tout en bas. |
| 5 | `s3.c5` | Partez de n'importe où. Vous ne voyez pas toute la vallée, mais vous sentez de quel côté ça descend. |
| 6 | `s3.c6` | Cette inclinaison, c'est le gradient. |
| 7 | `s4.c7` | Faites un pas vers le bas, proportionnel au gradient. Puis mesurez à nouveau. |
| 8 | `s4.c8` | Près du fond, le terrain s'aplatit, donc les pas raccourcissent d'eux-mêmes. |
| 9 | `s5.c9` | La taille du pas est fixée par le taux d'apprentissage. |
| 10 | `s5.c10` | Trop petit, et c'est interminable. Trop grand, et ça dépasse le fond, voire s'envole. |
| 11 | `s6.c11` | Avec deux paramètres, la vallée devient un bol, et le chemin file vers le point le plus bas. |
| 12 | `s6.c12` | Après 32 pas, sa pente est à 0,01 euro par mètre carré près de la réponse exacte de la formule. |
| 13 | `s7.c13` | Si une variable se mesure en unités bien plus grandes que l'autre, le bol s'étire et le chemin zigzague. |
| 14 | `s7.c14` | Mettez vos variables à l'échelle, et il descend tout droit. |
| 15 | `s8.c15` | Avec des millions de lignes, les modèles estiment le gradient sur un petit lot aléatoire. |
| 16 | `s8.c16` | Chaque pas est un peu bruité, mais bien moins coûteux. |
| 17 | `s9.c17` | En résumé : mesurez le gradient, descendez d'un pas, recommencez. |
| 18 | `s9.c18` | Choisissez le taux d'apprentissage avec soin, et mettez vos variables à l'échelle. |
| 19 | `s9.c19` | Abonnez-vous pour plus de machine learning, visualisé. |
