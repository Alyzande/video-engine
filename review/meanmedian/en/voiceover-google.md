# Google Gemini TTS script — Mean, median and spread (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | An estate agent wants to tell buyers what a typical house costs in a market town. Last year, one hundred and eighty homes sold. Add them up and divide, and the average is two hundred and eighty-nine thousand pounds. But most buyers never saw a house at that price. |
| 2 | `s2.c2` | That average is the mean: the total divided by the count. It's the balance point of the data. A few very expensive sales pull it up, like the country house that sold for two million three hundred and fifty thousand pounds. |
| 3 | `s3.c3` | The median is the middle value when you line the prices up in order. Half the homes sold for less, half for more. Here it's two hundred and forty-nine thousand pounds, which is forty thousand pounds below the mean. For skewed data like house prices, it's usually the better "typical" value. |
| 4 | `s4.c4` | A typical value isn't the whole story. Two towns can have the same median and very different markets. Spread tells you how far prices stray from the middle. |
| 5 | `s5.c5` | The simplest measure is the range: dearest minus cheapest, here two million two hundred and eighteen thousand pounds. But one sale can stretch it. The interquartile range covers the middle half of the sales: from one hundred and ninety-six thousand pounds to three hundred and fourteen thousand pounds. It ignores the extremes. |
| 6 | `s6.c6` | The standard deviation measures the typical distance from the mean. Square each distance, average them, and take the square root: here, two hundred and two thousand pounds. It uses every sale, so, like the mean, it's sensitive to the extremes. |
| 7 | `s7.c7` | Watch out: always ask which average you're looking at. Across England and Wales in two thousand and twenty-five, the mean sale price was three hundred and seventy-three thousand pounds, but the median was three hundred thousand pounds: about two homes in three sold for less than the "average". Report a typical value and a spread together, and say which ones you used. |
| 8 | `s8.c8` | Recap: the mean is the balance point, and extremes pull it. The median is the middle value, and it's robust. Range, interquartile range and standard deviation describe spread. Report both a centre and a spread. |
| 9 | `s8.c9` | Follow for more machine learning, visualised. |
