# Google Gemini TTS script — Régression linéaire (fr)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Voici 40 appartements. Plus ils sont grands, plus le loyer est élevé. |
| 2 | `s1.c2` | Mais de combien, pour chaque mètre carré en plus ? |
| 3 | `s2.c3` | La régression linéaire trace la droite qui suit le mieux les données. |
| 4 | `s2.c4` | La droite a deux nombres : son point de départ, l'ordonnée à l'origine, et sa raideur, la pente. |
| 5 | `s3.c5` | Aucune droite ne passe par tous les points. |
| 6 | `s3.c6` | L'écart entre un point et la droite est son erreur, appelée résidu. |
| 7 | `s4.c7` | Élevez chaque erreur au carré, pour que les grands écarts comptent bien plus que les petits, puis additionnez-les. |
| 8 | `s4.c8` | La meilleure droite est celle qui a le plus petit total. Ce sont les moindres carrés. |
| 9 | `s5.c9` | Inclinez trop la droite, dans un sens ou dans l'autre, et le total grandit. |
| 10 | `s5.c10` | Avec la meilleure droite, le total est le plus petit possible. |
| 11 | `s6.c11` | Ici, la pente est de 14,84 euros par mètre carré. |
| 12 | `s6.c12` | Chaque mètre carré en plus ajoute donc environ 15 euros par mois. |
| 13 | `s7.c13` | Pour prédire, lisez la droite : un appartement de 75 mètres carrés devrait se louer environ 1 540 euros. |
| 14 | `s8.c14` | Le R carré indique quelle part de la variation la droite explique. |
| 15 | `s8.c15` | Ici, 87 % : la surface explique l'essentiel des écarts de loyer, mais pas tout. |
| 16 | `s9.c16` | Attention : un seul point extrême peut tirer la droite. |
| 17 | `s9.c17` | Une droite ne peut pas suivre une courbe. |
| 18 | `s9.c18` | Et les prédictions loin de vos données sont des paris. |
| 19 | `s10.c19` | En résumé : ajustez la droite qui minimise les erreurs au carré, lisez la pente, vérifiez le R carré. |
| 20 | `s10.c20` | Abonnez-vous pour plus de machine learning, visualisé. |
