# Batch 8: draft scripts for review

Three more explainers in English, in the same format as before: about 1½–2 minutes each, read by the Google voice. *Italics* describe what's on screen; {curly brackets} are numbers the maths fills in. All data is made up for teaching unless marked.

Each script stands alone: no references to other videos in the series.

New sectors this batch, to keep the range wide: telecoms (customer messages), recruitment (job adverts) and water supply (daily demand).

---

## 1. Naive Bayes

**Category:** Supervised learning · **Thumbnail title:** "Spot the words that give it away" · **~290 words**

**Scene 1 · The question**

*Messages arriving at a broadband provider's help desk, each tagged "billing" or "fault" by the team that handled it.*

1. A broadband provider gets {n} customer messages a day. Each one needs to reach the billing team or the technical team.
2. Can a model route them from the words alone?

**Scene 2 · Words as clues**

*Two word clouds or bar lists: words that appear more in billing messages ("charged", "refund", "bill") and in fault messages ("router", "slow", "dropping").*

3. Some words are strong clues. "Refund" turns up in {pRefundBilling} of billing messages, but only {pRefundFault} of fault messages.
4. Naive Bayes learns, for every word, how often it appears in each kind of message.

**Scene 3 · Combine the clues**

*A new message: "I was charged twice and my router keeps dropping". Each word adds or takes away weight on a balance between "billing" and "fault". The starting point is how common each kind is: {shareBilling} billing.*

5. For a new message, it starts with how common each kind is. Then each word tips the balance, by how much more likely it is in one kind than the other.
6. Here, "charged" pulls towards billing, but "router" and "dropping" pull harder towards fault. Fault wins, with {pFault}.

**Scene 4 · Why "naive"?**

*The words "router" and "dropping" linked by a dashed line, crossed out.*

7. It's called naive because it treats every word as a separate clue, as if words didn't go together. "Router" and "dropping" often appear together, so it counts that evidence twice.
8. That makes its probabilities too confident, but it still picks the right team surprisingly often.

**Scene 5 · Words it's never seen**

*A word that never appeared in billing messages in training. Without a fix its chance is zero and wipes out everything else. Add a small count to every word.*

9. One catch: a word never seen in billing messages would get a chance of zero, and wipe out all the other clues. So we add a small count to every word. This is called smoothing.

**Scene 6 · How well it does**

*Accuracy on held-back messages: {accuracy}. Training time: a fraction of a second.*

10. On messages it hasn't seen, it routes {accuracy} correctly, and it trains in a fraction of a second.

**Scene 7 · In practice**

*Cards: "Fast, simple baseline for text"; "Probabilities too confident: don't read them as exact".*

11. Naive Bayes is a fast, simple first model for text, like routing, tagging or spam filters. Try it before anything heavier.

**Scene 8 · Recap**

*Summary card.*

12. Recap: learn how often each word appears in each class, start from how common each class is, let every word tip the balance, and smooth so no word scores zero.
13. Follow for more machine learning, visualised.

---

## 2. Encoding categories

**Category:** Preparing data · **Thumbnail title:** "Models need numbers. Categories aren't numbers" · **~290 words**

**Scene 1 · The question**

*A table of job adverts at a recruitment agency: region, contract type (permanent, fixed-term, temporary), seniority (junior, mid, senior), job title, salary.*

1. A recruitment agency wants to predict the salary for {n} job adverts. Most of the columns are words, not numbers: region, contract type, seniority.
2. Models need numbers. How do we turn categories into numbers?

**Scene 2 · Just number them?**

*Regions numbered 1 to {nRegions}. A line plot treats region 3 as "between" regions 2 and 4, and region 12 as twelve times region 1.*

3. The quick fix is to number them: North East is 1, London is 2, and so on.
4. But now the model thinks London sits between the North East and the North West, and that the South West is "bigger" than Wales. The numbers invent an order that isn't there.

**Scene 3 · When order is real**

*Seniority: junior 1, mid 2, senior 3. Salary rises along it.*

5. Numbering is fine when the order is real. Junior, mid and senior can be 1, 2 and 3. This is called ordinal encoding.

**Scene 4 · One-hot encoding**

*The region column splits into {nRegions} columns of 0s and 1s, one per region; each row has a single 1.*

6. For categories with no order, give each one its own column: 1 if the advert is in that region, 0 if not. This is one-hot encoding.
7. Now no region is "bigger" than another, and the model learns a separate effect for each one.

**Scene 5 · Too many categories**

*Job title: {nTitles} different titles. One-hot would add {nTitles} columns, most of them almost always 0.*

8. But job title has {nTitles} different values. One-hot would add {nTitles} columns, and rare titles have too few adverts to learn from.
9. One option is target encoding: replace each title with the average salary for that title.

**Scene 6 · Avoid leakage**

*Target encoding computed on training rows only; rare titles pulled towards the overall average.*

10. Work out those averages from training data only, and pull rare titles towards the overall average. Otherwise the column leaks the answer.

**Scene 7 · New categories**

*A test advert with a job title never seen in training. The encoder needs a rule: an "other" column, or the overall average.*

11. And plan for categories you've never seen: a new job title next month needs a sensible default.

**Scene 8 · Recap**

*Summary card.*

12. Recap: number categories only when the order is real, one-hot encode the rest, use target encoding for many categories, fit it on training data, and plan for new ones.
13. Follow for more machine learning, visualised.

---

## 3. Optimisers: SGD, momentum and Adam

**Category:** Deep learning · **Thumbnail title:** "Same model, smarter steps" · **~300 words**

**Scene 1 · The question**

*A water company's model predicting tomorrow's demand. Its error as a landscape over two weights: a long, narrow valley, with the best weights at the bottom.*

1. A water company trains a model to predict tomorrow's demand. Training means finding the weights with the lowest error: the bottom of this valley.
2. The optimiser decides how to step downhill. Different optimisers take very different paths.

**Scene 2 · Plain gradient descent**

*A path that steps straight downhill, step size set by the learning rate.*

3. The simplest: measure the slope and step downhill. The step size is the learning rate.

**Scene 3 · Stochastic gradient descent (SGD)**

*The same path, now jittery: each step uses a small batch of {batchSize} days instead of all {n}.*

4. With lots of data, measuring the slope on every example is slow. Stochastic gradient descent uses a small random batch for each step. The steps are noisier, but much cheaper.

**Scene 4 · The narrow valley**

*In a narrow valley, the path zigzags from wall to wall and crawls along the floor. A bigger learning rate makes the zigzag worse; a smaller one makes the crawl slower.*

5. In a long, narrow valley, it zigzags from side to side and crawls along the floor. Turning up the learning rate makes the zigzag worse.

**Scene 5 · Momentum**

*A ball rolling: the path keeps some of its previous direction. The zigzags cancel out; the movement along the valley builds up.*

6. Momentum works like a ball rolling downhill. Each step keeps some of the previous direction.
7. The side-to-side moves cancel out, and the steady move along the valley builds up speed.

**Scene 6 · Adam**

*Each weight gets its own step size: big steps where the slope has been small and steady, small steps where it's been large or jumpy.*

8. Adam goes further. It keeps momentum, and also gives every weight its own step size, based on how big its recent slopes have been.
9. It's the usual first choice for neural networks, because it works well with little tuning.

**Scene 7 · The race**

*All three from the same start: after {steps} steps, SGD's error is {errSGD}, momentum's {errMomentum}, Adam's {errAdam}.*

10. From the same start, after {steps} steps: plain SGD reaches an error of {errSGD}, momentum {errMomentum}, and Adam {errAdam}.

**Scene 8 · In practice**

*Cards: "Start with Adam"; "Still tune the learning rate"; "SGD with momentum can generalise better on some image tasks".*

11. Start with Adam, but still tune the learning rate. Some teams switch to SGD with momentum when it generalises better.

**Scene 9 · Recap**

*Summary card.*

12. Recap: SGD steps downhill on small batches, momentum smooths the path, and Adam adds a step size for every weight.
13. Follow for more machine learning, visualised.

---

## Decisions (review)

1. Sectors approved: telecoms help desk (naive Bayes), recruitment job adverts (encoding categories), water company demand (optimisers).
2. Naive Bayes: keep the smoothing scene.
3. Encoding categories: keep target encoding.
4. Optimisers: the line saying real results vary is enough; no on-screen tag.
5. Batch 9 approved: the normal distribution, ROC curves and AUC, convolutional neural networks (CNNs).

## Original questions

1. **Sectors:** a broadband help desk (naive Bayes), a recruitment agency's job adverts (encoding categories) and a water company's demand model (optimisers). Happy with these?
2. **Naive Bayes, scene 5:** smoothing is a technical detail. Keep it, or drop it for a shorter video?
3. **Encoding categories, scenes 5–6:** target encoding is more advanced. Keep it, or end with one-hot encoding and a line saying high-cardinality columns need other methods?
4. **Optimisers, scene 7:** the race uses a toy valley chosen to show the differences clearly. Real results vary by problem, and line 11 says so. OK, or add an on-screen "illustrative" tag?
5. **Batch 9 proposal:** the normal distribution, ROC curves and AUC, and convolutional neural networks (CNNs). OK?
