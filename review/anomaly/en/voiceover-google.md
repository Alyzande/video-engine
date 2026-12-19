# Google Gemini TTS script — Anomaly detection (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A company processes eight thousand one hundred and five staff expense claims a month. Its auditors have time to check a few hundred. Which ones should they look at first? |
| 2 | `s2.c2` | Nobody has labelled the claims as right or wrong, so there's nothing to train a classifier on. Anomaly detection looks for claims that are rare and different from the rest, and puts them in front of a person. |
| 3 | `s3.c3` | The simplest check looks at one column at a time: flag any amount far above the usual. That catches a nine-hundred-pound hotel night. |
| 4 | `s3.c4` | But it misses odd combinations, like a small taxi claim at three in the morning on a Sunday, from someone who never travels for work. |
| 5 | `s4.c5` | An isolation forest looks at all the columns together. It makes random cuts through the data. An unusual claim gets cut off on its own after just a few cuts: here, five. |
| 6 | `s4.c6` | A typical claim, deep in the crowd, takes many more: fifteen. Average over hundreds of random trees, and the quickest to isolate are the most unusual. |
| 7 | `s5.c7` | Every claim gets a score. You decide how many the auditors can look at. Here, the top two percent: that's one hundred and sixty-two claims a month. |
| 8 | `s6.c8` | When the auditors checked them, forty-nine of the one hundred and sixty-two flagged claims were real problems: personal spending, wrong currencies, an inflated hotel bill, and that taxi. A random sample of the same size found just one. |
| 9 | `s7.c9` | Watch out: unusual isn't the same as wrong. A real business trip to Tokyo was flagged. |
| 10 | `s7.c10` | And wrong isn't always unusual. Small, regular overclaims on mileage look perfectly ordinary, and a duplicate looks just like the original. Catch known problems with simple rules, keep a person in the loop, and feed their findings back in. |
| 11 | `s8.c11` | Recap: anomaly detection flags what's rare and different, with no labels needed. An isolation forest isolates odd points in a few random cuts. Choose how many to flag, and let people decide. |
| 12 | `s8.c12` | Follow for more machine learning, visualised. |
