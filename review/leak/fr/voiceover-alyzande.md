# Voiceover script — Découpage train/test et fuite de données (fr) — Alyzande

Version 1 · 17 lines · 248 words · about 107 s of video.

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

`leak-fr-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Découpage train/test et fuite de données

**1.** Un modèle obtient 99 pour cent en test, puis échoue dans le monde réel.  <sub>`s1.c1`</sub>

⏸

**2.** Qu'est-ce qui n'a pas marché ?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Mettez le test sous clé

**3.** Un modèle doit être jugé sur des données qu'il n'a jamais vues.  <sub>`s2.c3`</sub>

⏸

**4.** Alors, avant l'entraînement, mettez de côté un jeu de test, et n'y touchez pas.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Parfait à l'entraînement, faux sur du neuf

**5.** Un modèle peut coller parfaitement à ses données d'entraînement, et pourtant échouer sur de nouvelles données.  <sub>`s3.c5`</sub>

⏸

**6.** C'est le jeu de test qui vous le révèle.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Quand le jeu de test fuit

**7.** Il y a fuite de données quand une information du jeu de test, ou du futur, se glisse dans l'entraînement.  <sub>`s4.c7`</sub>

⏸

**8.** Le modèle semble brillant, parce qu'il a vu les réponses.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Ajustez le prétraitement sur l'entraînement

**9.** Une fuite courante : mettre à l'échelle, ou combler les trous, avec des statistiques calculées sur toutes les données, test compris.  <sub>`s5.c9`</sub>

⏸

**10.** Ajustez ces étapes sur les données d'entraînement seulement, puis appliquez-les aux données de test.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · N'apprenez pas du futur

**11.** Avec des séries temporelles, un découpage aléatoire laisse le modèle apprendre du futur.  <sub>`s6.c11`</sub>

⏸

**12.** Découpez plutôt par date : entraînez sur le passé, testez sur ce qui a suivi.  <sub>`s6.c12`</sub>

⏸⏸

### Scene 7 · La réponse déguisée

**13.** Parfois, une variable n'existe qu'à cause du résultat, comme la date de clôture d'un compte, quand on prédit qui va partir.  <sub>`s7.c13`</sub>

⏸

**14.** Demandez-vous pour chaque variable : la connaîtrais-je vraiment au moment de la prédiction ?  <sub>`s7.c14`</sub>

⏸⏸

### Scene 8 · Trois piles, pas deux

**15.** Réglez votre modèle sur un jeu de validation à part, et ne touchez au jeu de test qu'une fois, à la fin.  <sub>`s8.c15`</sub>

⏸⏸

### Scene 9 · Éviter les fuites en bref

**16.** En résumé : découpez d'abord, ajustez le prétraitement sur l'entraînement seulement, découpez le temps par date, et questionnez chaque variable.  <sub>`s9.c16`</sub>

⏸

**17.** Abonnez-vous pour plus de machine learning, visualisé.  <sub>`s9.c17`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
