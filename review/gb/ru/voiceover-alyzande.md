# Voiceover script — Градиентный бустинг (ru) — Alyzande

Version 1 · 16 lines · 210 words · about 108 s of video.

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

`gb-ru-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Градиентный бустинг

**1.** Вот суточное потребление электричества в одном доме за 80 дней в зависимости от температуры на улице.  <sub>`s1.c1`</sub>

⏸

**2.** Можно ли предсказать завтрашнее потребление по прогнозу погоды?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Начните со среднего

**3.** Градиентный бустинг начинает с самой простой догадки: среднего, 11,0 киловатт-часа, каждый день.  <sub>`s2.c3`</sub>

⏸

**4.** Затем он смотрит на ошибки: насколько каждый день отличается от этой догадки.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Обучите дерево на ошибках

**5.** Следующая модель — маленькое дерево решений, обученное предсказывать эти ошибки.  <sub>`s3.c5`</sub>

⏸

**6.** Оно узнаёт, например, что в холодные дни расход выше среднего.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Добавьте его понемногу

**7.** Мы добавляем к прогнозу лишь небольшую часть ответа этого дерева. Здесь это 0,1. Эта доля называется скоростью обучения.  <sub>`s4.c7`</sub>

⏸

**8.** Маленькие шаги надёжнее: ни одно дерево не начинает доминировать.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · И повторите

**9.** Затем повторяем. Каждое новое дерево учится на оставшихся ошибках, и кривая подходит всё лучше и лучше.  <sub>`s5.c9`</sub>

⏸

**10.** После 28 деревьев средняя ошибка падает с 2,2 до 0,7 киловатт-часа.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · Вовремя остановитесь

**11.** Если продолжать слишком долго, модель начнёт подстраиваться под шум. Это переобучение.  <sub>`s6.c11`</sub>

⏸

**12.** Поэтому мы следим за ошибкой на валидационных данных и останавливаемся, когда она перестаёт улучшаться. Это называется ранней остановкой.  <sub>`s6.c12`</sub>

⏸⏸

### Scene 7 · Рядом или цепочкой

**13.** Случайный лес выращивает деревья независимо и усредняет их. Бустинг выращивает их одно за другим, и каждое исправляет ошибки предыдущего.  <sub>`s7.c13`</sub>

⏸⏸

### Scene 8 · Градиентный бустинг на практике

**14.** Библиотеки вроде экс-джи-буст и лайт-джи-би-эм делают его быстрым, и на табличных данных это часто самая сильная модель.  <sub>`s8.c14`</sub>

⏸⏸

### Scene 9 · Градиентный бустинг коротко

**15.** Итак: начните со среднего, обучите маленькое дерево на ошибках, добавьте его понемногу, повторите и остановитесь до переобучения.  <sub>`s9.c15`</sub>

⏸

**16.** Подписывайтесь, чтобы увидеть машинное обучение наглядно.  <sub>`s9.c16`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
