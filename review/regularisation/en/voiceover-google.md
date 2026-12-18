# Google Gemini TTS script — Regularisation (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A building society wants to predict how much its savers will deposit next month. It has seventy-two months of history, and forty economic indicators for each one. |
| 2 | `s2.c2` | Train a straight-line model on the first forty-eight months, using every column. On those months, it's out by just one point one million pounds. On the twenty-four months it hasn't seen, it's out by fourteen point one million: worse than just guessing the average. |
| 3 | `s2.c3` | With so many columns and so few months, the model can tune its weights to fit the noise. Look at them: huge, and pulling in opposite directions. |
| 4 | `s3.c4` | Regularisation adds a cost for big weights. The model now has to balance two things: fitting the data, and keeping its weights small. A single setting, the strength, controls how hard that pull is. |
| 5 | `s4.c6` | Ridge regression penalises the squared weights. Turn up the strength, and every weight shrinks. The swings calm down, and the error on new months falls to three point four million. |
| 6 | `s5.c7` | Lasso penalises the size of the weights instead. As it gets stronger, many weights hit exactly zero. Here it keeps only nine of the forty columns, including the four that really drive deposits, and the error falls to two point two million. |
| 7 | `s6.c8` | Too little, and you still overfit. Too much, and the model ignores the data and just predicts the average. |
| 8 | `s6.c9` | So pick the strength with cross-validation: try a range, and keep the one with the lowest error on held-out data. |
| 9 | `s7.c10` | Watch out: the penalty treats every weight the same. A savings rate is measured in percent, so it needs a big weight and pays a big penalty. House prices are in pounds, so the weight is tiny, and gets off lightly. |
| 10 | `s7.c11` | So put your columns on the same scale first. |
| 11 | `s8.c12` | Recap: regularisation adds a cost for big weights. Ridge shrinks them all, lasso sets many to zero, and cross-validation picks the strength. Scale your data first. |
| 12 | `s8.c13` | Follow for more machine learning, visualised. |
