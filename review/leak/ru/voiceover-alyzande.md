# Voiceover script — Разбиение train/test и утечка данных (ru) — Alyzande

Version 1 · 17 lines · 191 words · about 98 s of video.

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

`leak-ru-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Разбиение train/test и утечка данных

**1.** Модель набирает 99 процентов на тесте, а потом проваливается в реальной жизни.  <sub>`s1.c1`</sub>

⏸

**2.** Что пошло не так?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Заприте тестовую выборку

**3.** Модель нужно оценивать на данных, которых она никогда не видела.  <sub>`s2.c3`</sub>

⏸

**4.** Поэтому до обучения отложите тестовую выборку и не трогайте её.  <sub>`s2.c4`</sub>

⏸⏸

### Scene 3 · Идеально на обучении, мимо на новых

**5.** Модель может идеально подогнаться под обучающие данные и всё равно ошибаться на новых.  <sub>`s3.c5`</sub>

⏸

**6.** Именно тестовая выборка это показывает.  <sub>`s3.c6`</sub>

⏸⏸

### Scene 4 · Когда тест протекает

**7.** Утечка данных — это когда информация из тестовой выборки или из будущего проникает в обучение.  <sub>`s4.c7`</sub>

⏸

**8.** Модель выглядит блестяще, потому что она уже видела ответы.  <sub>`s4.c8`</sub>

⏸⏸

### Scene 5 · Предобработку — по обучающим данным

**9.** Частая утечка: масштабирование или заполнение пропусков по статистикам всех данных, включая тестовые.  <sub>`s5.c9`</sub>

⏸

**10.** Настраивайте эти шаги только на обучающих данных, а потом применяйте их к тестовым.  <sub>`s5.c10`</sub>

⏸⏸

### Scene 6 · Не учитесь у будущего

**11.** Во временных рядах случайное разбиение позволяет модели учиться у будущего.  <sub>`s6.c11`</sub>

⏸

**12.** Делите лучше по дате: обучайте на прошлом, тестируйте на том, что было потом.  <sub>`s6.c12`</sub>

⏸⏸

### Scene 7 · Ответ под маской

**13.** Иногда признак существует только из-за исхода, например дата закрытия счёта, когда вы предсказываете, кто уйдёт.  <sub>`s7.c13`</sub>

⏸

**14.** Спросите про каждый признак: знал бы я это в момент прогноза?  <sub>`s7.c14`</sub>

⏸⏸

### Scene 8 · Три кучки, а не две

**15.** Настраивайте модель на отдельной валидационной выборке, а к тестовой прикоснитесь один раз, в самом конце.  <sub>`s8.c15`</sub>

⏸⏸

### Scene 9 · Как избежать утечки кратко

**16.** Итак: сначала разделите, предобработку настраивайте только на обучающих данных, время делите по дате и сомневайтесь в каждом признаке.  <sub>`s9.c16`</sub>

⏸

**17.** Подписывайтесь, чтобы увидеть машинное обучение наглядно.  <sub>`s9.c17`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
