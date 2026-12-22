# Voiceover script — Переобучение и компромисс смещения и дисперсии (ru) — Alyzande

Version 1 · 16 lines · 188 words · about 98 s of video.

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

`overfit-ru-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Переобучение и компромисс смещения и дисперсии

**1.** Кафе каждый день записывает продажи мороженого и температуру.  <sub>`s1.c1`</sub>

⏸

**2.** Насколько сложной должна быть модель этих данных?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Слишком просто: недообучение

**3.** Прямая слишком проста. Она упускает изгиб и на обучающих днях, и на новых.  <sub>`s2.c3`</sub>

⏸

**4.** Это недообучение, его ещё называют высоким смещением.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Слишком умно: переобучение

**5.** Очень гибкая кривая проходит почти через каждую обучающую точку. Она гонится за шумом.  <sub>`s3.c5`</sub>

⏸

**6.** На новых днях она работает хуже. Это переобучение, его ещё называют высокой дисперсией.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · В самый раз

**7.** Между ними модель улавливает закономерность и не обращает внимания на шум.  <sub>`s4.c7`</sub>

⏸⏸

### Scene 5 · Найдите дно буквы U

**8.** Чем сложнее модель, тем ниже её ошибка на обучении.  <sub>`s5.c8`</sub>

⏸

**9.** Но ошибка на новых днях сначала падает, а потом снова растёт. Лучшая модель — на дне буквы у.  <sub>`s5.c9`</sub>

⏸⏸

### Scene 6 · Шатается или ошибается?

**10.** Дисперсия — это когда модель сильно меняется от выборки к выборке. Подгоните гибкую кривую заново на новых днях, и её мотает из стороны в сторону.  <sub>`s6.c10`</sub>

⏸

**11.** Прямая почти не двигается, но каждый раз ошибается одинаково. Это смещение.  <sub>`s6.c11`</sub>

⏸⏸

### Scene 7 · Как исправить каждое

**12.** Против переобучения: больше данных, модель попроще или регуляризация, которая штрафует слишком крутые кривые.  <sub>`s7.c12`</sub>

⏸

**13.** Против недообучения: модель погибче или признаки получше.  <sub>`s7.c13`</sub>

⏸⏸

### Scene 8 · Больше данных — спокойнее

**14.** С 150 днями вместо 15 даже гибкая кривая успокаивается.  <sub>`s8.c14`</sub>

⏸⏸

### Scene 9 · Компромисс коротко

**15.** Итак: слишком просто — это смещение, слишком гибко — дисперсия, а ошибка на новых данных показывает, где баланс.  <sub>`s9.c15`</sub>

⏸

**16.** Подписывайтесь, чтобы увидеть машинное обучение наглядно.  <sub>`s9.c16`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
