# Batch 3: draft scripts for review

Three more explainers in English, in the same format as batch 2: about 2–2½ minutes each, read by the Google voice. *Italics* describe what's on screen; {curly brackets} are numbers the maths fills in. All data is made up for teaching.

---

## 1. Decision trees

**Category:** Supervised learning · **Thumbnail title:** "How a decision tree decides" · **~300 words**

**Scene 1 · The question**

*Dots of two colours, parcel deliveries that arrived on time and ones that were late, plotted by distance and number of stops on the van's route.*

1. Here are {n} parcel deliveries. Some arrived on time, some were late.
2. Can we find simple rules that tell them apart?

**Scene 2 · The first question**

*A vertical cut slides across the plot; the two sides recolour as it moves.*

3. A decision tree asks one yes-or-no question at a time.
4. It tries every possible cut, and keeps the one that best separates the groups.

**Scene 3 · Measuring "best"**

*Two bars for each side of the cut: how mixed each side is. A purity readout.*

5. "Best" means the groups on each side are as pure as possible.
6. A common measure is Gini impurity: zero means one colour only.

**Scene 4 · Splitting again**

*The left side gets its own horizontal cut; the tree diagram grows a branch beside the plot.*

7. Then it repeats on each side, asking a new question.
8. Each answer adds a branch, and the plot becomes a set of rectangles.

**Scene 5 · Reading the tree**

*The finished tree, three levels; one path lights up from top to leaf.*

9. To predict, follow the questions from the top.
10. More than {km} kilometres, and more than {stops} stops? Likely to be late.

**Scene 6 · Growing too far**

*The tree keeps splitting until every point has its own tiny box; training accuracy 100 percent, test accuracy drops.*

11. Keep splitting, and the tree can carve a box for every single delivery.
12. It scores 100 percent on the data it learned from, and only {test_acc} on new deliveries.
13. That's overfitting: it memorised the noise.

**Scene 7 · Keeping it in check**

*A depth slider; test accuracy peaks at a moderate depth.*

14. Limit the depth, or require a minimum number of deliveries per leaf.
15. Here, a depth of {best_depth} works best on new data.

**Scene 8 · Strengths and limits**

*Two short lists side by side.*

16. Trees are easy to explain, and need no feature scaling.
17. But a single tree is unstable: small changes in the data can change it a lot. Forests fix that, in another video.

**Scene 9 · Recap**

*Summary card.*

18. Recap: ask the question that best separates the groups, repeat, and stop before it memorises.
19. Follow for more machine learning, visualised.

---

## 2. Train/test splits and data leakage

**Category:** Preparing data · **Thumbnail title:** "Why your model scored 99% and failed" · **~300 words**

**Scene 1 · The question**

*A model card shows "Accuracy 99%". Then a second card: "In production: 61%".*

1. A model scores 99 percent in testing, then fails in the real world.
2. What went wrong?

**Scene 2 · Why we split**

*A table of rows; most slide into a "train" pile, the rest into a "test" pile, which is locked.*

3. A model must be judged on data it has never seen.
4. So before training, set aside a test set, and don't touch it.

**Scene 3 · Fitting the training data**

*A wiggly curve passes through every training point; then the test points appear and miss it.*

5. A model can fit its training data perfectly and still fail on new data.
6. The test set is how you find out.

**Scene 4 · Leakage**

*A drop of colour drips from the test pile into the training pile.*

7. Data leakage is when information from the test set, or from the future, sneaks into training.
8. The model looks brilliant, because it has seen the answers.

**Scene 5 · Leak one: preprocessing**

*Scaling computed on all rows, with an arrow showing the test rows influencing the mean.*

9. A common leak: scaling or filling gaps using statistics from all the data, test set included.
10. Fit those steps on the training data only, then apply them to the test data.

**Scene 6 · Leak two: time**

*A timeline; a random split scatters future rows into training. A time-based split keeps them after.*

11. With time series, a random split lets the model learn from the future.
12. Split by date instead: train on the past, test on what came after.

**Scene 7 · Leak three: the answer in disguise**

*A feature column labelled "account closed date" glows: it only exists for customers who left.*

13. Sometimes a feature only exists because of the outcome. Like "account closed date" when predicting who leaves.
14. Ask of every feature: would I really know this at the moment of prediction?

**Scene 8 · Validation**

*Three piles: train, validation, test.*

15. Tune your model on a separate validation set, and touch the test set once, at the end.

**Scene 9 · Recap**

*Summary card.*

16. Recap: split first, fit preprocessing on training data only, split time by date, and question every feature.
17. Follow for more machine learning, visualised.

---

## 3. Principal component analysis (PCA)

**Category:** Unsupervised learning · **Thumbnail title:** "PCA: fewer columns, same story" · **~290 words**

**Scene 1 · The question**

*A spreadsheet with many columns; then a 2D scatter of two closely related measurements.*

1. Real datasets can have hundreds of columns, and many say almost the same thing.
2. Can we keep the story and drop the repetition?

**Scene 2 · The direction of most spread**

*A line through the cloud rotates; a readout shows the spread of the points projected onto it, rising and falling.*

3. Look for the direction where the data spreads out the most.
4. That's the first principal component.

**Scene 3 · Projecting**

*Each point drops onto the line; the shadows keep their spread.*

5. Project every point onto that line, and one number replaces two.
6. Here it keeps {pc1_percent} of the variation.

**Scene 4 · The second component**

*A second line appears at right angles to the first.*

7. The second component is at right angles to the first, and captures what's left.
8. Together, they describe the data fully, just from a better angle.

**Scene 5 · Many columns**

*A bar chart: variance explained by each component, falling quickly; a cumulative line.*

9. With {d} columns, the first few components often carry most of the information.
10. Here, {k} components keep {cum_percent} of it.

**Scene 6 · Seeing high-dimensional data**

*Data with {d} columns squashed down to 2 components; groups become visible.*

11. Squash it down to two components, and you can finally see it, and spot groups.

**Scene 7 · Scale first**

*Two versions side by side: unscaled, where one large-unit feature dominates the direction; scaled, balanced.*

12. Like K-means, PCA is sensitive to units. Pounds swamp percentages.
13. Standardise your features first.

**Scene 8 · Trade-offs**

*Components shown as blends of the original columns.*

14. The catch: each component is a blend of the original columns, so it's harder to explain.
15. And PCA only finds straight-line patterns.

**Scene 9 · Recap**

*Summary card.*

16. Recap: find the directions of most spread, keep the top few, scale first.
17. Follow for more machine learning, visualised.

---

## Questions for you

1. **Decision trees example:** changed from customer churn to late parcel deliveries, because churn has its own application video (wholesale) and the series needs a range of sectors. OK?
2. **Data leakage:** the "99 percent then 61 percent" story isn't real data, but it's a typical pattern. Should it carry the illustrative tag, or is the framing clear enough?
3. **PCA:** pitched at the right level for apprentices, without any eigenvector maths?
4. **Batch 4 proposal:** logistic regression, feature scaling, overfitting and the bias–variance trade-off. OK?
