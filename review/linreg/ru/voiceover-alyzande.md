# Voiceover script — Линейная регрессия (ru) — Alyzande

Version 1 · 20 lines · 208 words · about 105 s of video.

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

`linreg-ru-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Линейная регрессия

**1.** Вот 40 квартир. Чем больше квартира, тем дороже аренда.  <sub>`s1.c1`</sub>

⏸

**2.** Но насколько дороже за каждый лишний квадратный метр?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Подберите прямую

**3.** Линейная регрессия проводит прямую, которая лучше всего следует за данными.  <sub>`s2.c3`</sub>

⏸

**4.** У прямой два числа: откуда она начинается, свободный член, и насколько круто поднимается, наклон.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Каждая точка чуть мимо

**5.** Ни одна прямая не проходит через все точки.  <sub>`s3.c5`</sub>

⏸

**6.** Расстояние от точки до прямой — это её ошибка, или остаток.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Возведите в квадрат и сложите

**7.** Возведите каждую ошибку в квадрат, чтобы крупные промахи весили гораздо больше мелких, и сложите их.  <sub>`s4.c7`</sub>

⏸

**8.** Лучшая прямая — та, у которой сумма наименьшая. Это метод наименьших квадратов.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Найдите наименьшую сумму

**9.** Наклоните прямую слишком сильно в любую сторону, и сумма растёт.  <sub>`s5.c9`</sub>

⏸

**10.** У лучшей прямой сумма минимально возможная.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · Наклон и свободный член

**11.** Здесь наклон — 1 484 рубля за квадратный метр.  <sub>`s6.c11`</sub>

⏸

**12.** То есть каждый лишний квадратный метр добавляет к аренде около 1 484 рублей в месяц.  <sub>`s6.c12`</sub>

⏸⏸

### Scene 7 · Читайте по прямой

**13.** Чтобы сделать прогноз, читайте по прямой: квартира площадью 75 квадратных метров должна сдаваться примерно за 154 000 рублей.  <sub>`s7.c13`</sub>

⏸⏸

### Scene 8 · Насколько хороша подгонка?

**14.** Эр квадрат показывает, какую долю разброса объясняет прямая.  <sub>`s8.c14`</sub>

⏸

**15.** Здесь это 87 %: площадь объясняет большую часть разницы в аренде, но не всю.  <sub>`s8.c15`</sub>

⏸⏸

### Scene 9 · Где прямая ошибается

**16.** Осторожно: одна экстремальная точка может перетянуть прямую.  <sub>`s9.c16`</sub>

⏸

**17.** Прямая не может повторить кривую.  <sub>`s9.c17`</sub>

⏸

**18.** А прогнозы далеко за пределами ваших данных — это догадки.  <sub>`s9.c18`</sub>

⏸⏸

### Scene 10 · Линейная регрессия коротко

**19.** Итак: подберите прямую с наименьшей суммой квадратов ошибок, прочитайте наклон, проверьте эр квадрат.  <sub>`s10.c19`</sub>

⏸

**20.** Подписывайтесь, чтобы увидеть машинное обучение наглядно.  <sub>`s10.c20`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
