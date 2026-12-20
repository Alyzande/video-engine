# Batch 17: draft scripts for review

Three more explainers in English, in the same format as before: about 1½–2 minutes each, read by the Google voice. *Italics* describe what's on screen; {curly brackets} are numbers the maths fills in. All data is made up for teaching unless marked.

Each script stands alone: no references to other videos in the series.

This batch covers two statistics foundations and one data-preparation topic. None of the three has been started yet.

Sectors follow the new preference for industry: real estate (house prices in a market town), the civil service (how long applications take to process), and a mortgage lender (which applications complete).

---

## 1. Mean, median and spread

**Category:** Maths and statistics · **Thumbnail title:** "What's a typical house price?" · **~290 words**

**Scene 1 · The question**

*An estate agent's window in a market town: last year's sales as cards. One country house sold for £{bigSale}.*

1. An estate agent wants to tell buyers what a typical house costs in a market town. Last year, {nSales} homes sold. Add them up and divide, and the average is £{mean}. But most buyers never saw a house at that price.

**Scene 2 · The mean**

*The prices as dots on a line; the mean as a balance point, pulled right by a few large sales.*

2. That average is the mean: the total divided by the count. It's the balance point of the data. A few very expensive sales pull it up, like the country house that sold for £{bigSale}.

**Scene 3 · The median**

*The prices lined up in order; the middle one highlighted: £{median}.*

3. The median is the middle value when you line the prices up in order. Half the homes sold for less, half for more. Here it's £{median}, which is {gap} pounds below the mean. For skewed data like house prices, it's usually the better "typical" value.

**Scene 4 · Spread**

*Two towns with the same median price; one tightly bunched, one spread out.*

4. A typical value isn't the whole story. Two towns can have the same median and very different markets. Spread tells you how far prices stray from the middle.

**Scene 5 · Range and interquartile range**

*The range from cheapest to dearest; then the box holding the middle half of sales.*

5. The simplest measure is the range: dearest minus cheapest, here £{range}. But one sale can stretch it. The interquartile range covers the middle half of the sales: from £{q1} to £{q3}. It ignores the extremes.

**Scene 6 · Standard deviation**

*Each price's distance from the mean, squared, averaged, square-rooted: £{sd}.*

6. The standard deviation measures the typical distance from the mean. Square each distance, average them, and take the square root: here, £{sd}. It uses every sale, so, like the mean, it's sensitive to the extremes.

**Scene 7 · Watch out**

*Real figures: every home sold in England and Wales in 2025 (HM Land Registry): mean £373,000, median £300,000.*

7. Watch out: always ask which average you're looking at. Across England and Wales in 2025, the mean sale price was £373,000, but the median was £300,000: about two homes in three sold for less than the "average". Report a typical value and a spread together, and say which ones you used.

**Scene 8 · Recap**

8. Recap: the mean is the balance point, and extremes pull it. The median is the middle value, and it's robust. Range, interquartile range and standard deviation describe spread. Report both a centre and a spread.
9. Follow for more machine learning, visualised.

---

## 2. Sampling and the central limit theorem

**Category:** Maths and statistics · **Thumbnail title:** "Why averages behave" · **~300 words**

**Scene 1 · The question**

*A government department's licence applications: thousands of them, most processed in a few days, a few taking months. A histogram with a long right tail.*

1. A government department wants to publish how long licence applications take to process. It handled {nCases} last year, but checking each case file properly takes time. Could a sample tell it enough?

**Scene 2 · Sampling**

*A random handful of case files drawn from the pile; their average next to the true average.*

2. A sample is a smaller set drawn from the whole population. If it's drawn at random, every case has the same chance of being picked, so the sample's average is a fair estimate of the true one: here, {sampleMean} days against a true {trueMean}.

**Scene 3 · Many samples**

*Draw 50 cases, average them; repeat a thousand times. The averages pile up into a histogram.*

3. Take another random sample of fifty, and you get a slightly different average. Repeat that a thousand times and plot all the averages. Something surprising happens.

**Scene 4 · The central limit theorem**

*The skewed processing-times histogram beside the histogram of sample averages: a symmetric bell curve.*

4. The processing times themselves are lopsided: most quick, a few very slow. But the averages of samples form a bell-shaped, normal curve, centred on the true average. That's the central limit theorem: averages of enough independent values are close to normally distributed, whatever the original shape.

**Scene 5 · Sample size**

*Bell curves for samples of 10, 50 and 200 cases: taller and narrower as samples grow.*

5. Bigger samples give narrower curves. The spread of the averages, the standard error, shrinks with the square root of the sample size. Samples of two hundred give averages within about {within200} days of the truth, ninety-five times in a hundred.

**Scene 6 · Why it matters**

*The bell curve turning into a confidence interval and a significance test.*

6. This is why so much of statistics works. Confidence intervals, significance tests and A/B tests all rely on averages being roughly normal, even when the data isn't.

**Scene 7 · Watch out**

*A system outage: hundreds of cases delayed on the same day. Samples of ten with one case that took a year.*

7. Watch out: the theorem needs independent values and large enough samples. An outage delays hundreds of cases together, and very heavy tails, like rare cases that take a year, need much bigger samples before the averages settle.

**Scene 8 · Recap**

8. Recap: a random sample gives a fair estimate. Averages of many samples form a normal curve, whatever the data's shape, and bigger samples make it narrower. Check that values are independent, and beware heavy tails.
9. Follow for more machine learning, visualised.

---

## 3. Feature engineering

**Category:** Preparing data · **Thumbnail title:** "Better columns, better model" · **~300 words**

**Scene 1 · The question**

*A mortgage lender's application records: dates, property price, loan amount, income, last contact. Which applications will complete?*

1. A mortgage lender wants to predict which applications will complete, so its team can help the ones at risk. It has the raw columns: dates, the property price, the loan, the applicant's income. A model trained on them scores {aucRaw}. Can better columns do better?

**Scene 2 · What feature engineering is**

*Raw columns on the left; new, more useful columns on the right, built from them.*

2. Feature engineering means building new columns from the ones you have, so the pattern is easier for the model to find. It uses what you know about the problem, not just the data.

**Scene 3 · Ratios**

*Property price and loan amount becoming loan-to-value; loan and income becoming loan-to-income.*

3. Lenders think in ratios. A two-hundred-thousand-pound loan means something very different on a two-hundred-and-ten-thousand-pound house than on a five-hundred-thousand-pound one. Loan-to-value and loan-to-income capture that in one number each.

**Scene 4 · Dates and time**

*An application date turning into "days since last contact" and "day of week".*

4. Raw dates mean little to a model. "Days since we last heard from the applicant" means a lot: applications that go quiet are the ones that stall. Dates can also become the day of the week or the month.

**Scene 5 · The payoff**

*Model score bars: raw columns {aucRaw}, with engineered features {aucEng}.*

5. With the same model and the same data, adding these features lifts the score from {aucRaw} to {aucEng}. The model didn't get cleverer; the columns did.

**Scene 6 · Categories and counts**

*Broker names grouped into "large broker / small broker"; "number of documents still outstanding".*

6. Other common moves: group rare categories together, count things, like documents still outstanding, and turn text or addresses into useful flags. Each one should have a reason you can explain.

**Scene 7 · Watch out**

*A tempting column, "solicitor's completion fee paid", crossed out: it only exists after completion.*

7. Watch out: never build features from information you wouldn't have at prediction time. A column like "completion fee paid" looks brilliant but only exists after the outcome. That's leakage. And build every feature the same way in training and in use.

**Scene 8 · Recap**

8. Recap: feature engineering builds better columns from the ones you have. Ratios, time since events, counts and grouped categories often beat raw values. Use what you know about the problem, and never use information from the future.
9. Follow for more machine learning, visualised.

---

## Decisions (review)

1. Topics approved: mean, median and spread; sampling and the central limit theorem; feature engineering.
2. Sectors: real estate and mortgage lender approved. Sampling moved from insurance to the civil service (licence application processing times) for variety.
3. Data: simulated, with real calculations.
4. Mean, median and spread: scene 7 uses real figures instead of a made-up headline: HM Land Registry Price Paid Data for England and Wales, 2025 (standard residential sales): mean £373,075, median £299,999 (consistent with the ONS's reported £300,000 median for England). Contains HM Land Registry data © Crown copyright and database right; Open Government Licence v3.0.
5. Feature engineering: say "the model's score", not "AUC".

## Original questions

1. **Topics:** mean, median and spread; sampling and the central limit theorem; feature engineering. OK, or swap one?
2. **Sectors:** real estate (house prices in a market town), insurance (home claims), mortgage lender (which applications complete). OK?
3. **Data:** all three simulated, with real calculations (summary statistics; a thousand repeated samples; a gradient-boosted model with and without the engineered features). OK?
4. **Mean, median and spread:** scene 7 shows a made-up "average house price up {meanRise}%" headline. Keep it, or show the two figures without a headline?
5. **Feature engineering:** the score is AUC (0.5 = guessing, 1 = perfect). Say "AUC" on screen and in the narration, or just "the model's score"?
