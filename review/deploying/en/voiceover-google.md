# Google Gemini TTS script — Deploying models: batch vs real-time (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | An investment platform has a model that spots customers taking on more risk than suits them. It wants to use it twice: to review every portfolio overnight, and to warn a customer the moment they're about to place a risky trade. Same model, two very different ways to deploy it. |
| 2 | `s2.c2` | Batch deployment scores everyone on a schedule. Each night, the platform runs the model over all four hundred and twenty thousand customers in about seventeen minutes and stores the results. In the morning, the team works through the list. It's simple, cheap and easy to check. |
| 3 | `s3.c3` | Real-time deployment scores one case on request. When a customer taps "buy", the app asks the model and waits for an answer. It has to come back fast: the budget here is two hundred milliseconds, so the customer barely notices. |
| 4 | `s4.c4` | Batch results are only as fresh as last night's run, but the system is simple and a failed run can just be rerun. Real-time is always up to date, but the service must be running all day, answer quickly every time, and have a plan when it can't. |
| 5 | `s5.c5` | For real-time, look at the slow requests, not the average. Here, ninety-five in every hundred answers arrive within sixty-one milliseconds, under the budget. The features matter too: anything the model needs must be available instantly. |
| 6 | `s6.c6` | Many systems mix the two. Slow-to-build features, like a customer's year of trading history, are computed overnight. The live request adds only what's new, the trade itself, so the answer is both quick and up to date. |
| 7 | `s7.c7` | Watch out: plan for the moments the model can't answer, with a simple fallback rule instead. Version every model so you can roll back. And compute features the same way in the overnight run and in the live service. |
| 8 | `s8.c8` | Recap: batch scores everyone on a schedule: simple, cheap, a little stale. Real-time scores each case on request: fresh, but fast, always on, and harder to run. Watch the slow tail, have a fallback, and mix the two where it helps. |
| 9 | `s8.c9` | Follow for more machine learning, visualised. |
