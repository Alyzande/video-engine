# Google Gemini TTS script — Feature engineering (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A mortgage lender wants to predict which applications will complete, so its team can help the ones at risk. It has the raw columns: dates, the property price, the loan, the applicant's income. A model trained on them scores zero point seven eight. Can better columns do better? |
| 2 | `s2.c2` | Feature engineering means building new columns from the ones you have, so the pattern is easier for the model to find. It uses what you know about the problem, not just the data. |
| 3 | `s3.c3` | Lenders think in ratios. A loan of two hundred thousand pounds means something very different on a house worth two hundred and ten thousand pounds than on one worth five hundred thousand pounds. Loan-to-value and loan-to-income capture that in one number each. |
| 4 | `s4.c4` | Raw dates mean little to a model. "Days since we last heard from the applicant" means a lot: applications that go quiet are the ones that stall. Dates can also become the day of the week or the month. |
| 5 | `s5.c5` | With the same model and the same data, adding these features lifts the score from zero point seven eight to zero point eight six. The model didn't get cleverer; the columns did. |
| 6 | `s6.c6` | Other common moves: group rare categories together, count things, like documents still outstanding, and turn text or addresses into useful flags. Each one should have a reason you can explain. |
| 7 | `s7.c7` | Watch out: never build features from information you wouldn't have at prediction time. A column like "completion fee paid" looks brilliant but only exists after the outcome. That's leakage. And build every feature the same way in training and in use. |
| 8 | `s8.c8` | Recap: feature engineering builds better columns from the ones you have. Ratios, time since events, counts and grouped categories often beat raw values. Use what you know about the problem, and never use information from the future. |
| 9 | `s8.c9` | Follow for more machine learning, visualised. |
