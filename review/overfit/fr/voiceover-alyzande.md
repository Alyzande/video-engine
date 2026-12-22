# Voiceover script — Surapprentissage et compromis biais–variance (fr) — Alyzande

Version 1 · 16 lines · 242 words · about 106 s of video.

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

`overfit-fr-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Surapprentissage et compromis biais–variance

**1.** Un café note chaque jour ses ventes de glaces et la température.  <sub>`s1.c1`</sub>

⏸

**2.** Quelle complexité donner à un modèle de ces données ?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Trop simple : sous-apprentissage

**3.** Une droite est trop simple. Elle rate la courbure, sur les jours d'entraînement comme sur les nouveaux jours.  <sub>`s2.c3`</sub>

⏸

**4.** C'est le sous-apprentissage, qu'on appelle aussi biais élevé.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Trop malin : surapprentissage

**5.** Une courbe très flexible passe tout près de chaque point d'entraînement. Elle suit le bruit.  <sub>`s3.c5`</sub>

⏸

**6.** Sur de nouveaux jours, elle fait moins bien. C'est le surapprentissage, qu'on appelle aussi variance élevée.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Juste bien

**7.** Entre les deux, un modèle capte la tendance et ignore le bruit.  <sub>`s4.c7`</sub>

⏸⏸

### Scene 5 · Trouvez le fond du U

**8.** Plus un modèle est complexe, plus son erreur d'entraînement baisse.  <sub>`s5.c8`</sub>

⏸

**9.** Mais l'erreur sur les nouveaux jours baisse, puis remonte. Le meilleur modèle se trouve au fond du U.  <sub>`s5.c9`</sub>

⏸⏸

### Scene 6 · Instable ou faux ?

**10.** La variance, c'est quand le modèle change beaucoup d'un échantillon à l'autre. Réajustez la courbe flexible sur de nouveaux jours, et elle part dans tous les sens.  <sub>`s6.c10`</sub>

⏸

**11.** La droite bouge à peine, mais elle se trompe de la même façon à chaque fois. C'est le biais.  <sub>`s6.c11`</sub>

⏸⏸

### Scene 7 · Comment corriger chacun

**12.** Contre le surapprentissage : plus de données, un modèle plus simple, ou la régularisation, qui pénalise les courbes extrêmes.  <sub>`s7.c12`</sub>

⏸

**13.** Contre le sous-apprentissage : un modèle plus flexible, ou de meilleures variables.  <sub>`s7.c13`</sub>

⏸⏸

### Scene 8 · Plus de données le calment

**14.** Avec 150 jours au lieu de 15, même la courbe flexible se calme.  <sub>`s8.c14`</sub>

⏸⏸

### Scene 9 · Le compromis en bref

**15.** En résumé : trop simple, c'est du biais ; trop flexible, c'est de la variance ; et l'erreur sur de nouvelles données montre où est l'équilibre.  <sub>`s9.c15`</sub>

⏸

**16.** Abonnez-vous pour plus de machine learning, visualisé.  <sub>`s9.c16`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
