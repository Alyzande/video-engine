# Google Gemini TTS script — Analyse en composantes principales (fr)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Les vrais jeux de données peuvent avoir des centaines de colonnes, et beaucoup disent presque la même chose, comme la taille et l'envergure d'une personne. |
| 2 | `s1.c2` | Peut-on garder l'histoire, et supprimer la répétition ? |
| 3 | `s2.c3` | Cherchez la direction dans laquelle les données s'étalent le plus. |
| 4 | `s2.c4` | C'est la première composante principale. |
| 5 | `s3.c5` | Projetez chaque point sur cette droite, et un nombre remplace deux. |
| 6 | `s3.c6` | Ici, elle conserve 96 % de la variation. |
| 7 | `s4.c7` | La deuxième composante est à angle droit de la première, et capte ce qui reste. |
| 8 | `s4.c8` | Ensemble, elles décrivent entièrement les données, simplement sous un meilleur angle. |
| 9 | `s5.c9` | Prenons maintenant des images de chiffres manuscrits : 8 pixels sur 8, soit 64 colonnes. |
| 10 | `s5.c10` | Les premières composantes portent l'essentiel de l'information. |
| 11 | `s5.c11` | Ici, 10 composantes en conservent 74 %. |
| 12 | `s6.c12` | Réduisez à deux composantes, et vous pouvez enfin les voir, et repérer des groupes. |
| 13 | `s7.c13` | Comme le K-means, l'ACP est sensible aux unités. Les euros écrasent les pourcentages. |
| 14 | `s7.c14` | Standardisez d'abord vos variables. |
| 15 | `s8.c15` | Le revers : chaque composante est un mélange des colonnes d'origine, donc plus difficile à expliquer. |
| 16 | `s8.c16` | Et l'ACP ne trouve que des tendances en ligne droite. |
| 17 | `s9.c17` | En résumé : trouvez les directions de plus grande dispersion, gardez les premières, et mettez d'abord à l'échelle. |
| 18 | `s9.c18` | Abonnez-vous pour plus de machine learning, visualisé. |
