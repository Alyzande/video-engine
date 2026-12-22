# Google Gemini TTS script — Surapprentissage et compromis biais–variance (fr)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Un café note chaque jour ses ventes de glaces et la température. |
| 2 | `s1.c2` | Quelle complexité donner à un modèle de ces données ? |
| 3 | `s2.c3` | Une droite est trop simple. Elle rate la courbure, sur les jours d'entraînement comme sur les nouveaux jours. |
| 4 | `s2.c4` | C'est le sous-apprentissage, qu'on appelle aussi biais élevé. |
| 5 | `s3.c5` | Une courbe très flexible passe tout près de chaque point d'entraînement. Elle suit le bruit. |
| 6 | `s3.c6` | Sur de nouveaux jours, elle fait moins bien. C'est le surapprentissage, qu'on appelle aussi variance élevée. |
| 7 | `s4.c7` | Entre les deux, un modèle capte la tendance et ignore le bruit. |
| 8 | `s5.c8` | Plus un modèle est complexe, plus son erreur d'entraînement baisse. |
| 9 | `s5.c9` | Mais l'erreur sur les nouveaux jours baisse, puis remonte. Le meilleur modèle se trouve au fond du U. |
| 10 | `s6.c10` | La variance, c'est quand le modèle change beaucoup d'un échantillon à l'autre. Réajustez la courbe flexible sur de nouveaux jours, et elle part dans tous les sens. |
| 11 | `s6.c11` | La droite bouge à peine, mais elle se trompe de la même façon à chaque fois. C'est le biais. |
| 12 | `s7.c12` | Contre le surapprentissage : plus de données, un modèle plus simple, ou la régularisation, qui pénalise les courbes extrêmes. |
| 13 | `s7.c13` | Contre le sous-apprentissage : un modèle plus flexible, ou de meilleures variables. |
| 14 | `s8.c14` | Avec 150 jours au lieu de 15, même la courbe flexible se calme. |
| 15 | `s9.c15` | En résumé : trop simple, c'est du biais ; trop flexible, c'est de la variance ; et l'erreur sur de nouvelles données montre où est l'équilibre. |
| 16 | `s9.c16` | Abonnez-vous pour plus de machine learning, visualisé. |
