# Voiceover script — Масштабирование признаков (ru) — Alyzande

Version 1 · 17 lines · 196 words · about 101 s of video.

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

`scaling-ru-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Масштабирование признаков

**1.** Вот 40 подержанных машин: пробег и возраст.  <sub>`s1.c1`</sub>

⏸

**2.** Какая машина больше всего похожа на эту: А или Бэ?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Километры заглушают годы

**3.** Многие модели измеряют сходство как расстояние.  <sub>`s2.c3`</sub>

⏸

**4.** Но в сырых единицах тысяча километров весит в тысячу раз больше, чем один год возраста.  <sub>`s2.c4`</sub>

⏸

**5.** Поэтому всё решает пробег, а возраст игнорируется.  <sub>`s2.c5`</sub>

⏸⏸

### Scene 3 · Все столбцы в одном масштабе

**6.** Стандартизация это исправляет: вычтите из каждого столбца его среднее и разделите на стандартное отклонение.  <sub>`s3.c6`</sub>

⏸

**7.** Теперь одна единица — это одно стандартное отклонение, в каждом столбце.  <sub>`s3.c7`</sub>

⏸⏸

### Scene 4 · Теперь возраст важен

**8.** И ближайшая машина меняется, потому что возраст наконец учитывается.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Долина круглее

**9.** Масштабирование помогает и обучению. Без него градиентный спуск зигзагом спускается по узкой долине.  <sub>`s5.c9`</sub>

⏸

**10.** С ним долина гораздо круглее, и спуск доходит до цели за 5 шагов вместо 224.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · Одно экстремальное значение

**11.** Другой вариант, мин-макс-масштабирование, сжимает каждый столбец в диапазон от нуля до единицы.  <sub>`s6.c11`</sub>

⏸

**12.** Но одно экстремальное значение, например такси с пробегом 500 000 километров, сплющивает всё остальное.  <sub>`s6.c12`</sub>

⏸⏸

### Scene 7 · Каким моделям это нужно?

**13.** Моделям на расстояниях или градиентах масштабирование нужно: кей-минс, ближайшие соседи, метод главных компонент и нейросети.  <sub>`s7.c13`</sub>

⏸

**14.** Моделям на деревьях — нет. Разбиение работает одинаково в любых единицах.  <sub>`s7.c14`</sub>

⏸⏸

### Scene 8 · Скейлер — по обучающим данным

**15.** И обучайте скейлер только на обучающих данных, иначе тестовая выборка просочится в модель.  <sub>`s8.c15`</sub>

⏸⏸

### Scene 9 · Масштабирование коротко

**16.** Итак: стандартизируйте для моделей на расстояниях и градиентах, следите за экстремальными значениями и обучайте только на обучающих данных.  <sub>`s9.c16`</sub>

⏸

**17.** Подписывайтесь, чтобы увидеть машинное обучение наглядно.  <sub>`s9.c17`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
