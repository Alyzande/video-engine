# Batch 15: draft scripts for review

Three more explainers in English, in the same format as before: about 1½–2 minutes each, read by the Google voice. *Italics* describe what's on screen; {curly brackets} are numbers the maths fills in. All data is made up for teaching unless marked.

Each script stands alone: no references to other videos in the series.

This batch mixes a data-preparation topic, a statistics foundation and a responsible-AI topic. All three are new: none is on the curriculum's list as started. One is a priority (★) topic.

New sectors this batch, to keep the range wide: an online second-hand marketplace (bike listings), a theatre (audience spending), and a vet practice (missed appointments).

---

## 1. Outliers ★

**Category:** Preparing data · **Thumbnail title:** "One typo, a whole new average" · **~300 words**

**Scene 1 · The question**

*A second-hand marketplace's bike listings: £180, £95, £240… then £15,000. The average price jumps.*

1. A second-hand marketplace shows the typical price of used bikes. Then one seller types fifteen thousand pounds instead of a hundred and fifty. The average jumps from {meanBefore} to {meanAfter}.

**Scene 2 · What an outlier is**

*A strip of prices. Most sit together; a few sit far away, each with a label: a typo, a carbon racing bike, a listing in pence.*

2. An outlier is a value far from the rest. Some are mistakes: a typo, or a price entered in pence. Some are real but rare, like a four-thousand-pound racing bike. The maths can't tell which is which. You need to look.

**Scene 3 · Mean and median**

*The mean slides towards the outlier; the median barely moves.*

3. Outliers drag the mean, but not the median. Here, one typo moves the mean by {meanShift}, and the median by {medianShift}. When you report a typical value, the median is often the safer choice.

**Scene 4 · Finding them**

*A box plot. The box holds the middle half of prices; whiskers reach 1.5 box-lengths; points beyond are flagged.*

4. A common rule uses the middle half of the data. Take the box from the lower to the upper quartile, and flag anything more than one and a half box-lengths beyond it. Here, that flags {nFlagged} of {nListings} listings.

**Scene 5 · Why "3 standard deviations" can fail**

*The same data with a z-score rule. The huge typo inflates the standard deviation so much that smaller errors hide inside the cut-off.*

5. Another rule flags anything more than three standard deviations from the mean. But big outliers inflate the standard deviation, so smaller ones slip under the line. Here, it flags only {nZ}.

**Scene 6 · What to do**

*Each flagged listing gets a decision: fix (the pence one becomes £120), remove (the typo), keep (the racing bike).*

6. For each one, decide: fix it if you can tell what was meant, remove it if it's an error you can't fix, and keep it if it's real. Then a price model fitted on bike age gives {slopeClean} per year, instead of {slopeRaw}.

**Scene 7 · Watch out**

*A fraud transaction, flagged as an outlier and highlighted: "sometimes the outlier is the point".*

7. Watch out: don't delete outliers just to tidy a chart. Sometimes they're the most important rows, like a fraudulent payment or a failing machine. Write down what you removed and why.

**Scene 8 · Recap**

8. Recap: outliers are values far from the rest. They drag the mean, not the median. Find them with a rule based on quartiles, look at each one, then fix, remove or keep, and record what you did.
9. Follow for more machine learning, visualised.

---

## 2. Confidence intervals

**Category:** Maths and statistics · **Thumbnail title:** "How sure is your average?" · **~300 words**

**Scene 1 · The question**

*A theatre foyer. Forty audience members asked what they spent tonight: tickets aside, drinks, programmes, ice creams. The average: £{sampleMean}.*

1. A theatre asks forty audience members how much they spent on the night, beyond their ticket. The average is {sampleMean} pounds. But that's forty people out of thousands. How close is it to the true average?

**Scene 2 · Another sample, another answer**

*Three more samples of forty: £{m2}, £{m3}, £{m4}. Each a little different.*

2. Ask forty different people, and you'd get a different average: {m2}, {m3}, {m4}. A confidence interval puts a range around your one estimate, to show how much it could move.

**Scene 3 · Building the interval**

*The sample's spread, divided by the square root of the sample size, gives the standard error. Two standard errors either side.*

3. Start with how spread out the answers are, and divide by the square root of the sample size. That's the standard error. Go about two standard errors either side of the average, and you have a 95% confidence interval: here, {lo} to {hi} pounds.

**Scene 4 · What 95% means**

*A hundred simulated samples, each with its interval, stacked. A vertical line marks the true average. {nCover} of the hundred intervals cross it.*

4. What does 95% mean? If you repeated the survey many times, about 95 of every hundred intervals would contain the true average. In this simulation, {nCover} of a hundred did. It's about the method, not a 95% chance for any one interval.

**Scene 5 · Sample size**

*Intervals for 10, 40, 160 and 640 people. Each four-times-bigger sample halves the width.*

5. More people means a narrower interval, but slowly: the width shrinks with the square root of the sample size. Four times as many people only halves it. Here, from {wide} pounds wide with ten people, to {narrow} with six hundred and forty.

**Scene 6 · Interval vs individuals**

*The interval for the average, and the much wider spread of what individuals spent.*

6. Don't confuse it with the range of individual spending. The interval is about the average. Individual audience members spent anything from nothing to {maxSpend} pounds.

**Scene 7 · Watch out**

*Only matinee audiences surveyed: a narrow interval, in the wrong place.*

7. Watch out: an interval only covers random sampling error. If you only asked matinee audiences, the interval could be narrow and still in the wrong place. A bigger biased sample is just more confidently wrong.

**Scene 8 · Recap**

8. Recap: an estimate from a sample comes with uncertainty. The standard error measures it, and about two either side gives a 95% interval. Bigger samples narrow it slowly, and no interval fixes a biased sample.
9. Follow for more machine learning, visualised.

---

## 3. Explainability: feature importance

**Category:** Responsible AI · **Thumbnail title:** "What is the model looking at?" · **~310 words**

**Scene 1 · The question**

*A vet practice's appointment book. Some slots marked "did not attend". A model predicts which bookings are likely no-shows, so staff can send an extra reminder.*

1. A vet practice uses a model to predict which appointments will be missed, so staff can call ahead. It works well. But the practice manager asks: what is it actually basing that on?

**Scene 2 · Feature importance**

*Bars for each column: days booked ahead, past missed appointments, reminder sent, appointment type, day of week, distance.*

2. Feature importance gives each column a score for how much the model relies on it. Here, the top three are {f1}, {f2} and {f3}.

**Scene 3 · Permutation importance**

*One column's values shuffled; accuracy drops from {base} to {shuffled}.*

3. One reliable way to measure it: shuffle one column, so it no longer lines up with the outcome, and see how much worse the model gets. Shuffling {f1} drops the model's score from {base} to {shuffled}. Shuffling a column it ignores changes almost nothing.

**Scene 4 · A trap in the built-in scores**

*A random pet ID number, added as a column. The tree model's built-in importance ranks it {idRank}; permutation importance puts it at zero.*

4. Many tree models also give a built-in importance score. But it can favour columns with lots of distinct values. Add a meaningless pet ID number, and the built-in score ranks it {idRank} of {nFeatures}. Permutation importance correctly gives it nothing.

**Scene 5 · Shared credit**

*Two columns that move together, distance and travel time; their importance splits between them.*

5. When two columns carry the same information, like distance and travel time, they share the credit. Each can look unimportant on its own, even though together they matter.

**Scene 6 · One prediction**

*A single booking: a contribution chart shows what pushed this prediction up and down.*

6. Importance describes the whole model. To explain one prediction, local methods show what pushed it up or down. For this booking: booked {days} days ahead, and two missed visits before.

**Scene 7 · Watch out**

*"Important to the model" vs "causes no-shows": an arrow crossed out.*

7. Watch out: importance tells you what the model uses, not what causes no-shows. Sending reminders may matter because of who gets them. Use it to check the model makes sense, spot leaks and explain decisions, not as proof of cause.

**Scene 8 · Recap**

8. Recap: feature importance shows what a model relies on. Shuffle a column to measure it, beware built-in scores and shared credit, explain single predictions locally, and don't read importance as cause.
9. Follow for more machine learning, visualised.

---

## Decisions (review)

1. Topics approved: outliers, confidence intervals, explainability (feature importance).
2. Sectors approved: second-hand bike marketplace, theatre audience spending, vet practice missed appointments.
3. Data: simulated, with real calculations.
4. Explainability: keep local methods general (SHAP not named).

## Original questions

1. **Topics:** outliers, confidence intervals, and explainability (feature importance). Happy with these three, or swap one (for example hierarchical clustering, loss functions or fine-tuning vs prompting)?
2. **Sectors:** a second-hand bike marketplace, a theatre's audience spending, and a vet practice's missed appointments. OK?
3. **Data:** all three would be simulated, with real scikit-learn calculations (a quartile rule and z-scores; repeated sampling; a random forest with permutation importance). OK?
4. **Explainability:** should I name SHAP in scene 6 ("local methods such as SHAP"), or keep it general?
