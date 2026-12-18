# Google Gemini TTS script — Time series forecasting (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A city bike hire scheme needs to know how many bikes it will need each day, so it can move bikes and staff to the right places. It has three years of daily hires. |
| 2 | `s2.c2` | Most time series are a few patterns stacked together: a long-term trend, a yearly season, a weekly rhythm, and noise on top. |
| 3 | `s3.c3` | Always start with a simple baseline. "Same as yesterday" is out by nine hundred and sixty-seven hires a day. "Same day last week" does better, at eight hundred and seventeen, because it captures the weekly rhythm. |
| 4 | `s4.c4` | A model can do better still. Turn each date into features: the day of the week, the month, bank holidays, the weather forecast, and hires from a week ago. |
| 5 | `s4.c5` | Here, the error falls to two hundred and sixty-three hires a day. |
| 6 | `s5.c6` | Never split a time series at random. If the model trains on Tuesday and Thursday, predicting Wednesday is too easy. Train on the past, and test on the most recent months, the way it will be used. |
| 7 | `s6.c7` | Better still, walk forward: train up to one date, forecast the next month, then move forward a month and repeat. That shows how the forecast holds up over time. |
| 8 | `s7.c8` | Watch out: forecasts get less certain the further ahead you look, so give a range, not just one number. |
| 9 | `s7.c9` | And no model foresees a shock it has never seen, like a week of heavy snow. |
| 10 | `s8.c10` | Recap: a time series is trend, seasons and noise. Beat a simple baseline, turn dates into features, split by time, and give a range. |
| 11 | `s8.c11` | Follow for more machine learning, visualised. |
