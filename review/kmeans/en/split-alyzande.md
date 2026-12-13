# Split report: kmeans (en, alyzande)

Take: `kmeans-en-alyzande.mp3` · 30 pauses found · speech 1.45–145.07 s · threshold -44.6 dBFS

Cut ranges applied: [[116.3, 117.6], [125.4, 129.6]] (times below are after cutting)

Listen to any line marked ⚠: its length is far from what the script predicts, so a boundary may be in the wrong place.

| # | Cue | Start | End | Length | vs expected | Text |
|---|---|---|---|---|---|---|
| 1 | `s1.c1` | 1.45 | 4.50 | 3.05 s | 1.01× | Here are sixty data points. None of them has a label. |
| 2 | `s1.c2` | 5.68 | 7.71 | 2.03 s | 0.84× | Can an algorithm find the groups on its own? |
| 3 | `s2.c1` | 9.51 | 13.69 | 4.18 s | 1.03× | K-means splits data into K clusters, each with a centre, called a centroid. |
| 4 | `s2.c3` | 14.64 | 19.66 | 5.02 s | 1.01× | The goal: keep every point close to its centroid, by minimising the total squared distance. |
| 5 | `s3.c1` | 22.48 | 24.86 | 2.38 s | 0.99× | First, choose K. Here, it's three. |
| 6 | `s3.c2` | 26.70 | 28.36 | 1.66 s | 0.76× | Then place three centroids at random. |
| 7 | `s3.c3` | 29.97 | 34.41 | 4.44 s | 1.08× | Libraries use a smarter start, k-means plus plus, but random shows the idea. |
| 8 | `s4.c1` | 37.53 | 41.76 | 4.23 s | 1.25× | Step one, assign: each point joins its nearest centroid. |
| 9 | `s4.c2` | 42.92 | 45.42 | 2.50 s | 0.99× | Dashed lines mark each centroid's territory. |
| 10 | `s5.c1` | 46.98 | 50.83 | 3.85 s | 1.05× | Step two, update: each centroid moves to the mean of its points. |
| 11 | `s5.c2` | 51.76 | 55.78 | 4.02 s | 0.88× | The total squared distance drops from four hundred and seven to two hundred and forty-nine. |
| 12 | `s6.c1` | 57.64 | 60.90 | 3.26 s | 0.88× | Then repeat: points switch clusters, and the centroids follow. |
| 13 | `s6.c2` | 62.45 | 64.48 | 2.03 s | 1.03× | Each round, fewer points move. |
| 14 | `s6.c3` | 65.61 | 68.93 | 3.32 s | 0.96× | In round four nothing changes: the algorithm has converged. |
| 15 | `s7.c1` | 71.27 | 72.35 | 1.08 s | 0.76× | But how do we choose K? |
| 16 | `s7.c2` | 73.86 | 76.13 | 2.27 s | 0.99× | Here's the same data with K from one to six. |
| 17 | `s7.c3` | 77.39 | 80.70 | 3.31 s | 0.84× | More clusters always fit tighter, so the lowest distance isn't the answer. |
| 18 | `s8.c1` | 82.54 | 84.53 | 1.99 s | 0.83× | Plot the total squared distance for each K. |
| 19 | `s8.c2` | 85.54 | 87.43 | 1.89 s | 0.89× | It falls steeply, then levels off. |
| 20 | `s8.c3` | 89.42 | 92.67 | 3.25 s | 1.06× | The bend, or elbow, at K equals three is a good choice. |
| 21 | `s8.c4` | 94.84 | 98.82 | 3.98 s | 1.04× | Real data is rarely this tidy: treat the elbow as a guide, not a rule. |
| 22 | `s9.c1` | 100.38 | 104.52 | 4.14 s | 1.11× | In practice, cluster customers by visits per month and spend per visit, |
| 23 | `s9.c2` | 106.64 | 111.43 | 4.79 s | 1.03× | and three segments emerge: occasional visitors, loyal regulars and high spenders. |
| 24 | `s10.c1` | 112.72 | 115.90 | 3.18 s | 1.21× | One catch: K-means compares raw distances. |
| 25 | `s10.c2` | 116.99 | 123.12 | 6.13 s | 1.00× | Unscaled, spend in pounds swamps visits, and the segments come out wrong. Standardise first, and they're found. |
| 26 | `s10.c4` | 126.08 | 130.14 | 4.06 s | 1.05× | It's also pulled by outliers, and expects round clusters of similar size. |
| 27 | `s11.c1` | 132.39 | 137.49 | 5.10 s | 1.24× | Recap: choose K, assign, update, and repeat until nothing changes. |
| 28 | `s11.c2` | 139.41 | 141.57 | 2.16 s | 0.84× | Scale your features, and choose K with care. |
| 29 | `s11.c3` | 142.46 | 145.07 | 2.61 s | 0.95× | Follow for more machine learning, visualised. |

## Checks

- ✓ every line length is plausible
