# Voiceover script — Логистическая регрессия (ru) — Alyzande

Version 1 · 17 lines · 211 words · about 108 s of video.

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

`logreg-ru-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Логистическая регрессия

**1.** Вот 100 ударов по воротам, и для каждого — был ли гол.  <sub>`s1.c1`</sub>

⏸

**2.** Можно ли предсказать шанс, что удар станет голом, по расстоянию, с которого он нанесён?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Прямая не работает

**3.** Прямая не подходит. Издалека она предсказывает шанс ниже нуля, а это невозможно.  <sub>`s2.c3`</sub>

⏸⏸

### Scene 3 · Изогните её в букву S

**4.** Логистическая регрессия изгибает прямую в кривую в форме буквы эс, которая всегда остаётся между нулём и единицей.  <sub>`s3.c4`</sub>

⏸

**5.** Эта кривая называется сигмоидой.  <sub>`s3.c5`</sub>

⏸⏸

### Scene 4 · Считайте вероятность

**6.** Читайте её так: удар с 8 метров становится голом примерно в 65 % случаев.  <sub>`s4.c6`</sub>

⏸⏸

### Scene 5 · Штраф за уверенные ошибки

**7.** Обучение подгоняет кривую так, чтобы забитые удары получали высокие шансы, а промахи — низкие.  <sub>`s5.c7`</sub>

⏸

**8.** Сильнее всего штрафуются уверенные неверные ответы. Этот штраф называется логарифмической функцией потерь.  <sub>`s5.c8`</sub>

⏸⏸

### Scene 6 · Внутри — прямая

**9.** Внутри это всё та же прямая, взвешенная сумма признаков. Сигмоида превращает её в вероятность.  <sub>`s6.c9`</sub>

⏸

**10.** Каждый лишний метр умножает шансы забить на 0,83.  <sub>`s6.c10`</sub>

⏸⏸

### Scene 7 · От шанса к решению

**11.** Чтобы ответить «да» или «нет», выберите порог. При пятидесяти процентах удары с расстояния меньше одиннадцати целых двух десятых метра считаются голами.  <sub>`s7.c11`</sub>

⏸

**12.** Выбирайте порог по цене каждой ошибки.  <sub>`s7.c12`</sub>

⏸⏸

### Scene 8 · Граница — прямая

**13.** С двумя признаками, например расстоянием и углом, граница между голами и промахами становится прямой.  <sub>`s8.c13`</sub>

⏸

**14.** Поэтому логистическую регрессию называют линейным классификатором.  <sub>`s8.c14`</sub>

⏸⏸

### Scene 9 · Где её применяют

**15.** На этой идее построены ожидаемые голы в футболе, а банки оценивают с её помощью заявки на кредит, потому что её веса легко объяснить.  <sub>`s9.c15`</sub>

⏸⏸

### Scene 10 · Логистическая регрессия коротко

**16.** Итак: внутри прямая, снаружи сигмоида, обучение по логарифмической функции потерь и порог для решения.  <sub>`s10.c16`</sub>

⏸

**17.** Подписывайтесь, чтобы увидеть машинное обучение наглядно.  <sub>`s10.c17`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
