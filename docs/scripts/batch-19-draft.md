# Batch 19: draft scripts for review

Three more explainers in English, in the same format as before: about 1½–2 minutes each, read by the Google voice. *Italics* describe what's on screen; {curly brackets} are numbers the maths fills in. All data is made up for teaching unless marked.

Each script stands alone: no references to other videos in the series.

This batch covers one language-model topic and two ML-engineering topics. None of the three has been started yet.

Sectors follow the preference for industry:
- a media company (headlines in its house style);
- an insurer (a motor pricing model retrained every month);
- an investment platform (nightly portfolio reviews and instant trade warnings).

---

## 1. Fine-tuning vs prompting

**Category:** Language models · **Thumbnail title:** "Teach it, or tell it?" · **~300 words**

**Scene 1 · The question**

*A news site's style guide beside three draft headlines from a general language model: accurate, but wordy and off-brand.*

1. A media company wants a language model to suggest headlines in its house style: short, active, no puns on serious stories. Out of the box, the model's headlines are accurate but don't sound like the paper. Should the team tell the model what it wants, or teach it?

**Scene 2 · Prompting**

*A prompt: instructions from the style guide, then the article. The headline improves.*

2. Prompting means telling. You put instructions in the request itself: the style rules, the audience, the length. The model's weights don't change at all. It's quick to try, and you can change it in minutes.

**Scene 3 · Examples in the prompt**

*Five past headlines added to the prompt as examples; the new headline matches their rhythm.*

3. Showing works better than describing. Add a handful of the paper's best past headlines as examples, and the model picks up the pattern. Editors accept {acceptFew}% of these suggestions, against {acceptZero}% with instructions alone.

**Scene 4 · Fine-tuning**

*Thousands of article–headline pairs flowing into the model; its weights adjusting; a new, smaller prompt.*

4. Fine-tuning means teaching. You train the model further on thousands of your own examples, an article and the headline it got. Its weights change, so the house style is built in, and the prompt can be short. Here, editors accept {acceptFine}%.

**Scene 5 · The trade-offs**

*A comparison: set-up time, data needed, cost per headline, how easy it is to change.*

5. Each has a cost. Prompting needs no training data and changes instantly, but long prompts cost more on every request. Fine-tuning needs thousands of clean examples and a training run, and every style change means training again.

**Scene 6 · When to use which**

*A simple decision path: try prompting first; fine-tune for a consistent style or format at high volume; look facts up for knowledge.*

6. Start with prompting and examples; often that's enough. Fine-tune when you need a consistent style or format, at high volume, and prompts can't get you there. And if the model needs facts, like today's news, look them up and put them in the prompt instead.

**Scene 7 · Watch out**

*Fine-tuning data with a few bad headlines highlighted; the fine-tuned model repeating their mistakes.*

7. Watch out: fine-tuning teaches style and habits, not reliable facts. It copies whatever is in the examples, mistakes included, so clean them first. And whichever you choose, keep humans checking before anything is published.

**Scene 8 · Recap**

8. Recap: prompting tells the model what you want, and changes nothing inside it. Fine-tuning teaches it from your examples, and changes its weights. Try prompts and examples first, fine-tune for style at scale, and look facts up.
9. Follow for more machine learning, visualised.

---

## 2. ML pipelines, reproducibility and experiment tracking

**Category:** ML in production · **Thumbnail title:** "Can you rebuild last month's model?" · **~300 words**

**Scene 1 · The question**

*An insurer's motor pricing model retrained every month in a notebook. An auditor asks: why did this driver's premium change in March? Nobody can rebuild March's model.*

1. An insurer retrains its motor pricing model every month. An auditor asks why one driver's premium changed in March, but nobody can rebuild March's model: the notebook has changed, and the data has moved on. Retraining it today gives premiums up to {maxDiff}% different.

**Scene 2 · A pipeline**

*Steps as boxes in a line: extract data, check it, build features, train, evaluate, register.*

2. A pipeline turns the steps into code that runs the same way every time: extract the data, check it, build the features, train, evaluate, and register the model. No copying and pasting, no steps done by hand.

**Scene 3 · Reproducibility**

*Four things pinned to each run: a snapshot of the data, the code version, the settings and random seed, and the software environment.*

3. To rebuild a model exactly, pin four things: a snapshot of the data, the version of the code, the settings and random seed, and the software environment. Rerun with all four, and you get the same model and the same premiums.

**Scene 4 · Experiment tracking**

*A table of runs: date, data snapshot, settings, metrics, who ran it. Two runs compared side by side.*

4. Experiment tracking records every run: what went in, which settings, and how well it scored. Instead of "I think the March model used the new postcode features", you can look it up, and compare any two runs side by side.

**Scene 5 · Automation and checks**

*The monthly run on a schedule; a gate: the new model is promoted only if it beats the current one and passes the checks.*

5. Then automate it. The pipeline runs on a schedule each month, and a gate decides what happens next: the new model goes live only if it beats the current one and passes the checks, like stable prices for similar drivers.

**Scene 6 · Why it matters**

*An audit trail from a quote back to the model version, its run, its data and its code.*

6. Now any premium can be traced back: to the model version, the run that built it, its data and its code. That answers auditors, makes mistakes easy to roll back, and lets new team members see exactly how the model was made.

**Scene 7 · Watch out**

*Feature code in two places, training and pricing, drifting apart; a run with no data snapshot, crossed out.*

7. Watch out: build features with the same code in training and in live pricing, or they drift apart. A seed alone doesn't make a run reproducible if the data underneath has changed. And a tracker only helps if every run is logged, not just the good ones.

**Scene 8 · Recap**

8. Recap: a pipeline runs every step as code, the same way each time. Pin data, code, settings and environment to rebuild any model. Track every run, gate what goes live, and you can explain any prediction later.
9. Follow for more machine learning, visualised.

---

## 3. Deploying models: batch vs real-time

**Category:** ML in production · **Thumbnail title:** "Tonight, or right now?" · **~300 words**

**Scene 1 · The question**

*An investment platform's two uses for one risk model: a nightly review of every customer's portfolio, and a warning when someone is about to place a risky trade.*

1. An investment platform has a model that spots customers taking on more risk than suits them. It wants to use it twice: to review every portfolio overnight, and to warn a customer the moment they're about to place a risky trade. Same model, two very different ways to deploy it.

**Scene 2 · Batch**

*All {nCustomers} customers scored in one overnight run; results stored in a table for the morning.*

2. Batch deployment scores everyone on a schedule. Each night, the platform runs the model over all {nCustomers} customers in about {batchMins} minutes and stores the results. In the morning, the team works through the list. It's simple, cheap and easy to check.

**Scene 3 · Real-time**

*A customer taps "buy"; a request goes to the model service; a warning comes back before the order is sent.*

3. Real-time deployment scores one case on request. When a customer taps "buy", the app asks the model and waits for an answer. It has to come back fast: the budget here is {budget} milliseconds, so the customer barely notices.

**Scene 4 · The trade-offs**

*A side-by-side table: freshness, speed, cost, complexity, what happens on failure.*

4. Batch results are only as fresh as last night's run, but the system is simple and a failed run can just be rerun. Real-time is always up to date, but the service must be running all day, answer quickly every time, and have a plan when it can't.

**Scene 5 · Latency**

*A histogram of response times; the 95th percentile at {p95} ms, under the {budget} ms budget; a few slow requests in the tail.*

5. For real-time, look at the slow requests, not the average. Here, ninety-five in every hundred answers arrive within {p95} milliseconds, under the budget. The features matter too: anything the model needs must be available instantly.

**Scene 6 · Mixing both**

*Heavy features, like a year of trading history, computed overnight; the live request adds the trade itself.*

6. Many systems mix the two. Slow-to-build features, like a customer's year of trading history, are computed overnight. The live request adds only what's new, the trade itself, so the answer is both quick and up to date.

**Scene 7 · Watch out**

*The model service timing out; a fallback rule showing a standard warning instead; two versions of the model, one rolled back.*

7. Watch out: plan for the moments the model can't answer, with a simple fallback rule instead. Version every model so you can roll back. And compute features the same way in the overnight run and in the live service.

**Scene 8 · Recap**

8. Recap: batch scores everyone on a schedule: simple, cheap, a little stale. Real-time scores each case on request: fresh, but fast, always on, and harder to run. Watch the slow tail, have a fallback, and mix the two where it helps.
9. Follow for more machine learning, visualised.

---

## Decisions (review)

1. Topics approved: fine-tuning vs prompting; ML pipelines, reproducibility and experiment tracking; deploying models, batch vs real-time.
2. Sectors approved: a media company, an insurer, an investment platform.
3. Data: simulated, with real calculations where there's something to calculate.
4. Fine-tuning: keep the editor acceptance rates as illustrative figures, labelled as illustrative in the post.
5. Tools named on screen: MLflow (experiment tracking and model registry), DVC (data versions), Git (code), Docker (environment), Airflow (scheduling), FastAPI (a model web service).

6. Pipelines (built): the gate passes a new model if it scores as well as the live one (within 0.005 Gini) and similar drivers' prices move under 10%, so scene 5 says "scores as well as" rather than "beats".

## Original questions

1. **Topics:** fine-tuning vs prompting; ML pipelines, reproducibility and experiment tracking; deploying models, batch vs real-time. OK, or swap one?
2. **Sectors:** a media company (headlines in its house style), an insurer (monthly motor pricing), an investment platform (nightly reviews and instant trade warnings). OK?
3. **Data:** simulated, with real calculations where there's something to calculate:
   - **Pipelines:** two pricing models trained on different data snapshots, and how far their premiums differ.
   - **Deploying:** a simulated latency distribution and an overnight run time.

   OK?
4. **Fine-tuning:** scenes 3 and 4 give editor acceptance rates (instructions only, with examples, fine-tuned). These would be illustrative numbers, not a real experiment, labelled as such in the post. Keep them, or describe the improvement in words only?
5. **Pipelines and deploying:** name common tools on screen (for example MLflow, DVC, Airflow), or stay tool-neutral?
