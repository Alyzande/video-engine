# Voiceover script — Градиентный спуск (ru) — Alyzande

Version 1 · 19 lines · 180 words · about 95 s of video.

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

`gd-ru-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Градиентный спуск

**1.** Для линейной регрессии есть формула лучшей прямой.  <sub>`s1.c1`</sub>

⏸

**2.** У большинства моделей её нет. Как же они учатся?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Ошибка образует долину

**3.** Постройте ошибку для каждого возможного наклона, и получится долина.  <sub>`s2.c3`</sub>

⏸

**4.** Лучший наклон — на самом дне.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Почувствуйте уклон

**5.** Начните где угодно. Всю долину не видно, но можно почувствовать, где спуск.  <sub>`s3.c5`</sub>

⏸

**6.** Эта крутизна и есть градиент.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Шаг вниз по склону

**7.** Сделайте шаг вниз, пропорциональный градиенту. Затем измерьте снова.  <sub>`s4.c7`</sub>

⏸

**8.** У дна склон становится пологим, поэтому шаги сами собой укорачиваются.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Какой длины шаг?

**9.** Длину шага задаёт скорость обучения.  <sub>`s5.c9`</sub>

⏸

**10.** Слишком малая — и это длится вечно. Слишком большая — и спуск проскакивает дно и может улететь.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · Долина становится чашей

**11.** С двумя параметрами долина становится чашей, и путь ведёт к самой низкой точке.  <sub>`s6.c11`</sub>

⏸

**12.** Через 32 шага его наклон отличается от точного ответа формулы меньше чем на 0,93 рубля за квадратный метр.  <sub>`s6.c12`</sub>

⏸⏸

### Scene 7 · Масштабируйте признаки

**13.** Если один признак измеряется в гораздо более крупных единицах, чем другой, чаша вытягивается, и путь идёт зигзагом.  <sub>`s7.c13`</sub>

⏸

**14.** Масштабируйте признаки, и путь ведёт прямо вниз.  <sub>`s7.c14`</sub>

⏸⏸

### Scene 8 · Мини-батчи

**15.** Когда строк миллионы, модели оценивают градиент по небольшой случайной выборке, мини-батчу.  <sub>`s8.c15`</sub>

⏸

**16.** Каждый шаг немного шумный, но гораздо дешевле.  <sub>`s8.c16`</sub>

⏸⏸

### Scene 9 · Градиентный спуск коротко

**17.** Итак: измерьте градиент, шагните вниз, повторите.  <sub>`s9.c17`</sub>

⏸

**18.** Выбирайте скорость обучения осознанно и масштабируйте признаки.  <sub>`s9.c18`</sub>

⏸

**19.** Подписывайтесь, чтобы увидеть машинное обучение наглядно.  <sub>`s9.c19`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
