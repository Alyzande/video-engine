# Voiceover script — Кросс-валидация (ru) — Alyzande

Version 1 · 16 lines · 207 words · about 108 s of video.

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

`cv-ru-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Кросс-валидация

**1.** Фитнес-клуб хочет предсказать, кто из его 250 клиентов продлит абонемент.  <sub>`s1.c1`</sub>

⏸

**2.** Часть клиентов мы откладываем, чтобы проверить модель. Но какую часть?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Одно разбиение — это удача

**3.** Разбейте данные случайно, и оценка зависит от того, какие клиенты попали в тестовый набор.  <sub>`s2.c3`</sub>

⏸

**4.** Пять разных разбиений дают от 73 % до 93 %. Одно разбиение может оказаться удачным или неудачным.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Каждый фолд по очереди

**5.** Кросс-валидация решает эту проблему. Разделите данные на 5 равных частей — фолдов.  <sub>`s3.c5`</sub>

⏸

**6.** Обучите на четырёх, проверьте на пятом. Потом сдвиньте, пока каждый фолд не побывает тестом один раз.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Пять оценок, а не одна

**7.** Вы получаете 5 оценок вместо одной. Их среднее, 85 %, — более устойчивая оценка.  <sub>`s4.c7`</sub>

⏸

**8.** А их разброс, плюс-минус 3 %, показывает, насколько ей можно верить.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Настраивайте на фолдах

**9.** Так же выбирают и настройки, например ка в методе ка ближайших соседей.  <sub>`s5.c9`</sub>

⏸

**10.** Попробуйте каждое значение, проверьте каждое кросс-валидацией и оставьте лучшее. Здесь ка равно 25.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · Заприте тестовый набор

**11.** Но прежде всего отложите и заприте финальный тестовый набор. Используйте его только один раз, в самом конце.  <sub>`s6.c11`</sub>

⏸⏸

### Scene 7 · Редкие классы и время

**12.** Если один класс редкий, используйте стратифицированные фолды, чтобы в каждом фолде была та же доля.  <sub>`s7.c12`</sub>

⏸

**13.** Для данных во времени никогда не перемешивайте. Обучайте на прошлом и проверяйте на будущем, иначе будет утечка.  <sub>`s7.c13`</sub>

⏸⏸

### Scene 8 · Пять фолдов — пять моделей

**14.** Цена — время: 5 фолдов значит обучить 5 моделей.  <sub>`s8.c14`</sub>

⏸⏸

### Scene 9 · Кросс-валидация коротко

**15.** Итак: сдвигайте тестовый фолд, усредняйте оценки, настраивайте на фолдах и держите финальный тест взаперти.  <sub>`s9.c15`</sub>

⏸

**16.** Подписывайтесь, чтобы увидеть машинное обучение наглядно.  <sub>`s9.c16`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
