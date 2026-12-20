# Batch 16: draft scripts for review

Three more explainers in English, in the same format as before: about 1½–2 minutes each, read by the Google voice. *Italics* describe what's on screen; {curly brackets} are numbers the maths fills in. All data is made up for teaching unless marked.

Each script stands alone: no references to other videos in the series.

This batch covers two priority (★) topics and one statistics foundation. None of the three has been started yet.

New sectors this batch, to keep the range wide: a florist (Valentine's Day bouquets), an independent bookshop (recommendations), and a chocolate maker (a quality camera on the production line).

---

## 1. Loss functions ★

**Category:** How models learn · **Thumbnail title:** "What does a mistake cost?" · **~300 words**

**Scene 1 · The question**

*A florist's workbench before Valentine's Day. How many bouquets to make? Last year's daily sales sit beside the forecast.*

1. A florist uses a model to decide how many bouquets to make each day before Valentine's Day. But what counts as a good forecast? That depends on how you score its mistakes. That score is the loss function.

**Scene 2 · What a loss function is**

*Forecast vs actual for one day: the gap is the error. The loss turns each error into a penalty; training lowers the average penalty.*

2. A loss function turns each mistake into a single number, a penalty. Training means adjusting the model to make the average penalty as small as possible. Change the loss, and you change what the model learns.

**Scene 3 · Squared error**

*Errors of 2, 5 and 20 bouquets. Squared, they become 4, 25 and 400: the big miss dominates.*

3. The most common choice is squared error. Square each mistake, then average. Big mistakes count far more: missing by twenty costs a hundred times more than missing by two. Minimising it gives you the mean.

**Scene 4 · Absolute error**

*The same errors, now 2, 5 and 20. One unusual day (a wedding order) pulls the squared-error forecast up, but not the absolute-error one.*

4. Absolute error just takes the size of each mistake. It's gentler on big misses, so one unusual day, like a huge wedding order, pulls the forecast less: {sqForecast} bouquets with squared error, {absForecast} with absolute error. Minimising it gives you the median.

**Scene 5 · When mistakes aren't equal**

*A tilted penalty: an unsold bouquet costs £{wasteCost} in flowers; a missed sale loses £{lostProfit} of profit. The forecast shifts up.*

5. But for the florist, mistakes aren't equal. An unsold bouquet wastes {wasteCost} pounds of flowers; a missed sale loses {lostProfit} pounds of profit. A loss that charges more for running out pushes the forecast up, to {asymForecast} bouquets a day, and cuts the cost of mistakes by {saving}%.

**Scene 6 · Losses for categories**

*A yes/no prediction: "will this order be collected?" A confident wrong answer gets a very large penalty.*

6. For yes-or-no predictions, the usual choice is log loss. It rewards confident right answers, and punishes confident wrong ones hard: saying 99% sure and being wrong costs far more than saying 60%.

**Scene 7 · Watch out**

*The loss the model trains on vs the measure the business cares about: two dials that don't always agree.*

7. Watch out: the loss you train on is a choice, not a law. If it doesn't match what mistakes really cost, the model can score well and still make bad decisions. Pick it from the problem, not out of habit.

**Scene 8 · Recap**

8. Recap: a loss function scores mistakes, and training minimises it. Squared error punishes big misses and aims for the mean; absolute error aims for the median. When mistakes cost different amounts, choose a loss that says so.
9. Follow for more machine learning, visualised.

---

## 2. Vectors, dot products and distance ★

**Category:** Maths and statistics · **Thumbnail title:** "How close are two books?" · **~300 words**

**Scene 1 · The question**

*An independent bookshop's shelf. A customer loved one novel. Which book should the shop suggest next?*

1. An independent bookshop wants to suggest a next book to a customer who loved a slow, dark mystery. To a computer, "similar" has to be a number. That starts with turning each book into a vector.

**Scene 2 · A book as a vector**

*Each book scored on a few features (pace, darkness, humour, length), drawn as an arrow from the origin.*

2. A vector is just a list of numbers. Score each book on pace, darkness, humour and length, and every book becomes a list of four numbers: a point, or an arrow, in space.

**Scene 3 · Distance**

*Two books in 2D, joined by a straight line. Its length: the square root of the summed squared differences.*

3. One way to measure similarity is distance. Take the difference on each feature, square them, add them up, and take the square root. Small distance means similar books. Here, the closest match is {nearest}, at a distance of {nearDist}.

**Scene 4 · The dot product**

*Two arrows; multiply matching features and add. Arrows pointing the same way give a large dot product.*

4. The dot product multiplies matching numbers and adds them up. When two vectors point the same way, it's large. When they're at right angles, it's zero. When they point opposite ways, it's negative.

**Scene 5 · Cosine similarity**

*A short novella and a long saga with the same mix of features: far apart in distance, but pointing the same way.*

5. Divide the dot product by both lengths, and you get cosine similarity: it only cares about direction. A short novella and a long saga with the same feel are far apart in distance, {farDist}, but their cosine similarity is {cosine}, almost a perfect match.

**Scene 6 · Many dimensions**

*Four features become hundreds: the same maths powers search, recommendations and language models.*

6. Real systems use hundreds of numbers per item, often learned rather than hand-scored. You can't picture it, but the maths is the same: distances and dot products, just with more terms.

**Scene 7 · Watch out**

*Length measured in pages swamps the other features scored 1 to 10.*

7. Watch out: features on bigger scales dominate. If length is in pages and everything else is out of ten, distance mostly measures length. Put features on comparable scales first, and choose cosine or distance on purpose.

**Scene 8 · Recap**

8. Recap: a vector is a list of numbers describing something. Distance measures how far apart two vectors are; the dot product and cosine similarity measure whether they point the same way. Scale your features first.
9. Follow for more machine learning, visualised.

---

## 3. Probability and Bayes' theorem

**Category:** Maths and statistics · **Thumbnail title:** "The camera says faulty. Is it?" · **~300 words**

**Scene 1 · The question**

*A chocolate production line. A camera flags a bar as faulty. It catches {sensitivity}% of faulty bars. So is this bar probably faulty?*

1. A chocolate maker uses a camera to spot faulty bars on the line. It catches {sensitivity}% of the faulty ones. The camera flags a bar. How likely is it that the bar really is faulty? Most people guess about {sensitivity}%.

**Scene 2 · Probability**

*Probability as a share of outcomes: {faultRate} in every {perBars} bars is faulty.*

2. A probability is how often something happens, as a share between zero and one. On this line, faults are rare: about one bar in {perBars}.

**Scene 3 · Conditional probability**

*Two different questions: of faulty bars, how many get flagged? Of flagged bars, how many are faulty?*

3. The camera's {sensitivity}% answers one question: if a bar is faulty, how often is it flagged? We want the reverse: if a bar is flagged, how often is it faulty? Those are different, and mixing them up is a very common mistake.

**Scene 4 · Counting it out**

*Ten thousand bars as a grid. {nFaulty} faulty, of which {nCaught} flagged. Of the {nGood} good bars, {nFalse} flagged by mistake.*

4. Picture ten thousand bars. {nFaulty} are faulty, and the camera flags {nCaught} of them. But it also wrongly flags {falseRate}% of good bars: that's {nFalse} more. So of {nFlagged} flagged bars, only {nCaught} are faulty: about {posterior}%.

**Scene 5 · Bayes' theorem**

*The formula, built from the grid: prior × likelihood, divided by the chance of being flagged at all.*

5. Bayes' theorem does that counting in one line. Start with what you believed before, the prior: faults are rare. Update it with the evidence, how much likelier a flag is for a faulty bar. The result is the posterior.

**Scene 6 · Updating again**

*A second, independent check flags the same bar. The posterior jumps to {posterior2}%.*

6. Each new piece of evidence updates the belief again. If a second, independent check also flags the bar, the chance it's faulty rises to {posterior2}%. Today's posterior becomes tomorrow's prior.

**Scene 7 · Watch out**

*The base rate shrinks to 1 in 10,000: even a good test produces mostly false alarms.*

7. Watch out: when the thing you're looking for is rare, even a good test produces mostly false alarms. Always ask how common it is to begin with. Ignoring that base rate is how good tests get misread.

**Scene 8 · Recap**

8. Recap: a probability is a share of outcomes. "Faulty given flagged" is not "flagged given faulty". Bayes' theorem combines what you knew before with new evidence, and base rates matter more than they seem.
9. Follow for more machine learning, visualised.

---

## Decisions (review)

1. Topics approved: loss functions, vectors and distance, probability and Bayes' theorem.
2. Sectors approved: florist (Valentine's Day bouquets), independent bookshop (recommendations), chocolate maker (quality camera).
3. Data: simulated, with real calculations.
4. Loss functions: keep the log-loss scene.
5. Bayes: show the written formula in scene 5.

## Original questions

1. **Topics:** loss functions, vectors and distance, and Bayes' theorem. Happy with these three, or swap one (for example hierarchical clustering, feature engineering or fine-tuning vs prompting)?
2. **Sectors:** a florist (Valentine's Day bouquets), an independent bookshop (recommendations), and a chocolate maker (a quality camera). OK?
3. **Data:** all three simulated, with real calculations (fitting forecasts under each loss; distances and cosine similarity on hand-scored books; exact counts out of 10,000 bars). OK?
4. **Loss functions:** keep the short log-loss scene (scene 6) for yes/no predictions, or stay with forecasting losses only and give that time to the florist's costs?
5. **Bayes:** show the written formula in scene 5 (P(faulty | flagged) = …), or keep it in words and let the 10,000-bar grid carry the maths?
