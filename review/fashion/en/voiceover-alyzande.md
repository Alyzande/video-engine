# Voiceover script — Fashion retail: store demand forecasting (en) — Alyzande

Version 1 · 9 lines · 386 words · about 162 s of video.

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

## Pronunciation

- **Numbers** are written out below exactly as they should be read.

## Export

File → Export → Export as WAV, **signed 16-bit PCM**, mono. Name it:

`fashion-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · Fashion retail: store demand forecasting

**1.** A fashion retailer with sixty stores is launching a new range. Before the season starts, it must decide how many of each item, in each size, to send to each store. Send too few and customers leave empty-handed. Send too many and the rest ends up marked down.  <sub>`s1.c1`</sub>

⏸⏸

### Scene 2 · Sales aren't demand

**2.** First, a trap in the data. Sales aren't demand. When a store sells out on Thursday, Friday's sales are zero, but customers still wanted it. Treating those days as real zeros teaches the model to send less next time. Here, the raw sales under-count demand by twenty-eight percent.  <sub>`s2.c2`</sub>

⏸⏸

### Scene 3 · New items have no history

**3.** New items have no sales history at all. So describe each one by its features, like category, price, colour and fabric weight, and learn from similar items in past seasons. Each store gets features too: its size, its location, and how well it sold that category before.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · The model

**4.** A gradient-boosted model, trained on past seasons and tested on the most recent one, predicts each item's demand in each store. Against a simple rule, sell as much as last year's most similar item, the average error falls from thirteen point three to ten point four units per store.  <sub>`s4.c4`</sub>

⏸⏸

### Scene 5 · Don't send the average

**5.** The forecast is a range, not one number, and the costs aren't equal. A lost sale costs about fifty pounds in margin; a leftover coat loses about fifteen pounds when it's marked down. So send more than the middle of the range: here, enough to cover demand eighty percent of the time. That cuts the total cost by nine percent, compared with sending the forecast itself.  <sub>`s5.c5`</sub>

⏸⏸

### Scene 6 · Hold some back

**6.** Early sales are the best signal of all. So keep some stock back in the warehouse, and after the first two weeks, send it to the stores where the item is selling fastest. Holding back thirty percent at launch means twenty-seven percent fewer lost sales, and six percent less stock left over.  <sub>`s6.c6`</sub>

⏸⏸

### Scene 7 · Watch out

**7.** Watch out: weather and trends can change a season quickly, so update the forecast as sales come in. Past promotions inflate history, so mark them in the data. And one item in one store is very noisy: check accuracy for whole regions and ranges too.  <sub>`s7.c7`</sub>

⏸⏸

### Scene 8 · Recap

**8.** Recap: remember that sales aren't demand. Describe new items by their features, forecast a range, and send what balances the cost of running out against marking down. Hold some back, and let early sales guide the rest.  <sub>`s8.c8`</sub>

⏸

**9.** Follow for more machine learning, visualised.  <sub>`s8.c9`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
