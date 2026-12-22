# Voiceover script — Régression logistique (fr) — Alyzande

Version 1 · 17 lines · 260 words · about 113 s of video.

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

`logreg-fr-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Régression logistique

**1.** Voici 100 tirs au but, et pour chacun, s'il est entré.  <sub>`s1.c1`</sub>

⏸

**2.** Peut-on prédire la chance qu'un tir soit marqué, d'après la distance d'où il part ?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · La droite ne tient pas

**3.** Une droite ne fonctionne pas. De loin, elle prédit une chance inférieure à zéro, ce qui est impossible.  <sub>`s2.c3`</sub>

⏸⏸

### Scene 3 · Courbez-la en S

**4.** La régression logistique courbe la droite en forme de S, et la courbe reste toujours entre zéro et un.  <sub>`s3.c4`</sub>

⏸

**5.** Cette courbe s'appelle la sigmoïde.  <sub>`s3.c5`</sub>

⏸⏸

### Scene 4 · Lisez une probabilité

**6.** Lisez-la ainsi : un tir à 8 mètres est marqué environ 65 % du temps.  <sub>`s4.c6`</sub>

⏸⏸

### Scene 5 · Punir les erreurs sûres d'elles

**7.** L'entraînement ajuste la courbe pour donner de fortes chances aux tirs marqués, et de faibles chances aux tirs ratés.  <sub>`s5.c7`</sub>

⏸

**8.** Les mauvaises réponses données avec assurance sont les plus punies. Cette pénalité s'appelle la log loss.  <sub>`s5.c8`</sub>

⏸⏸

### Scene 6 · Une droite à l'intérieur

**9.** À l'intérieur, c'est toujours une droite, une somme pondérée des variables. La sigmoïde la transforme en probabilité.  <sub>`s6.c9`</sub>

⏸

**10.** Chaque mètre de plus multiplie la cote de marquer par 0,83.  <sub>`s6.c10`</sub>

⏸⏸

### Scene 7 · De la chance à la décision

**11.** Pour répondre par oui ou non, choisissez un seuil. À cinquante pour cent, les tirs à moins de 11,2 mètres sont prédits comme buts.  <sub>`s7.c11`</sub>

⏸

**12.** Choisissez le seuil selon le coût de chaque erreur.  <sub>`s7.c12`</sub>

⏸⏸

### Scene 8 · Une frontière droite

**13.** Avec deux variables, comme la distance et l'angle, la frontière entre buts et tirs ratés devient une droite.  <sub>`s8.c13`</sub>

⏸

**14.** C'est pourquoi on dit que la régression logistique est un classifieur linéaire.  <sub>`s8.c14`</sub>

⏸⏸

### Scene 9 · Où l'utilise-t-on ?

**15.** C'est l'idée derrière les buts attendus au football, et on l'utilise pour noter les demandes de prêt, car ses poids s'expliquent facilement.  <sub>`s9.c15`</sub>

⏸⏸

### Scene 10 · La régression logistique en bref

**16.** En résumé : une droite à l'intérieur, une sigmoïde à l'extérieur, un entraînement avec la log loss, et un seuil pour décider.  <sub>`s10.c16`</sub>

⏸

**17.** Abonnez-vous pour plus de machine learning, visualisé.  <sub>`s10.c17`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
