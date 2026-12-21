# Google Gemini TTS script — Précision et rappel (fr)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Imaginez 1 000 paiements par carte, dont 10 frauduleux. |
| 2 | `s1.c2` | Un modèle qui dit « jamais de fraude » est exact à 99 %, et totalement inutile. |
| 3 | `s2.c3` | Classez donc les prédictions en quatre cas. |
| 4 | `s2.c4` | Fraude détectée : vrais positifs. Paiements légitimes signalés : faux positifs. |
| 5 | `s2.c5` | Fraude manquée : faux négatifs. Et paiements légitimes laissés tranquilles : vrais négatifs. |
| 6 | `s3.c6` | La précision demande : parmi les paiements signalés, combien étaient vraiment frauduleux ? |
| 7 | `s3.c7` | Ici, 8 sur 14 : 57 %. |
| 8 | `s4.c8` | Le rappel demande : de toute la fraude, quelle part a-t-on détectée ? |
| 9 | `s4.c9` | Ici, 8 sur 10 : 80 %. |
| 10 | `s5.c10` | Le modèle donne à chaque paiement un score de risque, et nous choisissons le seuil. |
| 11 | `s5.c11` | Baissez-le, et on détecte plus de fraude, mais on signale plus de bons clients. |
| 12 | `s5.c12` | Montez-le, et on signale moins de bons clients, mais on manque plus de fraude. |
| 13 | `s6.c13` | En général, impossible de maximiser les deux. Cette courbe montre le compromis. |
| 14 | `s7.c14` | Un filtre anti-spam a besoin d'une haute précision, pour ne pas jeter de vrais e-mails. |
| 15 | `s7.c15` | Le dépistage d'une maladie courante, comme le diabète, exige un rappel élevé : une fausse alerte, c'est un second test, mais un cas manqué n'est pas soigné. |
| 16 | `s8.c16` | Pour résumer les deux en un seul nombre, utilisez le score F1, un équilibre entre les deux. |
| 17 | `s8.c17` | Ici, le F1 vaut 0,67. |
| 18 | `s9.c18` | En résumé : l'exactitude peut tromper quand une classe est rare. |
| 19 | `s9.c19` | Vérifiez la précision et le rappel, et choisissez le seuil selon le coût de chaque erreur. |
| 20 | `s9.c20` | Abonnez-vous pour plus de machine learning, visualisé. |
