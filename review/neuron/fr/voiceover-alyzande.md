# Voiceover script — Le neurone (fr) — Alyzande

Version 1 · 15 lines · 270 words · about 115 s of video.

## Before you press record

1. **Audacity settings:** Project Rate **48000 Hz**, recording channels **1 (Mono)**. Input level so your loudest words peak around **−12 dB** (the meter should never hit 0).
2. Quiet room, phone on silent, a glass of water. Soft furnishings help.
3. Microphone about a hand-span (15–20 cm) from your mouth, slightly off to the side.
4. Press record, then stay silent for **3 seconds** (room tone — the tool uses it to measure background noise).

## How to read it

- Read in **one take**, top to bottom, at a relaxed teaching pace.
- **⏸** means pause: **count two in your head** (about 1.5 s). The splitting tool cuts the recording at these pauses, so please don't skip them — and try not to pause that long mid-line.
- **⏸⏸** between scenes: pause a little longer (count three).
- **Mistake?** Stop, pause (count three), and say the **whole line again** from its start. Keep going. You can either delete the bad attempt in Audacity afterwards, or leave it and tell me the line number; I'll cut it out.
- Commas are breaths, not pauses.
- End with 3 seconds of silence, then stop.

## Export

File → Export → Export as WAV, **signed 16-bit PCM**, mono. Name it:

`neuron-fr-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Le neurone

**1.** Une horticultrice ouvre les aérations de la serre quand il fait trop chaud ou trop humide. Voici 120 heures de ses décisions.  <sub>`s1.c1`</sub>

⏸

**2.** Un seul neurone artificiel peut-il apprendre quand ouvrir les aérations ?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Dans un neurone

**3.** Un neurone prend ses entrées, multiplie chacune par un poids, les additionne, puis ajoute un biais.  <sub>`s2.c3`</sub>

⏸

**4.** Les poids disent combien chaque entrée compte. Le biais déplace le point où il s'active.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Puis une fonction d'activation

**5.** La somme passe ensuite par une fonction d'activation. La plus simple est une marche : en dessous de zéro, on garde les aérations fermées ; au-dessus de zéro, on les ouvre.  <sub>`s3.c5`</sub>

⏸

**6.** C'est un perceptron, l'une des premières idées de réseau de neurones, des années 1950.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Un neurone, une droite

**7.** Sur un graphique, un neurone seul trace une droite. Ouvert d'un côté, fermé de l'autre.  <sub>`s4.c7`</sub>

⏸⏸

### Scene 5 · Apprendre de ses erreurs

**8.** Il apprend de ses erreurs. Chaque fois qu'il se trompe sur une heure, il ajuste un peu les poids, et la droite bouge.  <sub>`s5.c8`</sub>

⏸

**9.** Après 10 passes sur les données, il a raison pour 97 % des heures.  <sub>`s5.c9`</sub>

⏸⏸

### Scene 6 · Des activations plus douces

**10.** Les réseaux modernes utilisent des fonctions d'activation plus douces. La sigmoïde donne une probabilité ; un neurone sigmoïde, c'est exactement la régression logistique.  <sub>`s6.c10`</sub>

⏸

**11.** ReLU, qui garde les valeurs positives et met le reste à zéro, est la plus courante dans les réseaux d'aujourd'hui.  <sub>`s6.c11`</sub>

⏸⏸

### Scene 7 · Une droite ne suffit pas

**12.** Mais un neurone ne peut tracer qu'une seule droite. Certains motifs demandent plus.  <sub>`s7.c12`</sub>

⏸

**13.** Reliez des neurones en couches, et les droites se combinent en courbes et en régions. C'est un réseau de neurones.  <sub>`s7.c13`</sub>

⏸⏸

### Scene 8 · Le neurone en bref

**14.** En bref : pondérez les entrées, ajoutez un biais, passez le tout dans une fonction d'activation. Empilez des neurones en couches pour les problèmes plus durs.  <sub>`s8.c14`</sub>

⏸

**15.** Abonnez-vous pour plus de machine learning, visualisé.  <sub>`s8.c15`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
