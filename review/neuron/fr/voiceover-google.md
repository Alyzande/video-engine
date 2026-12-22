# Google Gemini TTS script — Le neurone (fr)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Une horticultrice ouvre les aérations de la serre quand il fait trop chaud ou trop humide. Voici 120 heures de ses décisions. |
| 2 | `s1.c2` | Un seul neurone artificiel peut-il apprendre quand ouvrir les aérations ? |
| 3 | `s2.c3` | Un neurone prend ses entrées, multiplie chacune par un poids, les additionne, puis ajoute un biais. |
| 4 | `s2.c4` | Les poids disent combien chaque entrée compte. Le biais déplace le point où il s'active. |
| 5 | `s3.c5` | La somme passe ensuite par une fonction d'activation. La plus simple est une marche : en dessous de zéro, on garde les aérations fermées ; au-dessus de zéro, on les ouvre. |
| 6 | `s3.c6` | C'est un perceptron, l'une des premières idées de réseau de neurones, des années 1950. |
| 7 | `s4.c7` | Sur un graphique, un neurone seul trace une droite. Ouvert d'un côté, fermé de l'autre. |
| 8 | `s5.c8` | Il apprend de ses erreurs. Chaque fois qu'il se trompe sur une heure, il ajuste un peu les poids, et la droite bouge. |
| 9 | `s5.c9` | Après 10 passes sur les données, il a raison pour 97 % des heures. |
| 10 | `s6.c10` | Les réseaux modernes utilisent des fonctions d'activation plus douces. La sigmoïde donne une probabilité ; un neurone sigmoïde, c'est exactement la régression logistique. |
| 11 | `s6.c11` | ReLU, qui garde les valeurs positives et met le reste à zéro, est la plus courante dans les réseaux d'aujourd'hui. |
| 12 | `s7.c12` | Mais un neurone ne peut tracer qu'une seule droite. Certains motifs demandent plus. |
| 13 | `s7.c13` | Reliez des neurones en couches, et les droites se combinent en courbes et en régions. C'est un réseau de neurones. |
| 14 | `s8.c14` | En bref : pondérez les entrées, ajoutez un biais, passez le tout dans une fonction d'activation. Empilez des neurones en couches pour les problèmes plus durs. |
| 15 | `s8.c15` | Abonnez-vous pour plus de machine learning, visualisé. |
