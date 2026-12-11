# Google Cloud TTS script — K-Means Clustering (en)

Each line is synthesised as a separate clip, so no pauses are needed — the video timeline places each clip at its cue.

**Voice:** female, en-GB. Shortlist to audition (one line each, a few pence): `en-GB-Chirp3-HD-Aoede`, `en-GB-Chirp3-HD-Kore`, `en-GB-Neural2-A`, `en-GB-Studio-C`. Chirp 3 HD sounds the most natural; Studio is the most “presenter-like”.

**Settings:** LINEAR16 (WAV), 48000 Hz, speaking rate 1.0 to start, same voice and settings for every line. Loudness is normalised afterwards, the same way as the human take.

Numbers are spelled out so the synthetic voice reads them the British way (“and” in “two hundred and forty-eight”).

| # | Cue | Text sent to TTS |
|---|-----|------------------|
| 1 | `s1.c1` | Here are sixty data points. None of them has a label. |
| 2 | `s1.c2` | Can an algorithm find the groups on its own? |
| 3 | `s2.c1` | K-means splits data into K clusters, each with a centre, called a centroid. |
| 4 | `s2.c3` | The goal: keep every point close to its centroid, by minimising the total squared distance. |
| 5 | `s3.c1` | First, choose K. Here, it's three. |
| 6 | `s3.c2` | Then place three centroids at random. |
| 7 | `s3.c3` | Libraries use a smarter start, k-means plus plus, but random shows the idea. |
| 8 | `s4.c1` | Step one, assign: each point joins its nearest centroid. |
| 9 | `s4.c2` | Dashed lines mark each centroid's territory. |
| 10 | `s5.c1` | Step two, update: each centroid moves to the mean of its points. |
| 11 | `s5.c2` | The total squared distance drops from four hundred and seven to two hundred and forty-nine. |
| 12 | `s6.c1` | Then repeat: points switch clusters, and the centroids follow. |
| 13 | `s6.c2` | Each round, fewer points move. |
| 14 | `s6.c3` | In round four nothing changes: the algorithm has converged. |
| 15 | `s7.c1` | But how do we choose K? |
| 16 | `s7.c2` | Here's the same data with K from one to six. |
| 17 | `s7.c3` | More clusters always fit tighter, so the lowest distance isn't the answer. |
| 18 | `s8.c1` | Plot the total squared distance for each K. |
| 19 | `s8.c2` | It falls steeply, then levels off. |
| 20 | `s8.c3` | The bend, or elbow, at K equals three is a good choice. |
| 21 | `s8.c4` | Real data is rarely this tidy: treat the elbow as a guide, not a rule. |
| 22 | `s9.c1` | In practice, cluster customers by visits per month and spend per visit, |
| 23 | `s9.c2` | and three segments emerge: occasional visitors, loyal regulars and high spenders. |
| 24 | `s10.c1` | One catch: K-means compares raw distances. |
| 25 | `s10.c2` | Unscaled, spend in pounds swamps visits, and the segments come out wrong. Standardise first, and they're found. |
| 26 | `s10.c4` | It's also pulled by outliers, and expects round clusters of similar size. |
| 27 | `s11.c1` | Recap: choose K, assign, update, and repeat until nothing changes. |
| 28 | `s11.c2` | Scale your features, and choose K with care. |
| 29 | `s11.c3` | Follow for more machine learning, visualised. |
