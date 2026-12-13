# Batch 2: draft scripts for review

> **Review 1 (13/12):** examples approved; cancer screening replaced with a lighter diagnosis example; line 10 of linear regression no longer reads out the large number (it stays on screen).

Three explainer videos in English, in the K-means style: portrait, about 2–2½ minutes each, read by the Google voice (Tutor 13).

**How to read this:** each scene has a short note in *italics* on what's on screen, then the lines she says. Anything in {curly brackets} is a number the maths will work out, so the narration always matches the chart. All data is made up for teaching, like the K-means examples.

**What to look for:** anything unclear for an apprentice, anything that sounds wrong said aloud, the wrong level (too basic or too advanced), and the examples. Do they feel right for UK learners?

---

## 1. Linear regression

**Category:** Supervised learning · **Thumbnail title:** "How a line learns from data" · **~300 words**

**Scene 1 · The question**

*Dots appear: flats, floor area across, monthly rent up. No line yet.*

1. Here are {n} flats. Bigger flats cost more to rent.
2. But how much more, for every extra square metre?

**Scene 2 · The idea**

*A straight line fades in through the cloud; the equation appears.*

3. Linear regression draws the straight line that best follows the data.
4. The line has two numbers: where it starts, the intercept, and how steeply it climbs, the slope.

**Scene 3 · Errors**

*Vertical gaps light up between each dot and the line.*

5. No line passes through every point.
6. The gap between a point and the line is its error, called a residual.

**Scene 4 · Least squares**

*Each residual becomes a small square; a total readout counts them up.*

7. Square each error, so big misses count much more than small ones, and add them up.
8. The best line is the one with the smallest total. That's least squares.

**Scene 5 · Searching**

*The line tilts back and forth; the total rises and falls, and settles at its lowest.*

9. Tilt the line too far either way, and the total grows.
10. At the best line, the total is as small as it can be.

**Scene 6 · The answer**

*The final line stays; the slope and intercept are labelled on it.*

11. Here, the slope is {slope} pounds per square metre.
12. So each extra square metre adds about {slope} pounds a month.

**Scene 7 · Predicting**

*A new flat appears on the axis at {x_new} square metres; a dashed line goes up to the fitted line and across.*

13. To predict, read the line: a {x_new} square metre flat should rent for about {y_new} pounds.

**Scene 8 · How good is the fit?**

*Two bars: total variation in rent versus what the line explains. R² readout.*

14. R squared tells you how much of the variation the line explains.
15. Here it's {r2_percent}: size explains most of the difference in rent, but not all of it.

**Scene 9 · Limitations**

*Three small panels: an outlier dragging the line; a curved pattern with a straight line missing it; a prediction far beyond the data.*

16. Watch out: one extreme point can drag the line.
17. A straight line can't follow a curve.
18. And predictions far outside your data are guesses.

**Scene 10 · Recap**

*Summary card.*

19. Recap: fit the line that minimises the squared errors, read the slope, check R squared.
20. Follow for more machine learning, visualised.

---

## 2. Gradient descent

**Category:** Optimisation · **Thumbnail title:** "How models learn: walking downhill" · **~310 words**

**Scene 1 · The question**

*The flats from the linear regression video; a line spins, looking for a fit.*

1. Linear regression has a formula for the best line.
2. Most models don't. So how do they learn?

**Scene 2 · The loss curve**

*Above: the data and a line. Below: a U-shaped curve, error against slope, with a dot showing the current line's error.*

3. Plot the error for every possible slope, and you get a valley.
4. The best slope is at the bottom.

**Scene 3 · Feel the slope**

*The dot sits high on one side; a short tangent arrow shows the steepness.*

5. Start anywhere. You can't see the whole valley, but you can feel which way is downhill.
6. That steepness is the gradient.

**Scene 4 · Take a step**

*The dot steps downhill; the line above tilts to match. Step counter.*

7. Take a step downhill, in proportion to the gradient. Then measure again.
8. Near the bottom the ground flattens, so the steps get smaller on their own.

**Scene 5 · Learning rate**

*Three runs side by side: tiny steps creeping; good steps; huge steps bouncing out of the valley.*

9. The step size is set by the learning rate.
10. Too small, and it takes forever. Too large, and it overshoots and can fly off.

**Scene 6 · Two settings at once**

*Contour map: slope across, intercept up. A path zigzags to the centre.*

11. With two settings, the valley becomes a bowl, and the path heads for the lowest point.
12. After {steps} steps, it lands within {gap} of the exact answer from the formula.

**Scene 7 · Scaling**

*Stretched, narrow contours with a zigzag path, beside round contours with a direct path.*

13. If one feature is measured in much bigger units than the other, the bowl gets stretched and the path zigzags.
14. Scale your features, and it heads straight down.

**Scene 8 · Mini-batches**

*A wobbly path made from small random samples of the data.*

15. With millions of rows, models estimate the gradient from a small random batch.
16. Each step is a bit noisy, but much cheaper.

**Scene 9 · Recap**

*Summary card.*

17. Recap: measure the gradient, step downhill, repeat.
18. Choose the learning rate with care, and scale your features.
19. Follow for more machine learning, visualised.

---

## 3. Precision and recall

**Category:** Model evaluation · **Thumbnail title:** "Why 99% accuracy can be useless" · **~320 words**

**Scene 1 · The question**

*A grid of 1,000 transaction icons; 10 are highlighted as fraud.*

1. Imagine 1,000 card payments. Ten are fraud.
2. A model that says "never fraud" is 99 percent accurate, and completely useless.

**Scene 2 · Four outcomes**

*The grid sorts into four groups, labelled.*

3. So split the predictions four ways.
4. Fraud caught: true positives. Good payments flagged: false positives.
5. Fraud missed: false negatives. And good payments left alone: true negatives.

**Scene 3 · Precision**

*The flagged group is highlighted; a fraction builds up.*

6. Precision asks: of the payments we flagged, how many really were fraud?
7. Here, {tp} of {flagged}: {precision}.

**Scene 4 · Recall**

*The actual-fraud group is highlighted; a fraction builds up.*

8. Recall asks: of all the fraud, how much did we catch?
9. Here, {tp} of {positives}: {recall}.

**Scene 5 · The threshold**

*Two overlapping score curves, good and fraud; a slider moves; precision and recall readouts change.*

10. The model gives each payment a risk score, and we choose the cut-off.
11. Lower it, and we catch more fraud, but flag more good customers.
12. Raise it, and we flag fewer good customers, but miss more fraud.

**Scene 6 · The trade-off curve**

*Precision plotted against recall, traced as the slider moves.*

13. You can't usually max out both. This curve shows the trade-off.

**Scene 7 · Which matters?**

*Two cards: spam filter (precision), screening for a common condition (recall).*

14. A spam filter needs high precision, so real emails aren't binned.
15. Screening for a common condition, like diabetes, needs high recall: a false alarm means a second test, but a missed case goes untreated.

**Scene 8 · One number**

*The F1 formula appears.*

16. To sum up both in one number, use the F1 score, a balance of the two.
17. Here, F1 is {f1}.

**Scene 9 · Recap**

*Summary card.*

18. Recap: accuracy can mislead when one class is rare.
19. Check precision and recall, and choose the cut-off for the cost of each mistake.
20. Follow for more machine learning, visualised.

---

## Questions for you

1. **Examples:** flat rents (regression), card fraud (precision/recall). Do these suit your apprentices, or would you prefer other examples?
2. **Category names:** "Supervised learning", "Optimisation", "Model evaluation". Do those match how the apprenticeship standard groups these topics?
3. **Gradient descent:** too much? The mini-batch and scaling scenes could be cut to keep it shorter.
4. ~~The cancer screening example~~: replaced (too heavy).
