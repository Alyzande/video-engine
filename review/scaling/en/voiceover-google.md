# Google Gemini TTS script — Feature scaling (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Here are forty used cars, by mileage and age. |
| 2 | `s1.c2` | Which car is most like this one: A, or B? |
| 3 | `s2.c3` | Many models measure similarity as distance. |
| 4 | `s2.c4` | But in raw units, a thousand miles counts a thousand times more than one year of age. |
| 5 | `s2.c5` | So mileage decides everything, and age is ignored. |
| 6 | `s3.c6` | Standardising fixes this: subtract each column's mean, then divide by its standard deviation. |
| 7 | `s3.c7` | Now one unit means one standard deviation, in every column. |
| 8 | `s4.c8` | And the nearest car changes, because age finally counts. |
| 9 | `s5.c9` | Scaling helps training too. Unscaled, gradient descent zig-zags down a narrow valley. |
| 10 | `s5.c10` | Scaled, the valley is much rounder, and it gets there in five steps instead of eighty-eight. |
| 11 | `s6.c11` | Another option, min-max scaling, squeezes each column between zero and one. |
| 12 | `s6.c12` | But one extreme value, like a taxi with three hundred and ten thousand miles, squashes everything else. |
| 13 | `s7.c13` | Models built on distances or gradients need scaling: K-means, nearest neighbours, PCA and neural networks. |
| 14 | `s7.c14` | Tree-based models don't. A split works the same in any units. |
| 15 | `s8.c15` | And fit the scaler on training data only, or the test set leaks in. |
| 16 | `s9.c16` | Recap: standardise for distance and gradient models, watch for extreme values, and fit on training data only. |
| 17 | `s9.c17` | Follow for more machine learning, visualised. |
