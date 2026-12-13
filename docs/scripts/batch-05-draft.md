# Batch 5: draft scripts for review

Three more explainers in English, in the same format as batch 4: about 1½–2 minutes each, read by the Google voice. *Italics* describe what's on screen; {curly brackets} are numbers the maths fills in. All data is made up for teaching unless marked.

New sectors this batch, to keep the range wide: music streaming (songs and playlists), air travel (flight delays) and fitness (gym memberships).

---

## 1. k-nearest neighbours

**Category:** Supervised learning · **Thumbnail title:** "Tell me who your neighbours are" · **~270 words**

**Scene 1 · The question**

*Songs plotted by tempo (beats per minute) and energy, coloured by playlist: "workout" or "chill". A new grey song appears.*

1. Here are {n} songs from a streaming app, by tempo and energy, each in a "workout" or a "chill" playlist.
2. A new song arrives. Which playlist should it go in?

**Scene 2 · Look at the neighbours**

*Lines reach out from the new song to its {k} nearest songs; a ring grows until it holds them.*

3. k-nearest neighbours has a simple answer: find the {k} songs closest to it, and let them vote.
4. {votes} of the {k} are workout songs, so the new song goes in the workout playlist.

**Scene 3 · No training**

*The data table slides into a "memory" box: nothing is fitted.*

5. There's no training step. The model just remembers every example, and does all its work when a question arrives.

**Scene 4 · Distance needs scaling**

*Raw axes: tempo runs to 180, energy only to 1, so the ring is a thin sliver along tempo. After standardising, the ring is round and the neighbours change.*

6. Closeness is measured by distance, so scale your features first.
7. In raw units, tempo swamps energy, and the neighbours are the wrong songs. We covered this in feature scaling.

**Scene 5 · Choosing k**

*The background is shaded by the predicted playlist. With k = 1 the border is jagged, with islands around single songs; as k grows the border smooths; at k = {kBig} it is almost a straight line.*

8. The choice of k matters. With k equals one, every song counts, even odd ones, and the border is jagged. That's overfitting.
9. With a very large k, the border is too smooth and misses real detail. That's underfitting.
10. Pick an odd k for two classes to avoid ties, and choose its value with cross-validation, coming up in this series.

**Scene 6 · Predicting numbers too**

*The {k} nearest songs show their star ratings; the new song gets their average: {ratingPred}.*

11. It can predict numbers too. Average the neighbours' ratings, and the new song is predicted {ratingPred} stars.

**Scene 7 · The catch**

*A counter of distance calculations climbs as more songs are added to the memory.*

12. The catch: each prediction measures the distance to every stored example. With millions of songs, that's slow without clever indexing.

**Scene 8 · In practice**

*Two cards: "more like this" recommendations; filling in missing values from similar rows.*

13. You'll find the idea behind "more like this" recommendations, and in filling in missing values from similar rows.

**Scene 9 · Recap**

*Summary card.*

14. Recap: remember the examples, scale the features, find the k nearest, and let them vote.
15. Follow for more machine learning, visualised.

---

## 2. Random forests

**Category:** Supervised learning · **Thumbnail title:** "Why many trees beat one" · **~280 words**

**Scene 1 · The question**

*A departures board. Flights listed with departure hour, wind speed and how busy the airport is, marked "delayed" or "on time".*

1. Here are {n} flights, with the hour they left, the wind speed and how busy the airport was, and whether each one was delayed.
2. Can we predict which flights will be late?

**Scene 2 · One tree is fragile**

*A single decision tree grows on the data. Then the data is resampled slightly, and a different-looking tree grows; then another.*

3. A decision tree is a good start, but it's fragile. Change the data a little, and you can get a very different tree.
4. That's high variance, the same problem we saw in overfitting.

**Scene 3 · Many slightly different datasets**

*Rows are drawn into small bags, with some rows picked twice and some left out (greyed).*

5. A random forest grows many trees, each on a different random sample of the rows, drawn with replacement.
6. This is called bootstrapping. Each sample leaves out about a third of the rows.

**Scene 4 · Random features at each split**

*At each split, only a random subset of the three features lights up for the tree to choose from.*

7. There's a second dose of randomness. At each split, a tree may only choose from a random few of the features.
8. That stops every tree from relying on the same strong feature, so the trees disagree in useful ways.

**Scene 5 · The vote**

*A grid of {nTrees} small trees; a new flight drops through each, and each lights up "delayed" or "on time". The tally fills: {votesDelayed} delayed, {votesOnTime} on time.*

9. To predict, every tree votes. {votesDelayed} of {nTrees} trees say this flight will be delayed, so the forest says delayed.
10. For numbers, it averages the trees instead.

**Scene 6 · Why it works**

*Accuracy on new flights: one tree {accTree}, the forest {accForest}. A line chart shows test accuracy rising as trees are added, then levelling off.*

11. Each tree makes its own mistakes, and averaging cancels many of them out. One tree gets {accTree} of new flights right. The forest gets {accForest}.
12. Adding more trees doesn't cause overfitting. The accuracy just levels off.

**Scene 7 · A free check**

*The left-out rows of each bag are tested on the trees that never saw them ("out-of-bag"); the score fills in: {oobAcc}.*

13. The rows each tree never saw give a free test score, called the out-of-bag estimate. Here it's {oobAcc}, close to the real test score.

**Scene 8 · The trade-off**

*One readable tree beside a wall of trees.*

14. The cost: you lose the single readable tree. A forest is harder to explain, and slower to run.

**Scene 9 · Recap**

*Summary card.*

15. Recap: random rows, random features, many trees, one vote.
16. Follow for more machine learning, visualised.

---

## 3. Cross-validation

**Category:** Model evaluation · **Thumbnail title:** "Don't trust one lucky split" · **~280 words**

**Scene 1 · The question**

*Gym members by visits per month and months since joining, coloured "renewed" or "cancelled".*

1. A gym wants to predict which of its {n} members will renew their membership.
2. We hold back some members to test the model. But which ones?

**Scene 2 · One split is luck**

*The same data split five different ways at random; each split gives a different accuracy: from {accMin} to {accMax}.*

3. Split the data at random, and the score depends on which members landed in the test set.
4. Five different splits give anywhere from {accMin} to {accMax}. One split can be lucky, or unlucky.

**Scene 3 · k-fold cross-validation**

*The rows are dealt into {folds} coloured folds. Round by round, one fold turns into the test set while the others train.*

5. Cross-validation fixes this. Divide the data into {folds} equal parts, called folds.
6. Train on four, test on the fifth. Then rotate, until every fold has been the test set once.

**Scene 4 · The result**

*Five scores line up as dots, with their average and spread marked: {cvMean} ± {cvSd}.*

7. You get {folds} scores instead of one. Their average, {cvMean}, is a steadier estimate.
8. And their spread, plus or minus {cvSd}, tells you how much to trust it.

**Scene 5 · Tuning**

*A chart of cross-validated accuracy against k for k-nearest neighbours, k from 1 to {kMax}. The best k is highlighted: {kBest}.*

9. It's also how we choose settings, like the k in k-nearest neighbours.
10. Try each value, cross-validate each one, and keep the best. Here, k equals {kBest}.

**Scene 6 · Keep a final test set**

*The data splits once into a locked test box, then the remaining rows go through cross-validation. Only at the end does the box unlock: {testAcc}.*

11. Before any of this, lock away a final test set, and use it once, at the very end.

**Scene 7 · Special cases**

*Left: stratified folds, each with the same share of cancellations. Right: a timeline where each fold trains on the past and tests on the next month.*

12. If one class is rare, use stratified folds, so each fold keeps the same mix.
13. For data over time, never shuffle. Train on the past and test on the future, or you'll leak, as we saw in data leakage.

**Scene 8 · The cost**

*A timer: one model trained once vs {folds} times.*

14. The cost is time: {folds} folds means training {folds} models.

**Scene 9 · Recap**

*Summary card.*

15. Recap: rotate the test set, average the scores, tune on folds, and keep a final test set locked away.
16. Follow for more machine learning, visualised.

---

## Questions for you

1. **Examples:** songs and playlists (k-nearest neighbours), flight delays (random forests) and gym memberships (cross-validation). Happy with these sectors?
2. **k-nearest neighbours, line 13:** one line on "everything is far from everything" (the curse of dimensionality). Keep it, or leave it out of a short video?
3. **Random forests, scene 7:** it covers both out-of-bag scores and feature importance. Keep both, or just feature importance? Importance also has its own video later (topic 55).
4. **Cross-validation, scene 6:** the "optimistic after tuning" warning is subtle. Keep it, or simply say "keep a final test set"?
5. **Batch 6 proposal:** confusion matrix, gradient boosting (follows on from random forests), and the neuron and activation functions (first step into neural networks). OK?

## Decisions (review)

1. Examples approved: songs and playlists, flight delays, gym memberships.
2. k-nearest neighbours: curse-of-dimensionality line removed; the "slow with millions of songs" catch stands on its own.
3. Random forests: feature importance removed (it has its own video, topic 55); out-of-bag score kept as the one "free check".
4. Cross-validation: "optimistic after tuning" warning removed; the video simply says to lock away a final test set and use it once.
5. Batch 6 approved in principle: confusion matrix, gradient boosting, the neuron and activation functions (checked against the plan; see CURRICULUM.md).
