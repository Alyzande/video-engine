# Batch 4: draft scripts for review

Three more explainers in English, in the same format as batches 2 and 3: about 1½–2 minutes each, read by the Google voice. *Italics* describe what's on screen; {curly brackets} are numbers the maths fills in. All data is made up for teaching unless marked.

New sectors this batch, to keep the range wide: sport (football shots), motoring (used cars) and hospitality (a café).

---

## 1. Logistic regression

**Category:** Supervised learning · **Thumbnail title:** "From a straight line to a probability" · **~280 words**

**Scene 1 · The question**

*Shots at goal plotted by distance from goal: goals sit along the top (1), misses along the bottom (0).*

1. Here are {n} shots at goal, and whether each one went in.
2. Can we predict the chance a shot scores, from how far out it was taken?

**Scene 2 · Why not a straight line?**

*A straight line fitted through the 0s and 1s runs below 0 and above 1 at the edges, which are shaded as impossible.*

3. A straight line doesn't work. It predicts chances below zero, and above one hundred percent.

**Scene 3 · The S-curve**

*The line bends into an S-shaped curve that flattens at 0 and 1.*

4. Logistic regression bends the line into an S-shaped curve that always stays between zero and one.
5. The curve is called the sigmoid.

**Scene 4 · Reading it**

*A dashed read-off: up from {d} metres to the curve, then across to the probability axis.*

6. Read it like this: a shot from {d} metres scores about {p} of the time.

**Scene 5 · How it learns**

*The curve shifts and steepens; each shot shows a bar for its penalty, longest for confident wrong predictions. A log-loss readout falls.*

7. Training adjusts the curve to give high chances to the shots that scored, and low chances to the misses.
8. Confident wrong answers are punished hardest. This penalty is called log loss.

**Scene 6 · Inside the model**

*Two linked panels: a straight line z = w × distance + b, and the sigmoid squeezing z into 0 to 1.*

9. Inside, it's still a straight line, a weighted sum of the inputs. The sigmoid squeezes it into a probability.
10. Each extra metre multiplies the odds of scoring by {oddsRatio}.

**Scene 7 · Making a decision**

*A horizontal cut-off at 50% meets the curve; shots closer than the boundary are labelled "predict goal".*

11. To make a yes-or-no call, pick a cut-off. At fifty percent, shots from inside {boundary} metres are predicted goals.
12. Choose the cut-off the way we did for precision and recall: by the cost of each mistake.

**Scene 8 · More inputs**

*A pitch view: shots by distance and angle, coloured by goal or miss, with a straight boundary line between them.*

13. With two inputs, like distance and angle, the boundary becomes a straight line across the pitch.
14. That's why logistic regression is called a linear classifier.

**Scene 9 · In practice**

*Two cards: football "expected goals"; bank credit scoring.*

15. It's the idea behind expected goals in football, and it's used to score loan applications, because its weights are easy to explain.

**Scene 10 · Recap**

*Summary card.*

16. Recap: a straight line inside, a sigmoid outside, trained with log loss, and a cut-off to decide.
17. Follow for more machine learning, visualised.

---

## 2. Feature scaling

**Category:** Preparing data · **Thumbnail title:** "Why miles drown out years" · **~270 words**

**Scene 1 · The question**

*Used cars plotted by mileage and age; one car is highlighted, with two candidates nearby.*

1. Here are {n} used cars, by mileage and age.
2. Which car is most like this one?

**Scene 2 · Distance in raw units**

*The plot redrawn at true scale: one mile and one year the same length. The age axis collapses to a thin strip; the "nearest" car is the one with the closest mileage, whatever its age.*

3. Many models measure similarity as distance.
4. But in raw units, a gap of a thousand miles counts a thousand times more than a year of age.
5. So mileage decides everything, and age is ignored.

**Scene 3 · Standardising**

*Each axis is re-centred and stretched; the cloud becomes round. Readouts show each column's mean and standard deviation.*

6. Standardising fixes this: subtract each column's mean, then divide by its standard deviation.
7. Now one unit means one standard deviation, in every column.

**Scene 4 · A different neighbour**

*Distance rings around the highlighted car; the nearest neighbour switches to a car of similar age and mileage.*

8. And the nearest car changes, because age finally counts.

**Scene 5 · Faster training**

*Contour plots side by side: a narrow valley with a zig-zag gradient descent path; a round bowl with a direct path. Step counters.*

9. Scaling helps training too. Unscaled, gradient descent zig-zags down a narrow valley.
10. Scaled, the valley is round, and it heads straight for the bottom: {scaledSteps} steps instead of {unscaledSteps}.

**Scene 6 · Min-max scaling**

*The same column squeezed into 0 to 1; then one extreme car (a {outlierMiles}-mile taxi) is added, and everyone else is squashed into a corner.*

11. Another option, min-max scaling, squeezes each column between zero and one.
12. But one extreme value squashes everything else.

**Scene 7 · Who needs it**

*Two lists: "needs scaling" (K-means, nearest neighbours, PCA, neural networks, regularised regression); "doesn't" (decision trees, random forests).*

13. Models built on distances or gradients need scaling: K-means, nearest neighbours, PCA and neural networks.
14. Tree-based models don't. A split works the same in any units.

**Scene 8 · Don't leak**

*The scaler's mean and standard deviation are computed from the training pile only, then applied to the test pile.*

15. And fit the scaler on training data only, or the test set leaks in.

**Scene 9 · Recap**

*Summary card.*

16. Recap: standardise distance and gradient models, watch for extreme values, and fit on training data only.
17. Follow for more machine learning, visualised.

---

## 3. Overfitting and the bias–variance trade-off

**Category:** Model evaluation · **Thumbnail title:** "Too simple, too clever, just right" · **~290 words**

**Scene 1 · The question**

*A café's daily ice-cream sales against the day's temperature: sales rise slowly, then sharply on hot days.*

1. A café records its ice-cream sales and the temperature each day.
2. How complex should a model of this be?

**Scene 2 · Too simple**

*A straight line misses the bend; error readouts for training and new days are both high.*

3. A straight line is too simple. It misses the bend, on the training days and on new days alike.
4. That's underfitting, also called high bias.

**Scene 3 · Too clever**

*A very wiggly curve (degree {highDegree}) threads through the training points; new days appear far from it.*

5. A very flexible curve gets close to every training point. It's chasing the noise.
6. On new days it's way off. That's overfitting, also called high variance.

**Scene 4 · Just right**

*A gentle curve (degree {bestDegree}) follows the bend; both error readouts are low.*

7. In between, a model captures the pattern and ignores the noise.

**Scene 5 · The U-curve**

*Training error and validation error plotted against model complexity: training falls steadily; validation falls, then rises. The lowest point is marked.*

8. As a model gets more complex, its training error keeps falling.
9. But validation error falls, then rises again. The best model sits at the bottom of the U.

**Scene 6 · What bias and variance mean**

*The same two models refitted on five different samples of days: the straight lines barely move but all miss the bend; the wiggly curves swing wildly.*

10. Variance means the model changes a lot with the sample. Refit the flexible curve on new days, and it swings wildly.
11. The straight line barely moves, but it's wrong in the same way every time. That's bias.

**Scene 7 · Fixes**

*Two columns: overfitting fixes; underfitting fixes.*

12. To fix overfitting: get more data, use a simpler model, or add regularisation, which penalises extreme curves.
13. To fix underfitting: use a more flexible model, or give it better features.

**Scene 8 · More data**

*The flexible curve refitted on {nBig} days instead of {nSmall}: it settles down near the true pattern.*

14. With more data, even the flexible curve calms down.

**Scene 9 · Recap**

*Summary card.*

15. Recap: too simple means bias, too flexible means variance, and the validation set shows you where the balance lies.
16. Follow for more machine learning, visualised.

---

## Questions for you

1. **Examples:** football shots (logistic regression), used cars (feature scaling) and café ice-cream sales (overfitting). Happy with these sectors?
2. **Logistic regression, line 10:** "multiplies the odds by …" introduces odds. Keep it, or is it a step too far for a short video?
3. **Feature scaling, scene 6:** I'd show min-max scaling being wrecked by one extreme car. Worth including, or keep the video to standardisation only?
4. **Overfitting, scene 7:** regularisation gets one line here. Should it get its own video later in the curriculum?
5. **Batch 5 proposal:** k-nearest neighbours, random forests, cross-validation. OK?

## Decisions (review)

1. Examples approved: football shots, used cars, café ice-cream sales.
2. Odds line kept.
3. Min-max scene with the extreme (taxi) car kept.
4. Regularisation: no separate video for now; decide from viewer response.
5. Batch 5 approved: k-nearest neighbours, random forests, cross-validation.
