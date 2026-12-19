# Batch 14: draft scripts for review

Three more explainers in English, in the same format as before: about 1½–2 minutes each, read by the Google voice. *Italics* describe what's on screen; {curly brackets} are numbers the maths fills in. All data is made up for teaching unless marked.

Each script stands alone: no references to other videos in the series.

This batch mixes an unsupervised topic, a production topic and the first responsible-AI topic. All three are new: none is on the curriculum's list as started. Two are priority (★) topics.

New sectors this batch, to keep the range wide: a company's staff expense claims (finance and audit), a podcast app (recommendations), and an apprenticeship training provider (shortlisting applicants).

---

## 1. Anomaly detection ★

**Category:** Unsupervised learning · **Thumbnail title:** "Spot the odd one out" · **~300 words**

**Scene 1 · The question**

*A stream of expense claims: taxi £18, lunch £12, hotel £95… The counter reads {nClaims} this month. An auditor with time to check a few hundred.*

1. A company processes {nClaims} staff expense claims a month. Its auditors have time to check a few hundred. Which ones should they look at first?

**Scene 2 · No labels**

*The claims as dots: amount against time of day. Nobody has marked which are wrong. A few dots sit far from the crowd.*

2. Nobody has labelled the claims as right or wrong, so there's nothing to train a classifier on. Anomaly detection looks for claims that are rare and different from the rest, and puts them in front of a person.

**Scene 3 · One column at a time**

*Amount on its own: a cut-off line at the far right of a histogram catches a £900 hotel night. A taxi at 3 a.m. on a Sunday, from someone who never travels, sits comfortably inside every single-column range.*

3. The simplest check looks at one column at a time: flag any amount far above the usual. That catches a nine-hundred-pound hotel night. But it misses odd combinations, like a small taxi claim at three in the morning on a Sunday, from someone who never travels for work.

**Scene 4 · Isolation forest**

*Random cuts slice the cloud of dots. An unusual claim is cut off on its own after {pathOdd} cuts; a typical one needs {pathNormal}. Many random trees, averaged.*

4. An isolation forest looks at all the columns together. It makes random cuts through the data. An unusual claim gets cut off on its own after just a few cuts. A typical claim, deep in the crowd, takes many. Average over hundreds of random trees, and the quickest to isolate are the most unusual.

**Scene 5 · How many to flag**

*Every claim gets a score, sorted. A slider sets how many go to the auditors: the top {flagPct}, {nFlag} claims.*

5. Every claim gets a score. You decide how many the auditors can look at. Here, the top {flagPct}, that's {nFlag} claims a month.

**Scene 6 · The result**

*The flagged claims, checked: {nHits} were real problems (duplicates, personal spending, a wrong currency). A random sample of the same size, for comparison: {randomHits}.*

6. When the auditors checked them, {nHits} of the {nFlag} flagged claims were real problems: duplicates, personal spending, a wrong currency. A random sample of the same size found {randomHits}.

**Scene 7 · Watch out**

*A flagged claim that was fine: a legitimate conference in Tokyo. Then the claims it missed: small, regular, ordinary-looking overclaims.*

7. Watch out: unusual isn't the same as wrong. A real business trip to Tokyo will be flagged. And wrong isn't always unusual: small, regular overclaims look perfectly ordinary. Keep a person in the loop, and feed their findings back in.

**Scene 8 · Recap**

8. Recap: anomaly detection flags what's rare and different, with no labels needed. An isolation forest isolates odd points in a few random cuts. Choose how many to flag, and let people decide.
9. Follow for more machine learning, visualised.

---

## 2. A/B testing models ★

**Category:** ML in production · **Thumbnail title:** "Better on paper. Better in practice?" · **~300 words**

**Scene 1 · The question**

*A podcast app's home screen with "Recommended for you". Two models: the current one and a new one with a better offline score, {offlineOld} → {offlineNew}.*

1. A podcast app has a new recommendation model. On last month's data, it scores better than the current one. But will people actually listen more? Offline scores don't settle that.

**Scene 2 · Why offline isn't enough**

*Last month's listening history, with a note: "shaped by the old model's recommendations". The new model's picks: shows nobody was ever shown, so the history can't say whether they'd be played.*

2. Past data was shaped by the old model: people could only play what they were shown. The new model recommends shows nobody saw last month, so the history can't tell you whether they'd be played. You have to try it on real listeners.

**Scene 3 · A random split**

*Listeners split at random, half and half: control sees the old model, treatment the new one, over the same weeks.*

3. So run an A/B test. Split listeners at random: half keep the current model, half get the new one, over the same weeks. Randomise by listener, not by visit, so each person has one consistent experience.

**Scene 4 · Decide the measure first**

*A card written before the test starts: main measure, minutes listened per listener per week; guardrails, cancellations, crashes, load time; duration, {weeks} weeks.*

4. Decide before you start what success means: here, minutes listened per listener per week. Add guardrails, numbers that mustn't get worse, like cancellations and load time. And fix how long it runs.

**Scene 5 · Don't peek and stop**

*The daily difference wobbles: on day 3 it looks like a big win, on day 6 a loss. A note: stop at the planned end, not the first good day.*

5. Don't stop the moment the numbers look good. Day to day, the difference wobbles: on day three, the new model looks like a big win; on day six, a loss. Stopping at a lucky moment finds wins that aren't there.

**Scene 6 · The result**

*After {weeks} weeks: +{lift} minutes per listener per week, 95% interval {lo} to {hi}. Guardrails unchanged. A gradual roll-out: 10%, 50%, 100%.*

6. After {weeks} weeks, listeners with the new model played {lift} more minutes a week, with a 95% interval from {lo} to {hi}. The guardrails held. So it rolls out gradually, watching the same numbers.

**Scene 7 · Watch out**

*The weekly lift: large in week one, smaller after: a novelty effect. Then twenty metrics, one lighting up by chance.*

7. Watch out for novelty: people try new things at first, so early gains can fade. Here, the lift in week one was twice the final figure. And if you check twenty measures, one will look significant by chance. Pick the main measure in advance.

**Scene 8 · Recap**

8. Recap: offline scores aren't enough. Split users at random, decide the measure and the length first, don't stop early, and roll out gradually.
9. Follow for more machine learning, visualised.

---

## 3. Bias and fairness

**Category:** Responsible AI · **Thumbnail title:** "Accurate. But fair?" · **~320 words**

**Scene 1 · The question**

*An apprenticeship training provider's application form. A model trained on past applicants who completed the programme. A shortlist forming.*

1. An apprenticeship training provider uses a model to shortlist applicants for an engineering apprenticeship. It learned from past applicants: who was offered a place and finished the programme.

**Scene 2 · Accurate overall**

*Accuracy {acc}. Then the shortlist split by age: {rateYoung} of applicants under 25 shortlisted, {rateOlder} of those aged 25 and over.*

2. Overall, the model is {acc} accurate. But split the shortlist by age, and it picks {rateYoung} of applicants under 25, against {rateOlder} of those aged 25 and over.

**Scene 3 · Where bias comes from**

*Past cohorts: mostly school leavers. The age column removed, but features like the year of someone's GCSEs and their years of work history carry much of the same information.*

3. The model learned from history, and past cohorts were mostly school leavers. Removing the age column doesn't fix it: other features, like the year someone took their GCSEs, or how many years they've worked, carry much of the same information. They act as proxies.

**Scene 4 · Measuring fairness**

*Two measures side by side, by group: the share shortlisted; and, among applicants who would go on to finish, the share shortlisted.*

4. To measure fairness, compare groups. One check is the share of each group that gets shortlisted. Another looks only at applicants who'd go on to finish the programme, and asks: what share of them did the model shortlist? Here, it's {tprYoung} of under-25s, and {tprOlder} of those aged 25 and over.

**Scene 5 · You can't have every measure**

*Adjusting the cut-off for one measure makes another drift apart. A balance scale.*

5. These measures can pull against each other: when groups differ in the data, you usually can't make every one equal at once. So decide which matters most for this decision, and involve the people it affects.

**Scene 6 · What to do**

*A checklist: better and broader data; drop or test proxy features; check the cut-off by group; a person reviews borderline cases; measure again.*

6. Then act on it: gather broader data, test and drop proxy features, check how the cut-off treats each group, and have a person review borderline cases. Here, after removing the proxies and retraining, the gap in finishers shortlisted narrows from {gapBefore} to {gapAfter} points.

**Scene 7 · Watch out**

*Sex, age, disability, race and other protected characteristics. A model card listing the checks. A dashboard tracking the gap after launch.*

7. Watch out: fairness isn't one number to tick off. In the UK, the Equality Act protects characteristics like sex, age, disability and race, so check those groups, document what you checked and why, and keep measuring after launch.

**Scene 8 · Recap**

8. Recap: a model can be accurate overall and still unfair to a group. Bias comes from history and proxies. Measure by group, choose the measure that fits the decision, fix what you can, and keep checking.
9. Follow for more machine learning, visualised.

---

## Decisions (review)

1. Topics approved: anomaly detection, A/B testing models, bias and fairness.
2. Sectors approved: staff expense claims, a podcast app, an apprenticeship training provider.
3. Anomaly detection: real isolation forest (scikit-learn) on simulated claims with planted problems.
4. A/B testing: simulate the test (listeners, daily wobble, novelty effect).
5. Fairness: group by age (under 25 vs 25 and over); script updated. The Equality Act stays named, as drafted (no change requested).
6. Anomaly detection, as built (to match the real results): the forest flags the top 2% (162 claims, within "a few hundred"); its hits are personal spending, wrong currencies, the inflated hotel bill and the 3 a.m. taxi. Duplicates moved to "watch out": a duplicate looks just like the original, so the forest misses nearly all of them; catch known problems with simple rules.
7. Fairness: the Equality Act stays named, as drafted (confirmed).

## Original questions

1. **Topics:** anomaly detection, A/B testing models, and bias and fairness. Happy with these, or swap any? Other topics still to come include loss functions, outliers, vectors and dot products, feature engineering, and explainability.
2. **Sectors:** a company's staff expense claims, a podcast app, and an apprenticeship training provider. Happy with these? The fairness example is close to home for the audience, which could make it land well, or feel too pointed. I can switch it to another setting (for example, a gym chain's membership discounts) if you prefer.
3. **Anomaly detection:** run a real isolation forest (scikit-learn) on simulated claims with planted problems, so the hit counts are real results? Or keep it illustrative?
4. **A/B testing:** simulate the test (listeners, daily wobble, novelty effect), so the interval and the "day 3 win, day 6 loss" pattern come from the simulation? Or illustrative?
5. **Fairness:** group by sex, as drafted, or use another characteristic, such as age band? And should I name the Equality Act 2010 on screen, or keep the legal point general ("UK equality law")?
