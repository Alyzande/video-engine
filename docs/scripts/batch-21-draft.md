# Batch 21: draft scripts for review

The last two English explainers, in the same format as before: about 1½–2 minutes each, read by the Google voice. *Italics* describe what's on screen; {curly brackets} are numbers the maths fills in. All data is made up for teaching unless marked.

Each script stands alone: no references to other videos in the series.

This batch finishes the applications with two more end-to-end case studies, from the business question to a model in use. Neither has been started yet.

Sectors, as planned in the curriculum:
- a fashion retailer (how much of each new item to send to each store);
- a personal-loan lender (credit scoring, and checking it treats groups fairly).

---

## 1. Fashion retail: store demand forecasting

**Category:** Applications · **Thumbnail title:** "How many to send to each store?" · **~310 words**

**Scene 1 · The question**

*A fashion retailer's stores on a map of Britain; a new jacket in five sizes; boxes heading out from the warehouse.*

1. A fashion retailer with {nStores} stores is launching a new range. Before the season starts, it must decide how many of each item, in each size, to send to each store. Send too few and customers leave empty-handed. Send too many and the rest ends up marked down.

**Scene 2 · Sales aren't demand**

*One store's daily sales of a jacket: steady, then sold out on Thursday, then zero. A dashed line continues where demand would have been.*

2. First, a trap in the data. Sales aren't demand. When a store sells out on Thursday, Friday's sales are zero, but customers still wanted it. Treating those days as real zeros teaches the model to send less next time. Here, the raw sales under-count demand by {underCount}%.

**Scene 3 · New items have no history**

*A new jacket described by its features: category, price, colour, fabric weight. Similar past items light up; so do store features like size and location.*

3. New items have no sales history at all. So describe each one by its features, like category, price, colour and fabric weight, and learn from similar items in past seasons. Each store gets features too: its size, its location, and how well it sold that category before.

**Scene 4 · The model**

*Forecast error for last season: a simple rule ("like last year's similar item") against the model.*

4. A gradient-boosted model, trained on past seasons and tested on the most recent one, predicts each item's demand in each store. Against a simple rule, "sell as much as last year's most similar item", the average error falls from {maeBase} to {maeModel} units per store.

**Scene 5 · Don't send the average**

*Two costs: a lost sale, £{lostMargin} of margin; a leftover item, £{markdownCost} lost when marked down. The forecast as a range, with the chosen amount above the middle.*

5. The forecast is a range, not one number, and the costs aren't equal. A lost sale costs about £{lostMargin} in margin; a leftover jacket loses about £{markdownCost} when it's marked down. So send more than the middle of the range: here, enough to cover demand {serviceLevel} of the time. That cuts the total cost by {saving}% compared with sending the average.

**Scene 6 · Hold some back**

*Most stock goes out at launch; a share waits in the warehouse; after two weeks it goes to the stores that are selling fastest.*

6. Early sales are the best signal of all. So keep some stock back in the warehouse, and after the first two weeks, send it to the stores where the item is selling fastest. Holding back {holdBack}% at launch cuts leftover stock by {leftoverCut}%.

**Scene 7 · Watch out**

*A cold snap; a promotion spike in last year's data; a single store's forecast with a wide range, next to the region's much narrower one.*

7. Watch out: weather and trends can change a season quickly, so update the forecast as sales come in. Past promotions inflate history, so mark them in the data. And one item in one store is very noisy: check accuracy for whole regions and ranges too.

**Scene 8 · Recap**

8. Recap: remember that sales aren't demand. Describe new items by their features, forecast a range, and send what balances the cost of running out against marking down. Hold some back, and let early sales guide the rest.
9. Follow for more machine learning, visualised.

---

## 2. Lending: credit scoring, accuracy vs fairness

**Category:** Applications · **Thumbnail title:** "Accurate. Profitable. Fair?" · **~320 words**

**Scene 1 · The question**

*Loan applications arriving at a lender; each gets a score; a cut-off line splits approve from decline.*

1. A lender receives {nApps} applications for personal loans a month. A model scores each applicant's chance of repaying, and everyone above a cut-off is approved. The lender wants the model to be accurate, profitable, and fair.

**Scene 2 · Setting the cut-off**

*Expected profit against the cut-off: rising, peaking, then falling as more defaults come in. The peak marked.*

2. Where to set the cut-off is a business decision. A loan repaid earns about £{profitGood} in interest; a default loses about £{lossBad}. Lower the cut-off and more people are approved, but more of them default. The most profitable cut-off approves {approveRate} of applicants.

**Scene 3 · Is the score any good?**

*A calibration chart: predicted default risk against what actually happened, close to the diagonal. A Gini of {gini}.*

3. Lenders judge a score two ways. Does it rank people well? Here the Gini is {gini}, a common measure in credit scoring. And is it calibrated: of applicants given a 5% chance of default, do about 5 in 100 actually default? Here, they do.

**Scene 4 · Check it by group**

*Approval rates split by sex: {rateWomen} of women, {rateMen} of men. Then, among applicants who repaid, the share approved: {tprWomen} against {tprMen}.*

4. Now split the results by group. The model approves {rateWomen} of women and {rateMen} of men. Look only at applicants who went on to repay, and it approves {tprWomen} of the women against {tprMen} of the men. Sex isn't in the model, but features like part-time work and years at the same employer carry some of it.

**Scene 5 · The trade-off**

*A chart of candidate models: profit against the gap between groups. Each dot a model; a curve along the best ones. The chosen model marked.*

5. Fixing it has a cost, so measure it. Train candidate models with and without those proxy features, and with a limit on the gap between groups. Plot each one's profit against its gap. Here, narrowing the gap from {gapBefore} to {gapAfter} points costs {profitCost}% of profit. That's a choice for the business, made openly.

**Scene 6 · The same rule for everyone**

*Two cut-off lines, one per group, crossed out; one shared cut-off; a decline letter listing the main reasons.*

6. One shortcut isn't allowed: separate cut-offs for men and women. In the UK, treating people differently because of their sex is unlawful discrimination. So fix the gap in the data and the model, keep one rule for everyone, and tell declined applicants the main reasons.

**Scene 7 · Watch out**

*Declined applicants greyed out: their outcomes never observed. A monitoring dashboard tracking accuracy and the gap month by month.*

7. Watch out: you only ever see repayments from people you approved, so the data hides how declined applicants would have done. Results drift as the economy changes, so keep monitoring both accuracy and fairness. And regulators expect good outcomes for all groups of customers, so document what you checked.

**Scene 8 · Recap**

8. Recap: set the cut-off by profit, check that the score ranks well and is calibrated, and split the results by group. Measure what closing a gap costs, keep one rule for everyone, and keep monitoring.
9. Follow for more machine learning, visualised.

---

## Decisions (review)

1. Topics and sectors approved: a clothing chain; a personal-loan lender.
2. Data: simulated, with real calculations. No quick BBC News figure was found for either topic, so neither post quotes a real figure.
3. Credit scoring group: women and men, as drafted.
4. Credit scoring legal wording: name the Equality Act 2010 (scene 6) and the FCA's Consumer Duty (scene 7).
5. Fashion cost scene: words only, no formula.
6. Fashion (built): the item is a coat throughout, to match the on-screen example (the draft had a jacket in scenes 1 and 5). Scene 5 compares with "sending the forecast itself" rather than "the average". Scene 6 gives both results of holding stock back: 27% fewer lost sales and 6% less left over (the draft gave only the leftover cut).
7. Credit scoring (built): scene 5 lists the candidates as models without the proxy features, with a fairer feature (years in work out of the last ten, which tells a career break from job-hopping), and with extra weight on women who repaid. It adds that dropping the proxies outright costs 15% of profit. The chosen model narrows the gap among repayers from 6.2 to 1.5 points for 2% of profit. Scene 6 names the Equality Act 2010 and scene 7 the FCA's Consumer Duty.

## Original questions

1. **Topics and sectors:** fashion retail store demand forecasting (a clothing chain) and personal-loan credit scoring, as planned in the curriculum. OK?
2. **Data:** simulated, with real calculations, as before. Should either LinkedIn post quote a real headline figure, credited? For example, UK Finance's household lending figures for the credit scoring video. Or keep both posts simulation only?
3. **Credit scoring, which group:** I've used **sex** (women and men). Age is the other obvious choice, but the Equality Act has an exception that lets financial services use age where it's backed by risk data, which makes the story muddier. OK with sex?
4. **Credit scoring, legal wording:** scene 6 says separate cut-offs by sex would be unlawful discrimination. Scene 7 says regulators expect good outcomes for all groups (the FCA's Consumer Duty, not named). Keep it general like this, or name the Equality Act and the Consumer Duty?
5. **Fashion, the cost scene:** scene 5 says "enough to cover demand {serviceLevel} of the time", which is a quantile forecast without the word. Words only, or show the critical-ratio formula, margin ÷ (margin + markdown loss), on screen?
