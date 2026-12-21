# Google Gemini TTS script — Fashion retail: store demand forecasting (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A fashion retailer with sixty stores is launching a new range. Before the season starts, it must decide how many of each item, in each size, to send to each store. Send too few and customers leave empty-handed. Send too many and the rest ends up marked down. |
| 2 | `s2.c2` | First, a trap in the data. Sales aren't demand. When a store sells out on Thursday, Friday's sales are zero, but customers still wanted it. Treating those days as real zeros teaches the model to send less next time. Here, the raw sales under-count demand by twenty-eight percent. |
| 3 | `s3.c3` | New items have no sales history at all. So describe each one by its features, like category, price, colour and fabric weight, and learn from similar items in past seasons. Each store gets features too: its size, its location, and how well it sold that category before. |
| 4 | `s4.c4` | A gradient-boosted model, trained on past seasons and tested on the most recent one, predicts each item's demand in each store. Against a simple rule, sell as much as last year's most similar item, the average error falls from thirteen point three to ten point four units per store. |
| 5 | `s5.c5` | The forecast is a range, not one number, and the costs aren't equal. A lost sale costs about fifty pounds in margin; a leftover coat loses about fifteen pounds when it's marked down. So send more than the middle of the range: here, enough to cover demand eighty percent of the time. That cuts the total cost by nine percent, compared with sending the forecast itself. |
| 6 | `s6.c6` | Early sales are the best signal of all. So keep some stock back in the warehouse, and after the first two weeks, send it to the stores where the item is selling fastest. Holding back thirty percent at launch means twenty-seven percent fewer lost sales, and six percent less stock left over. |
| 7 | `s7.c7` | Watch out: weather and trends can change a season quickly, so update the forecast as sales come in. Past promotions inflate history, so mark them in the data. And one item in one store is very noisy: check accuracy for whole regions and ranges too. |
| 8 | `s8.c8` | Recap: remember that sales aren't demand. Describe new items by their features, forecast a range, and send what balances the cost of running out against marking down. Hold some back, and let early sales guide the rest. |
| 9 | `s8.c9` | Follow for more machine learning, visualised. |
