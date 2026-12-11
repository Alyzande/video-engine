# Voiceover script — K-Means Clustering (en) — Alyzande

Version 1 · 29 lines · 283 words · about 130 s of video.

## Before you press record

1. **Audacity settings:** Project Rate **48000 Hz**, recording channels **1 (Mono)**. Input level so your loudest words peak around **−12 dB** (the meter should never hit 0).
2. Quiet room, phone on silent, a glass of water. Soft furnishings help.
3. Microphone about a hand-span (15–20 cm) from your mouth, slightly off to the side.
4. Press record, then stay silent for **3 seconds** (room tone — the tool uses it to measure background noise).

## How to read it

- Read in **one take**, top to bottom, at a relaxed teaching pace.
- **⏸** means pause: **count two in your head** (about 1.5 s). The splitting tool cuts the recording at these pauses, so please don't skip them — and try not to pause that long mid-line.
- **⏸⏸** between scenes: pause a little longer (count three).
- **Mistake?** Stop, pause (count three), and say the **whole line again** from its start. Keep going. You can either delete the bad attempt in Audacity afterwards, or leave it and tell me the line number; I'll cut it out.
- Commas are breaths, not pauses.
- End with 3 seconds of silence, then stop.

## Pronunciation

- **K-means** — “kay-means”.
- **K** on its own — the letter “kay”.
- **k-means plus plus** — say it as written; the screen shows “k-means++”.
- **centroid** — “SEN-troyd”.
- **total squared distance** — the screen shows Σd²; never read the symbol.
- **Numbers** are written out below exactly as they should be read.
- **Standardise** — British spelling, normal pronunciation.

## Export

File → Export → Export as WAV, **signed 16-bit PCM**, mono. Name it:

`kmeans-en-alyzande-take1.wav`

No noise reduction or effects needed — the tool normalises the loudness.

---

## Script

*(3 seconds of silence)*

### Scene 1 · K-Means Clustering

**1.** Here are sixty data points. None of them has a label.  <sub>`s1.c1`</sub>

⏸

**2.** Can an algorithm find the groups on its own?  <sub>`s1.c2`</sub>

⏸⏸

### Scene 2 · Group data into K clusters

**3.** K-means splits data into K clusters, each with a centre, called a centroid.  <sub>`s2.c1`</sub>

⏸

**4.** The goal: keep every point close to its centroid, by minimising the total squared distance.  <sub>`s2.c3`</sub>

⏸⏸

### Scene 3 · Place K centroids

**5.** First, choose K. Here, it's three.  <sub>`s3.c1`</sub>

⏸

**6.** Then place three centroids at random.  <sub>`s3.c2`</sub>

⏸

**7.** Libraries use a smarter start, k-means plus plus, but random shows the idea.  <sub>`s3.c3`</sub>

⏸⏸

### Scene 4 · Nearest centroid wins

**8.** Step one, assign: each point joins its nearest centroid.  <sub>`s4.c1`</sub>

⏸

**9.** Dashed lines mark each centroid's territory.  <sub>`s4.c2`</sub>

⏸⏸

### Scene 5 · Move to the mean

**10.** Step two, update: each centroid moves to the mean of its points.  <sub>`s5.c1`</sub>

⏸

**11.** The total squared distance drops from four hundred and seven to two hundred and forty-nine.  <sub>`s5.c2`</sub>

⏸⏸

### Scene 6 · Until nothing changes

**12.** Then repeat: points switch clusters, and the centroids follow.  <sub>`s6.c1`</sub>

⏸

**13.** Each round, fewer points move.  <sub>`s6.c2`</sub>

⏸

**14.** In round four nothing changes: the algorithm has converged.  <sub>`s6.c3`</sub>

⏸⏸

### Scene 7 · How many clusters?

**15.** But how do we choose K?  <sub>`s7.c1`</sub>

⏸

**16.** Here's the same data with K from one to six.  <sub>`s7.c2`</sub>

⏸

**17.** More clusters always fit tighter, so the lowest distance isn't the answer.  <sub>`s7.c3`</sub>

⏸⏸

### Scene 8 · The elbow method

**18.** Plot the total squared distance for each K.  <sub>`s8.c1`</sub>

⏸

**19.** It falls steeply, then levels off.  <sub>`s8.c2`</sub>

⏸

**20.** The bend, or elbow, at K equals three is a good choice.  <sub>`s8.c3`</sub>

⏸

**21.** Real data is rarely this tidy: treat the elbow as a guide, not a rule.  <sub>`s8.c4`</sub>

⏸⏸

### Scene 9 · Customer segmentation

**22.** In practice, cluster customers by visits per month and spend per visit,  <sub>`s9.c1`</sub>

⏸

**23.** and three segments emerge: occasional visitors, loyal regulars and high spenders.  <sub>`s9.c2`</sub>

⏸⏸

### Scene 10 · Scale your features

**24.** One catch: K-means compares raw distances.  <sub>`s10.c1`</sub>

⏸

**25.** Unscaled, spend in pounds swamps visits, and the segments come out wrong. Standardise first, and they're found.  <sub>`s10.c2`</sub>

⏸

**26.** It's also pulled by outliers, and expects round clusters of similar size.  <sub>`s10.c4`</sub>

⏸⏸

### Scene 11 · K-means in short

**27.** Recap: choose K, assign, update, and repeat until nothing changes.  <sub>`s11.c1`</sub>

⏸

**28.** Scale your features, and choose K with care.  <sub>`s11.c2`</sub>

⏸

**29.** Follow for more machine learning, visualised.  <sub>`s11.c3`</sub>

⏸⏸

*(3 seconds of silence, then stop)*
