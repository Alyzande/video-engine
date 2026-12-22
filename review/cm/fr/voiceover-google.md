# Google Gemini TTS script — Matrice de confusion (fr)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Les pièges photographiques d'une association de protection de la faune prennent des milliers de photos par nuit. Un modèle étiquette chacune : renard, blaireau, hérisson, ou vide. |
| 2 | `s1.c2` | Il est exact à 95 %. Ça semble très bien. Mais quelles erreurs fait-il ? |
| 3 | `s2.c3` | Une matrice de confusion range chaque prédiction dans une grille. Chaque ligne est la vraie réponse, chaque colonne la prédiction du modèle. |
| 4 | `s2.c4` | Les bonnes réponses tombent sur la diagonale. Tout ce qui est hors de la diagonale est une erreur. |
| 5 | `s3.c5` | On voit maintenant exactement quelles confusions ont lieu. 11 blaireaux ont été pris pour des hérissons : les deux sont petits, bas et gris la nuit. |
| 6 | `s3.c6` | Lisez le long d'une ligne pour le rappel : de tous les vrais blaireaux, seuls 60 % ont été trouvés. |
| 7 | `s3.c7` | Lisez le long d'une colonne pour la précision : de tout ce qui a été appelé hérisson, 45 % en étaient vraiment. |
| 8 | `s4.c8` | Voici le piège. 90 % des photos sont vides. |
| 9 | `s4.c9` | Un modèle inutile qui dit toujours « vide » est exact à 90 %, et ne trouve jamais un seul animal. |
| 10 | `s5.c10` | Sa matrice de confusion le trahit : une seule colonne pleine, et un rappel nul pour chaque animal. |
| 11 | `s5.c11` | Donc, quand une classe domine, regardez la matrice, pas seulement l'exactitude. |
| 12 | `s6.c12` | Avec des classes rares, affichez chaque ligne en pourcentages. Les erreurs sur un animal rare se voient alors aussi bien que sur un animal courant. |
| 13 | `s7.c13` | La matrice vous dit où progresser : ici, plus de photos de nuit de blaireaux et de hérissons. |
| 14 | `s7.c14` | Et elle vous permet de peser les erreurs selon leur coût. |
| 15 | `s8.c15` | En bref : les lignes sont la vérité, les colonnes les prédictions, la diagonale est juste, et l'exactitude peut cacher un modèle inutile. |
| 16 | `s8.c16` | Abonnez-vous pour plus de machine learning, visualisé. |
