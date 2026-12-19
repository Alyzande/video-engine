# Google Gemini TTS script — Outliers (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A second-hand marketplace shows the typical price of used bikes. Then one seller types fifteen thousand pounds instead of a hundred and fifty. The average jumps from three hundred and sixty-two to four hundred and twenty-one pounds. |
| 2 | `s2.c2` | An outlier is a value far from the rest. Some are mistakes: a typo, or a price entered in pence. Some are real but rare, like a four-thousand-pound racing bike. The maths can't tell which is which. You need to look. |
| 3 | `s3.c3` | Outliers drag the mean, but not the median. Here, one typo moves the mean by fifty-nine pounds, and the median by less than three. When you report a typical value, the median is often the safer choice. |
| 4 | `s4.c4` | A common rule uses the middle half of the data. Take the box from the lower to the upper quartile, and flag anything more than one and a half box-lengths beyond it. Here, that flags eight of two hundred and forty-six listings. |
| 5 | `s5.c5` | Another rule flags anything more than three standard deviations from the mean. But big outliers inflate the standard deviation, so smaller ones slip under the line. Here, it flags only two. |
| 6 | `s6.c6` | For each one, decide: fix it if you can tell what was meant, remove it if it's an error you can't fix, and keep it if it's real. Then a price model fitted on bike age shows prices falling thirty-six pounds a year, instead of nineteen. |
| 7 | `s7.c7` | Watch out: don't delete outliers just to tidy a chart. Sometimes they're the most important rows, like a fraudulent payment or a failing machine. Write down what you removed and why. |
| 8 | `s8.c8` | Recap: outliers are values far from the rest. They drag the mean, not the median. Find them with a rule based on quartiles, look at each one, then fix, remove or keep, and record what you did. |
| 9 | `s8.c9` | Follow for more machine learning, visualised. |
