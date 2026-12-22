# Google Gemini TTS script — k plus proches voisins (fr)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Voici 40 titres d'une appli de streaming, selon leur tempo et leur énergie, chacun dans une playlist sport ou détente. |
| 2 | `s1.c2` | Un nouveau titre arrive. Dans quelle playlist le mettre ? |
| 3 | `s2.c3` | Les k plus proches voisins donnent une réponse simple : trouvez les 5 titres les plus proches, et faites-les voter. |
| 4 | `s2.c4` | 4 des 5 sont des titres de sport. Le nouveau titre rejoint donc la playlist sport. |
| 5 | `s3.c5` | Il n'y a pas d'étape d'entraînement. Le modèle retient simplement chaque exemple, et fait tout le travail quand une question arrive. |
| 6 | `s4.c6` | La proximité se mesure par une distance : mettez donc d'abord vos variables à l'échelle. |
| 7 | `s4.c7` | En unités brutes, le tempo écrase l'énergie, et les voisins ne sont pas les bons titres. |
| 8 | `s5.c8` | Le choix de k compte. Avec k égal à un, chaque titre compte, même les plus atypiques, et la frontière est dentelée. C'est du surapprentissage. |
| 9 | `s5.c9` | Avec un k très grand, la frontière est trop lisse et manque de vrais détails. C'est du sous-apprentissage. |
| 10 | `s5.c10` | Avec deux classes, prenez un k impair pour éviter les égalités, et choisissez sa valeur par validation croisée. |
| 11 | `s6.c11` | Il prédit aussi des nombres. Faites la moyenne des notes des voisins : le nouveau titre obtient 3,8 étoiles. |
| 12 | `s7.c12` | Le revers : chaque prédiction mesure la distance à chaque exemple stocké. Avec des millions de titres, c'est lent sans indexation astucieuse. |
| 13 | `s8.c13` | On retrouve cette idée derrière les recommandations « dans le même style », et pour combler des valeurs manquantes à partir de lignes semblables. |
| 14 | `s9.c14` | En bref : retenez les exemples, mettez les variables à l'échelle, trouvez les k plus proches, et faites-les voter. |
| 15 | `s9.c15` | Abonnez-vous pour plus de machine learning, visualisé. |
