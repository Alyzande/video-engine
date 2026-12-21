# Voiceover script — Метод главных компонент (ru) — Alyzande

Version 1 · 18 lines · 173 words · about 91 s of video.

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

`pca-ru-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Метод главных компонент

**1.** В реальных данных бывают сотни столбцов, и многие говорят почти одно и то же, как рост человека и размах его рук.  <sub>`s1.c1`</sub>

⏸

**2.** Можно ли сохранить суть и убрать повторы?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Найдите направление наибольшего разброса

**3.** Ищите направление, в котором данные разбросаны сильнее всего.  <sub>`s2.c3`</sub>

⏸

**4.** Это первая главная компонента.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Одно число вместо двух

**5.** Спроецируйте каждую точку на эту прямую, и одно число заменит два.  <sub>`s3.c5`</sub>

⏸

**6.** Здесь она сохраняет 96 % разброса.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Под прямым углом

**7.** Вторая компонента идёт под прямым углом к первой и улавливает остальное.  <sub>`s4.c7`</sub>

⏸

**8.** Вместе они полностью описывают данные, просто под более удачным углом.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Несколько компонент несут почти всё

**9.** Теперь возьмём изображения рукописных цифр: 8 на 8 пикселей, то есть 64 столбца.  <sub>`s5.c9`</sub>

⏸

**10.** Первые несколько компонент несут большую часть информации.  <sub>`s5.c10`</sub>

⏸

**11.** Здесь 10 компонент сохраняют 74 % информации.  <sub>`s5.c11`</sub>

⏸⏸

### Scene 6 · 64 столбца — в 2

**12.** Сожмите данные до двух компонент, и их наконец можно увидеть и заметить группы.  <sub>`s6.c12`</sub>

⏸⏸

### Scene 7 · Рубли заглушают проценты

**13.** Как и кей-минс, метод главных компонент чувствителен к единицам измерения. Рубли заглушают проценты.  <sub>`s7.c13`</sub>

⏸

**14.** Сначала стандартизируйте признаки.  <sub>`s7.c14`</sub>

⏸⏸

### Scene 8 · Труднее объяснить

**15.** Подвох в том, что каждая компонента — смесь исходных столбцов, поэтому её труднее объяснить.  <sub>`s8.c15`</sub>

⏸

**16.** И метод главных компонент находит только прямолинейные закономерности.  <sub>`s8.c16`</sub>

⏸⏸

### Scene 9 · PCA кратко

**17.** Итак: найдите направления наибольшего разброса, оставьте несколько первых и сначала масштабируйте.  <sub>`s9.c17`</sub>

⏸

**18.** Подписывайтесь, чтобы увидеть машинное обучение наглядно.  <sub>`s9.c18`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
