# Google Gemini TTS script — ROC curves and AUC (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A charity can afford to post its winter appeal to only some of its four thousand supporters. A model scores each one: how likely are they to give? |
| 2 | `s1.c2` | But where should it draw the line? |
| 3 | `s2.c3` | Pick a threshold, and you get one trade-off. At a score of zero point two, the charity reaches sixty-three percent of the people who would give, but thirteen percent of the people who won't also get a letter. |
| 4 | `s3.c4` | Slide the threshold down and both go up: more givers reached, but more letters wasted. |
| 5 | `s3.c5` | Plot every threshold at once and you get the ROC curve. |
| 6 | `s4.c6` | A model that guesses at random follows the diagonal. A perfect model goes straight up to the top-left corner. The closer to that corner, the better. |
| 7 | `s5.c7` | The area under the curve, or AUC, sums it up in one number. Here it's zero point eight five. |
| 8 | `s5.c8` | It has a neat meaning: pick one giver and one non-giver at random, and the model scores the giver higher eighty-five percent of the time. Random guessing scores zero point five. |
| 9 | `s6.c9` | The curve doesn't choose the threshold for you. If a letter costs two pounds and the average gift is fifteen pounds, the best point is the one that raises the most money: here, writing to the top twenty-seven percent of supporters. |
| 10 | `s6.c10` | That raises three thousand seven hundred and ninety-nine pounds after postage. Writing to everyone would raise just one hundred and fifteen pounds. |
| 11 | `s7.c11` | Watch out: AUC looks at every threshold, but you'll only use one. Two models can share an AUC and still differ where it matters. |
| 12 | `s7.c12` | And when givers are rare, check precision too. |
| 13 | `s8.c13` | Recap: each threshold is a trade-off, the ROC curve shows them all, AUC is the chance a giver outranks a non-giver, and the costs pick the point. |
| 14 | `s8.c14` | Follow for more machine learning, visualised. |
