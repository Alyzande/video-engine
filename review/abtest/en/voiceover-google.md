# Google Gemini TTS script — A/B testing models (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A podcast app has a new recommendation model. On last month's data, it scores better than the current one. But will people actually listen more? Offline scores don't settle that. |
| 2 | `s2.c2` | Past data was shaped by the old model: people could only play what they were shown. The new model recommends shows nobody saw last month, so the history can't tell you whether they'd be played. You have to try it on real listeners. |
| 3 | `s3.c3` | So run an A/B test. Split listeners at random: half keep the current model, half get the new one, over the same weeks. Randomise by listener, not by visit, so each person has one consistent experience. |
| 4 | `s4.c4` | Decide before you start what success means: here, minutes listened per listener per week. Add guardrails, numbers that mustn't get worse, like cancellations and load time. And fix how long it runs. |
| 5 | `s5.c5` | Don't stop the moment the numbers look good. Day to day, the difference wobbles: on day three, the new model looks like a big win; on day six, a loss. Stopping at a lucky moment finds wins that aren't there. |
| 6 | `s6.c6` | After four weeks, listeners with the new model played three point two more minutes a week, with a ninety-five percent interval from zero point five to five point eight. The guardrails held. So it rolls out gradually, watching the same numbers. |
| 7 | `s7.c7` | Watch out for novelty: people try new things at first, so early gains can fade. Here, the lift in week one was twice the final figure. |
| 8 | `s7.c8` | And if you check twenty measures, one will look significant by chance. Pick the main measure in advance. |
| 9 | `s8.c9` | Recap: offline scores aren't enough. Split users at random, decide the measure and the length first, don't stop early, and roll out gradually. |
| 10 | `s8.c10` | Follow for more machine learning, visualised. |
