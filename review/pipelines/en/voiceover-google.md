# Google Gemini TTS script — ML pipelines and experiment tracking (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | An insurer retrains its motor pricing model every month. An auditor asks why one driver's premium changed in March, but nobody can rebuild March's model: the notebook has changed, and the data has moved on. Retraining it today gives premiums up to seventy-two percent different. |
| 2 | `s2.c2` | A pipeline turns the steps into code that runs the same way every time: extract the data, check it, build the features, train, evaluate, and register the model. No copying and pasting, no steps done by hand. |
| 3 | `s3.c3` | To rebuild a model exactly, pin four things: a snapshot of the data, the version of the code, the settings and random seed, and the software environment. Rerun with all four, and you get the same model and the same premiums. |
| 4 | `s4.c4` | Experiment tracking records every run: what went in, which settings, and how well it scored. Instead of "I think the March model used the new postcode features", you can look it up, and compare any two runs side by side. |
| 5 | `s5.c5` | Then automate it. The pipeline runs on a schedule each month, and a gate decides what happens next: the new model goes live only if it scores as well as the current one and passes the checks, like stable prices for similar drivers. |
| 6 | `s6.c6` | Now any premium can be traced back: to the model version, the run that built it, its data and its code. That answers auditors, makes mistakes easy to roll back, and lets new team members see exactly how the model was made. |
| 7 | `s7.c7` | Watch out: build features with the same code in training and in live pricing, or they drift apart. A seed alone doesn't make a run reproducible if the data underneath has changed. And a tracker only helps if every run is logged, not just the good ones. |
| 8 | `s8.c8` | Recap: a pipeline runs every step as code, the same way each time. Pin data, code, settings and environment to rebuild any model. Track every run, gate what goes live, and you can explain any prediction later. |
| 9 | `s8.c9` | Follow for more machine learning, visualised. |
