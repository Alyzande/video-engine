# Voiceover script — Forêts aléatoires (fr) — Alyzande

Version 1 · 16 lines · 281 words · about 120 s of video.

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

`forest-fr-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Forêts aléatoires

**1.** Voici 300 vols, avec leur heure de départ, la vitesse du vent et l'affluence à l'aéroport, et pour chacun, s'il a été retardé.  <sub>`s1.c1`</sub>

⏸

**2.** Peut-on prédire quels vols seront en retard ?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Autres données, autre arbre

**3.** Un arbre de décision est un bon début, mais il est fragile. Changez un peu les données, et vous pouvez obtenir un arbre très différent.  <sub>`s2.c3`</sub>

⏸

**4.** C'est une variance élevée : l'arbre fait du surapprentissage.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Beaucoup de jeux un peu différents

**5.** Une forêt aléatoire fait pousser de nombreux arbres, chacun sur un échantillon aléatoire différent des lignes, tiré avec remise.  <sub>`s3.c5`</sub>

⏸

**6.** C'est ce qu'on appelle le bootstrap. Chaque échantillon laisse de côté environ un tiers des lignes.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Une deuxième dose de hasard

**7.** Il y a une deuxième dose de hasard. À chaque coupure, un arbre ne peut choisir que parmi quelques variables tirées au hasard.  <sub>`s4.c7`</sub>

⏸

**8.** Ainsi, les arbres ne s'appuient pas tous sur la même variable forte, et ils divergent de façon utile.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Chaque arbre vote

**9.** Pour prédire, chaque arbre vote. 78 arbres sur 100 disent que ce vol sera retardé : la forêt dit donc retardé.  <sub>`s5.c9`</sub>

⏸

**10.** Pour des nombres, elle fait plutôt la moyenne des arbres.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · Les erreurs se compensent

**11.** Chaque arbre fait ses propres erreurs, et la moyenne en compense beaucoup. Un arbre seul a raison sur 76 % des nouveaux vols. La forêt, sur 82 %.  <sub>`s6.c11`</sub>

⏸

**12.** Ajouter des arbres ne cause pas de surapprentissage. L'exactitude se stabilise, simplement.  <sub>`s6.c12`</sub>

⏸⏸

### Scene 7 · Tester sur les lignes laissées de côté

**13.** Les lignes qu'un arbre n'a jamais vues donnent un score de test gratuit, appelé l'estimation out-of-bag. Ici, 80 %, proche du vrai score de test.  <sub>`s7.c13`</sub>

⏸⏸

### Scene 8 · Précision ou explication

**14.** Le prix : on perd l'arbre unique et lisible. Une forêt est plus difficile à expliquer, et plus lente à exécuter.  <sub>`s8.c14`</sub>

⏸⏸

### Scene 9 · Les forêts aléatoires en bref

**15.** En bref : des lignes au hasard, des variables au hasard, beaucoup d'arbres, un seul vote.  <sub>`s9.c15`</sub>

⏸

**16.** Abonnez-vous pour plus de machine learning, visualisé.  <sub>`s9.c16`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
