# Voiceover script — k plus proches voisins (fr) — Alyzande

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

`knn-fr-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · k plus proches voisins

**1.** Voici 40 titres d'une appli de streaming, selon leur tempo et leur énergie, chacun dans une playlist sport ou détente.  <sub>`s1.c1`</sub>

⏸

**2.** Un nouveau titre arrive. Dans quelle playlist le mettre ?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Les voisins votent

**3.** Les k plus proches voisins donnent une réponse simple : trouvez les 5 titres les plus proches, et faites-les voter.  <sub>`s2.c3`</sub>

⏸

**4.** 4 des 5 sont des titres de sport. Le nouveau titre rejoint donc la playlist sport.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Il se contente de retenir

**5.** Il n'y a pas d'étape d'entraînement. Le modèle retient simplement chaque exemple, et fait tout le travail quand une question arrive.  <sub>`s3.c5`</sub>

⏸⏸

### Scene 4 · Le tempo écrase l'énergie

**6.** La proximité se mesure par une distance : mettez donc d'abord vos variables à l'échelle.  <sub>`s4.c6`</sub>

⏸

**7.** En unités brutes, le tempo écrase l'énergie, et les voisins ne sont pas les bons titres.  <sub>`s4.c7`</sub>

⏸⏸

### Scene 5 · Dentelée ou lisse ?

**8.** Le choix de k compte. Avec k égal à un, chaque titre compte, même les plus atypiques, et la frontière est dentelée. C'est du surapprentissage.  <sub>`s5.c8`</sub>

⏸

**9.** Avec un k très grand, la frontière est trop lisse et manque de vrais détails. C'est du sous-apprentissage.  <sub>`s5.c9`</sub>

⏸

**10.** Avec deux classes, prenez un k impair pour éviter les égalités, et choisissez sa valeur par validation croisée.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · La moyenne des voisins

**11.** Il prédit aussi des nombres. Faites la moyenne des notes des voisins : le nouveau titre obtient 3,8 étoiles.  <sub>`s6.c11`</sub>

⏸⏸

### Scene 7 · Chaque prédiction vérifie tout

**12.** Le revers : chaque prédiction mesure la distance à chaque exemple stocké. Avec des millions de titres, c'est lent sans indexation astucieuse.  <sub>`s7.c12`</sub>

⏸⏸

### Scene 8 · Où le croiser

**13.** On retrouve cette idée derrière les recommandations « dans le même style », et pour combler des valeurs manquantes à partir de lignes semblables.  <sub>`s8.c13`</sub>

⏸⏸

### Scene 9 · Les k plus proches voisins en bref

**14.** En bref : retenez les exemples, mettez les variables à l'échelle, trouvez les k plus proches, et faites-les voter.  <sub>`s9.c14`</sub>

⏸

**15.** Abonnez-vous pour plus de machine learning, visualisé.  <sub>`s9.c15`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
