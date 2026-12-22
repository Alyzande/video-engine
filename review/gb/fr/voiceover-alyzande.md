# Voiceover script — Gradient boosting (fr) — Alyzande

Version 1 · 16 lines · 263 words · about 114 s of video.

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

`gb-fr-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Gradient boosting

**1.** Voici la consommation d'électricité quotidienne d'un foyer sur 80 jours, en fonction de la température extérieure.  <sub>`s1.c1`</sub>

⏸

**2.** Peut-on prédire la consommation de demain à partir de la météo ?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Commencer par la moyenne

**3.** Le gradient boosting commence par la supposition la plus simple : la moyenne, 11,0 kilowattheures, chaque jour.  <sub>`s2.c3`</sub>

⏸

**4.** Puis il regarde les erreurs : l'écart entre chaque jour et cette supposition.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Ajuster un arbre aux erreurs

**5.** Le modèle suivant est un petit arbre de décision, entraîné à prédire ces erreurs.  <sub>`s3.c5`</sub>

⏸

**6.** Il apprend, par exemple, que les jours froids consomment plus que la moyenne.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · En ajouter un peu

**7.** On ajoute une petite part de la réponse de cet arbre à la prédiction. Ici, 0,1. Cette fraction s'appelle le taux d'apprentissage.  <sub>`s4.c7`</sub>

⏸

**8.** Les petits pas sont plus sûrs : aucun arbre ne domine à lui seul.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Puis répéter

**9.** Puis on répète. Chaque nouvel arbre apprend les erreurs qui restent, et la courbe colle de mieux en mieux.  <sub>`s5.c9`</sub>

⏸

**10.** Après 28 arbres, l'erreur moyenne passe de 2,2 à 0,7 kilowattheure.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · Savoir s'arrêter

**11.** Si l'on continue trop longtemps, il se met à apprendre le bruit. C'est du surapprentissage.  <sub>`s6.c11`</sub>

⏸

**12.** On surveille donc l'erreur sur des données de validation, et on s'arrête quand elle ne s'améliore plus. C'est l'arrêt précoce.  <sub>`s6.c12`</sub>

⏸⏸

### Scene 7 · Côte à côte, ou en chaîne

**13.** Une forêt aléatoire fait pousser ses arbres indépendamment et en fait la moyenne. Le boosting les fait pousser l'un après l'autre, chacun corrigeant les erreurs du précédent.  <sub>`s7.c13`</sub>

⏸⏸

### Scene 8 · Le gradient boosting en pratique

**14.** Des bibliothèques comme XGBoost et LightGBM le rendent rapide, et c'est souvent le modèle le plus performant sur des données tabulaires.  <sub>`s8.c14`</sub>

⏸⏸

### Scene 9 · Le gradient boosting en bref

**15.** En bref : commencez par la moyenne, ajustez un petit arbre aux erreurs, ajoutez-en un peu, répétez, et arrêtez-vous avant le surapprentissage.  <sub>`s9.c15`</sub>

⏸

**16.** Abonnez-vous pour plus de machine learning, visualisé.  <sub>`s9.c16`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
