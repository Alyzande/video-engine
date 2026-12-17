# Batch 9: draft scripts for review

Three more explainers in English, in the same format as before: about 1½–2 minutes each, read by the Google voice. *Italics* describe what's on screen; {curly brackets} are numbers the maths fills in. All data is made up for teaching unless marked.

Each script stands alone: no references to other videos in the series.

New sectors this batch, to keep the range wide: food production (a bakery), charity fundraising (donor appeals) and archives (digitising handwritten records).

---

## 1. The normal distribution

**Category:** Maths and statistics · **Thumbnail title:** "Why so much data makes a bell" · **~280 words**

**Scene 1 · The question**

*A bakery line: loaves drop onto a scale one by one, each weight appearing in a growing histogram.*

1. A bakery weighs every loaf. The target is {target} grams, but no two loaves come out the same.
2. Plot {n} loaf weights and a shape appears: a bell.

**Scene 2 · Why a bell?**

*Small nudges (a bit more dough, a slightly longer bake, a drier day) add up. Most cancel out; a few pile up in one direction.*

3. Each loaf's weight is the result of many small nudges: a little more dough, a slightly longer bake. Most nudges cancel out, so most loaves land near the middle.
4. Only rarely do they all push the same way. Add up many small, independent effects and you get this shape: the normal distribution.

**Scene 3 · Two numbers**

*The curve with its mean marked; the curve widens and narrows as the standard deviation changes.*

5. Two numbers describe it completely: the mean, where the peak sits, and the standard deviation, how wide it spreads.
6. Here the mean is {mean} grams and the standard deviation is {sd} grams.

**Scene 4 · The 68–95–99.7 rule**

*Shaded bands at ±1, ±2 and ±3 standard deviations, with the share of loaves in each.*

7. About 68% of loaves fall within one standard deviation of the mean, 95% within two, and 99.7% within three.
8. In this bakery's data: {within1}, {within2} and {within3}.

**Scene 5 · Using it**

*A line at {limit} grams. The tail below it is shaded: {shareUnder}. The mean slides up to {newMean} and the tail shrinks to {newShareUnder}.*

9. The bakery wants almost no loaf under {limit} grams. Today, {shareUnder} are. Raising the target to {newMean} grams brings that down to {newShareUnder}.
10. That's how the curve turns a goal into a setting.

**Scene 6 · Where it breaks**

*A skewed histogram (delivery times with a long right tail) with a normal curve that fits badly.*

11. Not everything is normal. Waiting times, incomes and house prices have long tails, and a bell curve would badly underestimate the extremes. Always plot the data first.

**Scene 7 · Recap**

*Summary card.*

12. Recap: many small effects add up to a bell, the mean and standard deviation describe it, and 68–95–99.7 tells you how much falls where. Check the shape before you trust it.
13. Follow for more machine learning, visualised.

---

## 2. ROC curves and AUC

**Category:** Evaluating models · **Thumbnail title:** "One model, every threshold" · **~300 words**

**Scene 1 · The question**

*A charity's donor list. A model gives each supporter a score: how likely they are to give to the winter appeal.*

1. A charity can afford to post its winter appeal to only some of its {n} supporters. A model scores each one: how likely are they to give?
2. But where should it draw the line?

**Scene 2 · One threshold**

*Supporters sorted by score; a threshold line. Above it: letters sent. Counts of donors reached and letters wasted.*

3. Pick a threshold, and you get one trade-off. At {t1}, the charity reaches {tpr1} of the people who would give, but {fpr1} of the people who won't also get a letter.

**Scene 3 · Every threshold**

*The threshold slides; a point traces a curve: share of givers reached (up) against share of non-givers written to (across).*

4. Slide the threshold down and both go up: more givers reached, but more letters wasted.
5. Plot every threshold at once and you get the ROC curve.

**Scene 4 · Reading the curve**

*Three curves: the diagonal (random guessing), this model's curve, and a perfect corner.*

6. A model that guesses at random follows the diagonal. A perfect model goes straight up to the top-left corner. The closer to that corner, the better.

**Scene 5 · AUC**

*The area under the curve is shaded: {auc}. Then two supporters are picked, one giver and one non-giver; the model ranks the giver higher {auc} of the time.*

7. The area under the curve, or AUC, sums it up in one number. Here it's {auc}.
8. It has a neat meaning: pick one giver and one non-giver at random, and the model scores the giver higher {auc} of the time. Random guessing scores 0.5.

**Scene 6 · Choosing the point**

*Cost of a letter and average gift; the best threshold marked on the curve.*

9. The curve doesn't choose the threshold for you. If a letter costs {cost} and the average gift is {gift}, the best point is the one that raises the most money: here, writing to the top {shareSent} of supporters.

**Scene 7 · Limitations**

*Two models with the same AUC whose curves cross.*

10. Watch out: AUC looks at every threshold, but you'll only use one. Two models can share an AUC and still differ where it matters. And when givers are rare, check precision too.

**Scene 8 · Recap**

*Summary card.*

11. Recap: each threshold is a trade-off, the ROC curve shows them all, AUC is the chance a giver outranks a non-giver, and the costs pick the point.
12. Follow for more machine learning, visualised.

---

## 3. Convolutional networks (CNNs)

**Category:** Deep learning · **Thumbnail title:** "How a network learns to see" · **~300 words**

*Uses a real dataset: scikit-learn's handwritten digits (8×8 pixel scans, 1,797 images). The network is small and trained in this project, so it runs in seconds.*

**Scene 1 · The question**

*Scanned handwritten digits from old record cards: dates and reference numbers, each digit an 8×8 grid of pixels.*

1. An archive is digitising handwritten record cards. Each digit is a small grid of {pixels} pixels. Can a network read them?

**Scene 2 · Why not a plain network?**

*The grid flattened into one long row of numbers. Shift the digit one pixel right and every input changes.*

2. A plain network flattens the image into one long row of numbers. It loses which pixels are neighbours.
3. And move the digit one pixel to the right, and the network sees a completely different input.

**Scene 3 · A filter**

*A 3×3 grid of weights slides across the image; at each position it multiplies and adds, building a new image: the feature map.*

4. A convolutional network looks at small patches instead. A filter, a tiny 3×3 grid of weights, slides across the image.
5. At each position, it multiplies and adds. Where the patch matches the filter's pattern, say a vertical edge, the output lights up.

**Scene 4 · Learned filters**

*Several filters and their feature maps for one digit: edges in different directions, curves, corners.*

6. The network doesn't use hand-made filters. It learns {nFilters} of them during training, each picking out a different pattern.
7. And the same filter is used everywhere in the image, so a pattern is found wherever it appears.

**Scene 5 · Pooling and stacking**

*Each feature map shrinks by keeping the strongest value in each 2×2 block. A second layer combines edges into bigger shapes.*

8. Pooling shrinks each map by keeping the strongest response in each small block. Later layers combine edges into loops, strokes and whole digits.

**Scene 6 · The result**

*Accuracy on held-back digits: the CNN {accCnn}, a plain network with more weights {accDense}. Then both are tested on digits shifted by one pixel.*

9. On digits it hasn't seen, the convolutional network gets {accCnn} right, with {paramsCnn} weights. A plain network with {paramsDense} weights gets {accDense}.
10. Shift every test digit by one pixel, and the plain network drops to {accDenseShift}, while the convolutional network holds at {accCnnShift}.

**Scene 7 · In practice**

*Cards: "Images, video, audio, sensor grids"; "Start from a pretrained network".*

11. Convolutional networks work on images, video frames, audio and other grids. In practice, teams usually start from a network pretrained on millions of images and fine-tune it.

**Scene 8 · Recap**

*Summary card.*

12. Recap: filters slide across the image, the same weights find a pattern anywhere, pooling shrinks the maps, and layers build edges into shapes.
13. Follow for more machine learning, visualised.

---

## Decisions (review)

1. Sectors approved: a bakery (normal distribution), a charity's appeal letters (ROC and AUC), an archive digitising record cards (CNNs).
2. Normal distribution: the minimum weight stays a plain quality target; no mention of weight law.
3. ROC: keep the money step (letter cost and average gift).
4. CNNs: use the real scikit-learn digits; train the small network here.
5. Batch 10 approved: imbalanced classes, attention and transformers (with embeddings), correlation vs causation.

## Original questions

1. **Sectors:** a bakery's loaf weights (normal distribution), a charity's appeal letters (ROC and AUC) and an archive digitising handwritten record cards (CNNs). Happy with these?
2. **Normal distribution, scene 5:** the line at {limit} grams is a made-up quality target. Bakeries in the UK also follow legal weight rules; I'd keep this as a plain quality target and not mention the law. OK?
3. **ROC, scene 6:** turning the curve into money (letter cost, average gift) makes the threshold choice concrete but adds a step. Keep it, or end at AUC and the limitations?
4. **CNNs:** uses scikit-learn's real handwritten digits (small, 8×8). The network is trained here in NumPy, so the numbers are real, but tiny compared with real image models. Scene 7 says so. OK, or would you prefer a made-up image task?
5. **Batch 10 proposal:** imbalanced classes, attention and transformers (with embeddings), and correlation vs causation. OK?
