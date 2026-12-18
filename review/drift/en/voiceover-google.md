# Google Gemini TTS script — Monitoring and data drift (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A food delivery app uses a model to estimate delivery times. At launch, it was out by three point six minutes on average. Six months later, it's out by seven point one. Nothing in the code changed. So what did? |
| 2 | `s2.c2` | The world moved. The app expanded into a new suburb, so orders now travel further than anything the model saw in training. That's data drift: the inputs no longer look like the training data. |
| 3 | `s3.c3` | You can measure it. For each input, compare this month's values with the training data. A drift score, like the population stability index, or PSI, shows which inputs have shifted, and by how much. |
| 4 | `s3.c4` | Here, distance scores zero point seven four. Anything over zero point two five usually means a real shift. |
| 5 | `s4.c5` | Sometimes the inputs look the same, but the relationship changes. A new low-traffic scheme makes trips in the centre slower: three kilometres now takes about thirty-one minutes, not twenty-six. That's concept drift, and you only see it when the real delivery times come in. |
| 6 | `s5.c6` | So monitor four things: the inputs, the predictions, the errors once the real outcomes arrive, and the business numbers the model is there to help. Here, late deliveries rose from two percent to twenty-four percent. |
| 7 | `s6.c7` | When drift hurts accuracy, retrain on recent data. Here, retraining on the last three months brings the error back to three point six minutes. Many teams retrain on a schedule, with alerts to trigger it early. |
| 8 | `s7.c8` | Watch out: not every drift matters. A promo campaign set off an alert, but the model barely uses promo codes. Tie alerts to what affects the predictions. |
| 9 | `s7.c9` | And when outcomes arrive late, like loan defaults, input drift may be your only early warning. |
| 10 | `s8.c10` | Recap: models decay as the world changes. Measure drift, watch the inputs, the predictions and the errors, and retrain on recent data. |
| 11 | `s8.c11` | Follow for more machine learning, visualised. |
