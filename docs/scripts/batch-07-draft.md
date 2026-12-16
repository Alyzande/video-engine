# Batch 7: draft scripts for review

Three more explainers in English, in the same format as before: about 1½–2 minutes each, read by the Google voice. *Italics* describe what's on screen; {curly brackets} are numbers the maths fills in. All data is made up for teaching unless marked.

Each script stands alone: no references to other videos in the series.

New sectors this batch, to keep the range wide: manufacturing (machine maintenance), insurance (application forms) and the civil service (online applications to a government service).

---

## 1. Support vector machines

**Category:** Supervised learning · **Thumbnail title:** "Find the widest gap between the classes" · **~290 words**

**Scene 1 · The question**

*A factory's motor bearings: vibration against temperature, each reading marked "healthy" or "failing" by the maintenance team. Several different straight lines flicker in, each separating the two groups.*

1. A factory monitors its motors. Here are {n} readings of vibration and temperature, marked healthy or failing.
2. Lots of straight lines separate the two groups. Which one is best?

**Scene 2 · The widest street**

*One line with two parallel dashed lines either side: a "street" with no points inside. It widens until it touches points on both sides.*

3. A support vector machine picks the line with the widest gap on either side. This gap is called the margin.
4. Think of it as the widest street you can draw between the two groups. A wide street leaves room for new readings that land a little off.

**Scene 3 · Support vectors**

*The {nSV} points touching the edges of the street are circled. Other points slide around; the line doesn't move. Then one circled point moves, and the street shifts.*

5. Only the points on the edge of the street decide where it goes. These are the support vectors, {nSV} of the {n} readings.
6. Move any other point, and nothing changes.

**Scene 4 · Soft margins**

*New readings where the groups overlap slightly. A slider labelled C: high C gives a narrow street with no training mistakes; low C gives a wider street that lets a few points sit inside it or on the wrong side.*

7. Real data overlaps, so the street is allowed to have a few points inside it. A setting called C decides how strict to be.
8. A high C gives a narrow street with few training mistakes, and can overfit. A low C gives a wider, more forgiving street. Choose C with cross-validation.

**Scene 5 · The kernel trick**

*New pattern: failing bearings form a ring around the healthy ones (too cold or too hot, too little or too much vibration). No straight line works. The points lift into 3D by their distance from the centre; a flat plane now separates them; back on the flat chart, the boundary is a circle.*

9. Sometimes no straight line works: here the failing readings surround the healthy ones.
10. The kernel trick lets the model work as if the data had an extra dimension. A flat cut up there becomes a curve down here. The most common choice is the RBF kernel.

**Scene 6 · In practice**

*Cards: "Scale your features first" (it measures distances); "Small to medium data, many columns"; "Slow on millions of rows".*

11. Scale your features first, because the margin is measured in distances.
12. Support vector machines shine on small and medium data sets, but get slow on millions of rows.

**Scene 7 · Recap**

*Summary card.*

13. Recap: find the widest street between the classes, let the support vectors set it, tune C for how strict to be, and use a kernel for curved boundaries.
14. Follow for more machine learning, visualised.

---

## 2. Missing data

**Category:** Preparing data · **Thumbnail title:** "Blank cells can quietly bias your model" · **~300 words**

**Scene 1 · The question**

*A table of car insurance applications: age, car value, postcode area, annual income. Some income cells are blank and glow.*

1. A car insurer has {n} applications. {missingShare} of them left the income box blank.
2. What should we do with the blanks?

**Scene 2 · Drop the rows?**

*Rows with a blank fade out. A counter: {nKept} of {n} left.*

3. The quickest fix is to drop every row with a blank. We'd lose {missingShare} of our data.
4. Worse, the rows that are left might not represent everyone.

**Scene 3 · Why it's blank matters**

*Two histograms of income: everyone (we know the truth because the data is simulated) and only those who answered. The answered group sits lower. Higher earners are more likely to skip the question.*

5. Here, higher earners skip the question more often. So the average income of people who answered is {meanAnswered}, but the true average is {meanTrue}.
6. When the reason for a blank is linked to the missing value itself, dropping rows gives a biased picture.

**Scene 4 · Fill with the average?**

*Every blank is filled with the same value; a spike appears in the histogram. The spread shrinks from {sdTrue} to {sdFilled}.*

7. Another quick fix is to fill each blank with the average or the median. We keep every row.
8. But every blank gets the same number. The spread shrinks, and links to other columns get weaker.

**Scene 5 · Predict the blanks**

*Filled values now come from similar applicants (age, car value, area). The histogram's shape returns, closer to the truth.*

9. Better: predict each blank from the other columns, for example from similar applicants. This is called imputation.

**Scene 6 · Keep a flag**

*A new column "income missing" with 1s and 0s. A small bar: claim rate for applicants with and without a blank.*

10. Also add a column that records which values were blank. The fact that someone skipped a question can itself be useful to the model.

**Scene 7 · Avoid leakage**

*Training and test rows. The imputer learns from the training rows only, then fills the test rows; an arrow from test to the imputer is crossed out.*

11. Learn the fill-in values from the training data only, then apply them to the test data. Otherwise information leaks from the test set.

**Scene 8 · In practice**

*Cards: "Ask why it's blank"; "Some models handle blanks directly: LightGBM, XGBoost, scikit-learn's HistGradientBoosting".*

12. Always ask why data is missing. And some tree-based models can handle blanks directly.

**Scene 9 · Recap**

*Summary card.*

13. Recap: blanks are rarely random. Dropping rows or filling in the average can bias your model. Predict the blanks, keep a flag, and learn from training data only.
14. Follow for more machine learning, visualised.

---

## 3. Backpropagation

**Category:** Deep learning · **Thumbnail title:** "How a neural network learns from its mistakes" · **~290 words**

**Scene 1 · The question**

*A small network: two inputs (minutes spent on an online application form for a government service, and how many answers were changed), a hidden layer of {nHidden} neurons, and one output: the chance the application will need a follow-up because something is missing or unclear. Each connection is a line labelled with its weight.*

1. A government service wants to spot online applications that will need a follow-up, so staff can help sooner. This small neural network has {nWeights} weights, all set at random.
2. How does it learn which weights to change?

**Scene 2 · The forward pass**

*One application's numbers flow left to right; each neuron lights up with its value. The output reads {p0}. This application did need a follow-up, so the right answer is 1.*

3. First, one application's data flows forward through the network. It predicts {p0}. This application did need a follow-up.
4. The loss measures how wrong that is: here, {loss0}.

**Scene 3 · Who's to blame?**

*Every weight pulses: which ones caused the error, and by how much?*

5. To improve, we need to know how much each weight is to blame. That's the gradient: how much the loss changes if we nudge that weight.

**Scene 4 · The backward pass**

*The error flows right to left, layer by layer. At each connection, the local slope is shown and multiplied into the blame passed back.*

6. Backpropagation starts at the output and works backwards, layer by layer.
7. Each layer passes the blame back to the layer before, multiplied by its own local slope. This is the chain rule from calculus.

**Scene 5 · The update**

*Each weight moves a small step against its gradient: thicker or thinner lines, labels changing. The prediction for the same application rises from {p0} to {p1}.*

8. Then every weight takes a small step in the direction that lowers the loss. The step size is the learning rate.
9. Run the same application through again, and the prediction rises from {p0} to {p1}.

**Scene 6 · Repeat**

*Forward, backward, update, over all {nApplications} applications, many times. A loss curve falls from {lossStart} to {lossEnd}; accuracy rises to {accuracy}.*

10. Repeat for every application, many times over. The loss falls from {lossStart} to {lossEnd}.

**Scene 7 · Why it matters**

*A huge network diagram, then the PyTorch and TensorFlow names.*

11. One backward pass gives the gradient for every weight, for about the cost of a forward pass. That's what makes networks with billions of weights trainable.
12. Libraries like PyTorch and TensorFlow do it automatically.

**Scene 8 · Recap**

*Summary card.*

13. Recap: run forward to make a prediction, measure the loss, pass the blame backwards with the chain rule, and nudge every weight. Repeat.
14. Follow for more machine learning, visualised.

---

## Decisions (review)

1. Backpropagation: not a mobile game. Now online applications to a government service (civil service).
2. Support vector machines: show the clearest visual, the points lifting into 3D for the kernel trick.

3. Sectors approved: manufacturing (support vector machines), insurance (missing data), civil service (backpropagation).
4. Missing data: plain words; no textbook terms for the kinds of missingness.
5. Backpropagation: no on-screen formula; the chain rule in words and arrows.
6. Batch 8 approved: naive Bayes, encoding categories, optimisers (SGD, momentum, Adam).
7. Built: two lines re-worded for pace (same meaning): support vector machines line 4 ("A wide street leaves room. New readings can land a little off and still fall on the right side.") and line 10 ("Up there, a flat cut separates the groups. Down here, it becomes a curve.").

## Original questions

1. **Sectors:** factory machine maintenance (support vector machines), car insurance applications (missing data) and a mobile game (backpropagation). Happy with these?
2. **Support vector machines, scene 5:** the kernel trick shown as points lifting into 3D. It's the clearest picture, but a 3D view is harder to read on a phone. Keep it, or show only the curved boundary on the flat chart?
3. **Missing data, scene 3:** it says "higher earners skip the question more often". This is the "missing not at random" case. Should I name the textbook terms (missing completely at random, at random, not at random), or keep it in plain words as drafted?
4. **Backpropagation:** it shows the chain rule in words and arrows, without formulas. Do you want one on-screen equation (for example ∂loss/∂w = ∂loss/∂output × ∂output/∂w), or keep it formula-free for the short format?
5. **Batch 8 proposal:** naive Bayes, encoding categories, and optimisers (SGD, momentum, Adam). OK?
