# Google Gemini TTS script — Sampling and the central limit theorem (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A government department wants to publish how long licence applications take to process. It handled twenty-four thousand last year, but checking each case file properly takes time. Could a sample tell it enough? |
| 2 | `s2.c2` | A sample is a smaller set drawn from the whole population. If it's drawn at random, every case has the same chance of being picked, so the sample's average is a fair estimate of the true one: here, seven point three days against a true eight point two. |
| 3 | `s3.c3` | Take another random sample of fifty, and you get a slightly different average. Repeat that a thousand times and plot all the averages. Something surprising happens. |
| 4 | `s4.c4` | The processing times themselves are lopsided: most quick, a few very slow. But the averages of samples form a bell-shaped, normal curve, centred on the true average. That's the central limit theorem: averages of enough independent values are close to normally distributed, whatever the original shape. |
| 5 | `s5.c5` | Bigger samples give narrower curves. The spread of the averages, the standard error, shrinks with the square root of the sample size. Samples of two hundred give averages within about one point two days of the truth, ninety-five times in a hundred. |
| 6 | `s6.c6` | This is why so much of statistics works. Confidence intervals, significance tests and A/B tests all rely on averages being roughly normal, even when the data isn't. |
| 7 | `s7.c7` | Watch out: the theorem needs independent values and large enough samples. An outage delays hundreds of cases together, and very heavy tails, like rare cases that take a year, need much bigger samples before the averages settle. |
| 8 | `s8.c8` | Recap: a random sample gives a fair estimate. Averages of many samples form a normal curve, whatever the data's shape, and bigger samples make it narrower. Check that values are independent, and beware heavy tails. |
| 9 | `s8.c9` | Follow for more machine learning, visualised. |
