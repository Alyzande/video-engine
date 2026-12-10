# Narration script: ml.unsupervised.kmeans (en)

Estimated length **130.1 s** (target 90–120 s) · 283 spoken words · timings are estimates until audio is recorded.

Spoken text is shown first; if the on-screen caption differs it is shown underneath.

## 1. K-Means Clustering  _(hook, 0.0–8.6 s)_

- **0.3 s** · Here are 60 data points. None of them has a label.
- **4.9 s** · Can an algorithm find the groups on its own?

## 2. Group data into K clusters  _(principle, 8.6–20.3 s)_

- **8.8 s** · K-means splits data into K clusters, each with a centre, called a centroid.
- **14.3 s** · The goal: keep every point close to its centroid, by minimising the total squared distance.
  - caption: _The goal: keep every point close to its centroid, by minimising the total squared distance, Σd²._

## 3. Place K centroids  _(mechanism, 20.3–31.9 s)_

- **20.5 s** · First, choose K. Here, it's 3.
- **23.6 s** · Then place 3 centroids at random.
- **26.6 s** · Libraries use a smarter start, k-means plus plus, but random shows the idea.
  - caption: _Libraries use a smarter start, k-means++, but random shows the idea._

## 4. Nearest centroid wins  _(mechanism, 31.9–39.6 s)_

- **32.2 s** · Step one, assign: each point joins its nearest centroid.
- **36.4 s** · Dashed lines mark each centroid's territory.

## 5. Move to the mean  _(mechanism, 39.6–49.3 s)_

- **39.9 s** · Step two, update: each centroid moves to the mean of its points.
- **45.2 s** · The total squared distance drops from 407 to 249.
  - caption: _Σd² drops from 407 to 249._

## 6. Until nothing changes  _(mechanism, 49.3–61.8 s)_

- **49.5 s** · Then repeat: points switch clusters, and the centroids follow.
- **54.2 s** · Each round, fewer points move.
- **57.5 s** · In round 4, nothing changes: the algorithm has converged.

## 7. How many clusters?  _(configuration, 61.8–73.9 s)_

- **62.0 s** · But how do we choose K?
- **64.6 s** · Here's the same data with K from one to six.
- **69.1 s** · More clusters always fit tighter, so the lowest distance isn't the answer.

## 8. The elbow method  _(configuration, 73.9–91.6 s)_

- **74.2 s** · Plot the total squared distance for each K.
  - caption: _Plot Σd² for each K._
- **77.8 s** · It falls steeply, then levels off.
- **80.5 s** · The bend, or elbow, at K equals 3, is a good choice.
  - caption: _The bend, or elbow, at K = 3, is a good choice._
- **85.6 s** · Real data is rarely this tidy: treat the elbow as a guide, not a rule.

## 9. Customer segmentation  _(application, 91.6–103.0 s)_

- **91.8 s** · In practice, cluster customers by visits per month and spend per visit,
- **96.8 s** · and three segments emerge: occasional visitors, loyal regulars and high spenders.

## 10. Scale your features  _(limitations, 103.0–118.0 s)_

- **103.3 s** · One catch: K-means compares raw distances.
- **105.9 s** · Unscaled, spend in pounds swamps visits, and the segments come out wrong. Standardise first, and they're found.
- **113.2 s** · It's also pulled by outliers, and expects round clusters of similar size.

## 11. K-means in short  _(summary, 118.0–130.1 s)_

- **118.3 s** · Recap: choose K, assign, update, and repeat until nothing changes.
- **122.7 s** · Scale your features, and choose K with care.
- **126.4 s** · Follow for more machine learning, visualised.

## Automated checks

- ⚠ Estimated length 130.1 s is outside target 90–120 s
