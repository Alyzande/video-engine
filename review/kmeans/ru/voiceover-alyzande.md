# Voiceover script — Кластеризация K-means (ru) — Alyzande

Version 1 · 29 lines · 268 words · about 138 s of video.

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

`kmeans-ru-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Кластеризация K-means

**1.** Вот 60 точек данных. Ни у одной нет метки.  <sub>`s1.c1`</sub>

⏸

**2.** Может ли алгоритм сам найти группы?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Разбить данные на K кластеров

**3.** Кей-минс разбивает данные на ка кластеров, у каждого есть центр, он называется центроидом.  <sub>`s2.c1`</sub>

⏸

**4.** Цель: держать каждую точку близко к её центроиду, минимизируя сумму квадратов расстояний.  <sub>`s2.c3`</sub>

⏸⏸

### Scene 3 · Разместите K центроидов

**5.** Сначала выберите ка — число кластеров. Здесь ка равно 3.  <sub>`s3.c1`</sub>

⏸

**6.** Затем случайным образом разместите 3 центроида.  <sub>`s3.c2`</sub>

⏸

**7.** Библиотеки начинают умнее, с кей-минс плюс плюс, но и случайный старт показывает идею.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · Побеждает ближайший

**8.** Шаг первый, назначение: каждая точка присоединяется к ближайшему центроиду.  <sub>`s4.c1`</sub>

⏸

**9.** Пунктир отмечает территорию каждого центроида.  <sub>`s4.c2`</sub>

⏸⏸

### Scene 5 · Курс на среднее

**10.** Шаг второй, обновление: каждый центроид смещается к среднему своих точек.  <sub>`s5.c1`</sub>

⏸

**11.** Сумма квадратов расстояний падает с 407 до 249.  <sub>`s5.c2`</sub>

⏸⏸

### Scene 6 · Пока ничего не меняется

**12.** Затем всё повторяется: точки меняют кластер, а центроиды следуют за ними.  <sub>`s6.c1`</sub>

⏸

**13.** С каждым кругом двигается всё меньше точек.  <sub>`s6.c2`</sub>

⏸

**14.** На итерации 4 уже ничего не меняется: алгоритм сошёлся.  <sub>`s6.c3`</sub>

⏸⏸

### Scene 7 · Сколько кластеров?

**15.** Но как выбрать ка?  <sub>`s7.c1`</sub>

⏸

**16.** Вот те же данные: от одного до шести кластеров.  <sub>`s7.c2`</sub>

⏸

**17.** Чем больше кластеров, тем плотнее подгонка, поэтому наименьшее расстояние — не ответ.  <sub>`s7.c3`</sub>

⏸⏸

### Scene 8 · Метод локтя

**18.** Постройте сумму квадратов расстояний для каждого ка.  <sub>`s8.c1`</sub>

⏸

**19.** Она резко падает, а потом выравнивается.  <sub>`s8.c2`</sub>

⏸

**20.** Излом, или локоть, при ка равном 3, — хороший выбор.  <sub>`s8.c3`</sub>

⏸

**21.** Реальные данные редко бывают такими аккуратными: считайте локоть ориентиром, а не правилом.  <sub>`s8.c4`</sub>

⏸⏸

### Scene 9 · Сегментация клиентов

**22.** На практике сгруппируйте клиентов по визитам в месяц и тратам за визит,  <sub>`s9.c1`</sub>

⏸

**23.** и появятся три сегмента: редкие гости, постоянные клиенты и крупные покупатели.  <sub>`s9.c2`</sub>

⏸⏸

### Scene 10 · Масштабируйте признаки

**24.** Ловушка: кей-минс сравнивает расстояния как есть.  <sub>`s10.c1`</sub>

⏸

**25.** Без масштабирования траты в рублях заглушают визиты, и сегменты получаются неверными. Сначала стандартизируйте, и они найдутся.  <sub>`s10.c2`</sub>

⏸

**26.** Кей-минс также чувствителен к выбросам и ожидает круглые кластеры похожего размера.  <sub>`s10.c4`</sub>

⏸⏸

### Scene 11 · K-means коротко

**27.** Итак: выбрать ка, назначить, обновить и повторять, пока ничего не изменится.  <sub>`s11.c1`</sub>

⏸

**28.** Масштабируйте признаки, а число кластеров выбирайте осознанно.  <sub>`s11.c2`</sub>

⏸

**29.** Подписывайтесь, чтобы увидеть машинное обучение наглядно.  <sub>`s11.c3`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
