# Batch 20: draft scripts for review

Three more explainers in English, in the same format as before: about 1½–2 minutes each, read by the Google voice. *Italics* describe what's on screen; {curly brackets} are numbers the maths fills in. All data is made up for teaching unless marked.

Each script stands alone: no references to other videos in the series.

This batch finishes Responsible AI with data protection, then starts the applications: two end-to-end case studies, from the business question to a model in use. None of the three has been started yet.

Sectors, as planned in the curriculum:
- a council (a model to offer help to households at risk of falling behind on council tax);
- a bank (card fraud detection);
- a food wholesaler (trade customers who are about to stop ordering).

---

## 1. UK GDPR and data protection for ML

**Category:** Responsible AI · **Thumbnail title:** "Should you use that data?" · **~300 words**

**Scene 1 · The question**

*A council's data: council tax accounts, benefits records, housing, contact history. A proposed model points at households likely to fall behind on council tax, so the council can offer help early.*

1. A council wants a model that spots households likely to fall behind on council tax, so it can offer help before debts build up. It holds plenty of data. But in the UK, personal data is protected by law: the UK GDPR and the Data Protection Act. So before building anything, the team asks: should we use this data, and how?

**Scene 2 · A lawful basis and a clear purpose**

*A card: purpose "offer early support with council tax"; lawful basis "public task". Other uses, like marketing, crossed out.*

2. First, a lawful basis and a clear purpose. Here, the council is carrying out a public task. The data can be used for that purpose, offering support, and not quietly reused for something unrelated later.

**Scene 3 · Use only what you need**

*{nAll} fields shrinking to {nMin}; the model's score barely changes: {aucAll} with everything, {aucMin} with the minimum.*

3. Next, data minimisation: use only what you need. Starting with {nAll} fields, the team finds that {nMin} well-chosen ones predict almost as well, a score of {aucMin} against {aucAll}. Fewer fields means less to protect and less to go wrong.

**Scene 4 · Assess the risk first**

*A Data Protection Impact Assessment checklist: what's collected, why, the risks to people, and how they're reduced.*

4. Because the model affects people in a vulnerable position, the council carries out a Data Protection Impact Assessment before it starts. It sets out what data is used and why, what could harm people, and how those risks are reduced.

**Scene 5 · Tell people, and keep a human involved**

*A privacy notice; the model's list going to a support officer, who decides what to offer.*

5. People must be told how their data is used, in plain language. And when decisions have a significant effect on someone, the law limits decisions made by a machine alone. Here, the model only suggests; a support officer decides what to offer, and people can ask questions or object.

**Scene 6 · Look after the data**

*Names replaced by codes in the training data; access limited to the team; data deleted after a set time.*

6. Then look after the data. Replace names with codes when training, so the modellers don't see who's who. Limit who can access it, keep it secure, and delete it when it's no longer needed.

**Scene 7 · Watch out**

*Sensitive data, like health or ethnicity, flagged for extra care; postcode highlighted as a possible stand-in for it.*

7. Watch out: some data, like health or ethnicity, needs extra protection and an extra legal condition to use it. Other fields, like postcode, can stand in for it without anyone noticing. And this is general guidance, not legal advice: check with your data protection officer and the ICO's guidance.

**Scene 8 · Recap**

8. Recap: have a lawful basis and a clear purpose. Use only the data you need. Assess the risks first, tell people, keep a human involved in significant decisions, and look after the data from start to finish.
9. Follow for more machine learning, visualised.

---

## 2. Banking: card fraud detection

**Category:** Applications · **Thumbnail title:** "Block it, or let it through?" · **~300 words**

**Scene 1 · The question**

*A stream of card payments; one in {fraudOneIn} is fraud. Each payment needs an answer in a fraction of a second.*

1. A bank processes {perDay} card payments a day, and about one in {fraudOneIn} is fraud. For each payment it must decide, in a fraction of a second: let it through, or stop it. Get it wrong one way and a customer loses money; the other way, a genuine payment is declined at the till.

**Scene 2 · The data**

*A payment's details: amount, merchant type, time, location, device; and the cardholder's usual pattern beside it.*

2. Fraud rarely looks odd on its own; it looks odd for that customer. So the strongest features compare each payment with the cardholder's habits: an unusual amount, a new country, a first payment to this kind of shop, several attempts in a few minutes.

**Scene 3 · The model**

*A gradient-boosted model scoring payments; fraud scores high, most genuine payments low, with some overlap.*

3. A gradient-boosted tree model, trained on past payments labelled fraud or genuine, gives each payment a risk score. With so few frauds, plain accuracy is useless: a model that never flags anything is right {accNever}% of the time. So the team judges it on the fraud it catches and the genuine payments it stops.

**Scene 4 · Setting the threshold by cost**

*A threshold slider; missed fraud costs £{lossAvg} on average, a wrongly declined payment about £{declineCost}; total cost curve with its lowest point.*

4. Where to set the threshold is a business decision. A missed fraud costs about £{lossAvg} on average; a wrongly declined payment costs about £{declineCost}, in calls and annoyed customers. Adding up both costs, the cheapest threshold catches {recall}% of fraud while stopping {fpPerK} genuine payments in every thousand.

**Scene 5 · More than block or allow**

*Three bands: allow, ask for a check in the banking app, decline.*

5. It doesn't have to be all or nothing. Low scores go through; the highest are declined; in between, the customer is asked to confirm in their banking app. That catches more fraud while annoying fewer genuine customers.

**Scene 6 · In production**

*Scoring inside the payment flow within {budget} milliseconds; fraud labels arriving weeks later as customers report them.*

6. In production, the model runs inside the payment itself, within {budget} milliseconds. And the labels arrive late: a fraud is often only confirmed weeks later, when the customer spots it. So the latest data always under-counts fraud, and the team allows for that when it retrains.

**Scene 7 · Watch out**

*Fraud patterns shifting month by month; the model's catch rate drifting down until it's retrained.*

7. Watch out: fraudsters adapt. Once a pattern is blocked, they try another, so the model's catch rate drifts down over time. Monitor it, retrain often, and keep fraud analysts reviewing cases: they spot new tricks before the data does.

**Scene 8 · Recap**

8. Recap: compare each payment with the customer's own habits. Judge the model on fraud caught and genuine payments stopped, not accuracy. Set the threshold by cost, use a middle band, and keep retraining, because fraud keeps changing.
9. Follow for more machine learning, visualised.

---

## 3. Wholesale: which trade customers are about to stop ordering

**Category:** Applications · **Thumbnail title:** "Who's about to stop ordering?" · **~300 words**

**Scene 1 · The question**

*A food wholesaler's trade customers: cafés, restaurants and corner shops, each ordering on its own rhythm. Some have quietly stopped.*

1. A food wholesaler supplies {nCustomers} cafés, restaurants and shops. They don't sign contracts or cancel; they just stop ordering, often to a competitor. The sales team can call {callsPerWeek} customers a week. Which ones should they call?

**Scene 2 · Defining "stopped"**

*Order timelines: a weekly customer with a gap of {gapWeeks} weeks marked as lost; a monthly customer with the same gap, still normal.*

2. First, define what "stopped" means. With no cancellation, the team sets a rule: a customer is lost if they go {gapWeeks} weeks without ordering. The model predicts, from what we know today, who will cross that line in the next {gapWeeks} weeks.

**Scene 3 · Features from order history**

*A customer's order history turned into features: weeks since the last order, usual gap, order value trend, product range shrinking.*

3. The signs are in the order history. Weeks since the last order, compared with that customer's usual gap. Order values falling over recent months. A narrower range of products, as they buy some lines elsewhere. Late payments and complaints help too.

**Scene 4 · The model and the call list**

*Customers ranked by risk; the top {callsPerWeek} highlighted as this week's call list.*

4. A model trained on past customers scores everyone each week. The sales team works down the ranking. Of this week's top {callsPerWeek}, the model expects about {expectedLost} would stop ordering without a call, against about {randomLost} from {callsPerWeek} picked at random.

**Scene 5 · Who's worth a call?**

*Risk against yearly value: a large restaurant at medium risk ranked above a tiny account at high risk.*

5. Risk isn't the whole story. A big restaurant at moderate risk may matter more than a small account at high risk. Ranking by risk times yearly spend puts the calls where they protect the most revenue: {valueShare}% of the at-risk revenue sits in the top {callsPerWeek}.

**Scene 6 · Does calling help?**

*Two matched groups from the call list: one called, one not; the difference in how many stop ordering.*

6. Then check that the calls actually help. Hold back a random part of the list and don't call them. Comparing the two groups shows how many customers the calls really kept: here, {saved} fewer stopped ordering out of every hundred called.

**Scene 7 · Watch out**

*A customer already gone, flagged too late; a holiday closure flagged as a false alarm.*

7. Watch out: by the time someone has stopped for weeks, it may be too late, so act on early signs. Seasonal businesses, like a café that closes every winter, can look lost when they're not. And some customers will leave whatever you do; spend the calls where they can make a difference.

**Scene 8 · Recap**

8. Recap: define "stopped" clearly, build features from each customer's own order rhythm, and rank by risk and value. Test whether the calls help with a group you don't call, and act early.
9. Follow for more machine learning, visualised.

---

## Decisions (review)

1. Topics approved: UK GDPR and data protection for ML; card fraud detection; wholesale churn.
2. Sectors approved: a council, a bank, a food wholesaler.
3. Data: simulated, with real calculations.
4. Fraud: put UK Finance's headline yearly card fraud losses in the LinkedIn post, credited.
5. GDPR: keep the wording general; don't name the Data (Use and Access) Act 2025.
6. GDPR (built): the eight chosen fields scored slightly higher than all thirty (0.78 against 0.77), so scene 3 says "predict just as well" rather than "almost as well".
7. Fraud (built): genuine payments stopped are given per ten thousand (2.4), since per thousand would be a fraction. UK Finance figure used in the post: remote purchase card fraud, £423.5 million in 2025 across 3.2 million cases (Annual Fraud Report 2026).
8. Churn (built): scene 4 reports a test on a past week (24 of the top 100 stopped ordering within 8 weeks, against about 3 from 100 picked at random) rather than "the model expects". Scene 3 drops "complaints", which aren't in the data. The weekly-versus-monthly comparison moved from scene 2 to scene 3.

## Original questions

1. **Topics:** UK GDPR and data protection; card fraud detection; wholesale churn, as planned in the curriculum. OK, or swap one?
2. **Sectors:** a council (offering help with council tax), a bank (card fraud), a food wholesaler (trade customers). OK?
3. **Data:** simulated, with real calculations:
   - **GDPR:** a model with all fields against a minimal set, and how little the score drops.
   - **Fraud:** the cost-based threshold, catch rate and genuine payments stopped.
   - **Churn:** expected losses in the call list against a random pick, the share of at-risk revenue covered, and a simulated called-versus-not-called test.
4. **Real figures for fraud?** UK Finance publishes yearly card fraud losses. I could put the headline figure in the LinkedIn post, credited, if you'd like, or keep the fraud video fully simulated.
5. **GDPR wording:** the script keeps to general principles (lawful basis, purpose, minimisation, impact assessment, transparency, human involvement, security, special category data) and says it isn't legal advice. The rules on automated decisions were updated by the Data (Use and Access) Act 2025, so I've worded that scene in terms that hold either way: people are told, a human is involved in significant decisions, and people can object. OK, or would you like the Act named?
