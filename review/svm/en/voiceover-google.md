# Google Gemini TTS script — Support vector machines (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | A factory monitors its motors. Here are sixty readings of vibration and temperature, marked healthy or failing. |
| 2 | `s1.c2` | Lots of straight lines separate the two groups. Which one is best? |
| 3 | `s2.c3` | A support vector machine picks the line with the widest gap on either side. This gap is called the margin. |
| 4 | `s2.c4` | Think of it as the widest street you can draw between the two groups. A wide street leaves room. New readings can land a little off and still fall on the right side. |
| 5 | `s3.c5` | Only the points on the edge of the street decide where it goes. These are the support vectors, three of the sixty readings. |
| 6 | `s3.c6` | Move any other point, and nothing changes. |
| 7 | `s4.c7` | Real data overlaps, so the street is allowed to have a few points inside it. A setting called C decides how strict to be. |
| 8 | `s4.c8` | A high C gives a narrow street with few training mistakes, and can overfit. A low C gives a wider, more forgiving street. Choose C with cross-validation. |
| 9 | `s5.c9` | Sometimes no straight line works: here the failing readings surround the healthy ones. |
| 10 | `s5.c10` | The kernel trick lets the model work as if the data had an extra dimension. Up there, a flat cut separates the groups. Down here, it becomes a curve. The most common choice is the RBF kernel. |
| 11 | `s6.c11` | Scale your features first, because the margin is measured in distances. |
| 12 | `s6.c12` | Support vector machines shine on small and medium data sets, but get slow on millions of rows. |
| 13 | `s7.c13` | Recap: find the widest street between the classes, let the support vectors set it, tune C for how strict to be, and use a kernel for curved boundaries. |
| 14 | `s7.c14` | Follow for more machine learning, visualised. |
