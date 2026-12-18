# Batch 12: draft scripts for review

Three more explainers in English, in the same format as before: about 1½–2 minutes each, read by the Google voice. *Italics* describe what's on screen; {curly brackets} are numbers the maths fills in. All data is made up for teaching unless marked.

Each script stands alone: no references to other videos in the series.

This batch mixes a classic supervised topic, a production topic and a language-model topic, as before. All three are new: none is on the curriculum's list as started. Two are priority (★) topics.

New sectors this batch, to keep the range wide: city bike hire (daily hires), a food delivery app (delivery-time estimates) and a garden centre's plant-care helpline (a chatbot).

---

## 1. Time series forecasting ★

**Category:** Supervised learning · **Thumbnail title:** "Tomorrow looks a lot like last Tuesday" · **~300 words**

**Scene 1 · The question**

*Three years of daily bike hires in a city: a wavy line with a weekly ripple, a summer peak each year and a slow upward trend.*

1. A city bike hire scheme needs to know how many bikes it will need each day next month, so it can move bikes and staff to the right places. It has {nYears} years of daily hires.

**Scene 2 · The parts of a series**

*The line pulled apart into three layers: a slow trend, a yearly wave (busy summers), and a weekly pattern (weekday commutes vs weekend leisure). What's left over is noise.*

2. Most time series are a few patterns stacked together: a long-term trend, a yearly season, a weekly rhythm, and noise on top.

**Scene 3 · Start simple**

*Two baselines on the last month: "same as yesterday" (error {maeNaive}) and "same day last week" (error {maeSeasonal}).*

3. Always start with a simple baseline. "Same as yesterday" is out by {maeNaive} hires a day. "Same day last week" does better, at {maeSeasonal}, because it captures the weekly rhythm.

**Scene 4 · A model with features**

*A table: date → day of week, month, holiday, temperature, rain, hires a week ago. A model's forecast traced over the actual line. Error {maeModel}.*

4. A model can do better still. Turn each date into features: the day of the week, the month, bank holidays, the weather forecast, and hires from a week ago. Here the error falls to {maeModel}.

**Scene 5 · Split by time**

*A random split: test days scattered through the years, with neighbouring days in training (marked as a leak). Then a time split: train on the past, test on the most recent months.*

5. Never split a time series at random. If the model trains on Tuesday and Thursday, predicting Wednesday is too easy. Train on the past and test on the most recent months, the way it will be used.

**Scene 6 · Walk forward**

*Walk-forward validation: train up to a date, forecast the next month, move the cut-off forward a month, repeat. Errors per fold.*

6. Better still, walk forward: train up to one date, forecast the next month, then move forward a month and repeat. That shows how the forecast holds up over time.

**Scene 7 · Watch out**

*A forecast fan: the range widens the further ahead it goes. Then a shock (a week of heavy snow) that no pattern predicted.*

7. Watch out: forecasts get less certain the further ahead you look, so give a range, not just one number. And no model foresees a shock it has never seen, like a week of snow.

**Scene 8 · Recap**

8. Recap: a time series is trend, season and noise. Beat a simple baseline, turn dates into features, split by time, and give a range.
9. Follow for more machine learning, visualised.

---

## 2. Monitoring and data drift ★

**Category:** ML in production · **Thumbnail title:** "It worked at launch. Then it didn't." · **~300 words**

**Scene 1 · The question**

*A food delivery app's estimate on a phone: "Arrives in 28 min". Behind it, a model trained on last year's orders. A chart of the model's error each week since launch: flat, then creeping up.*

1. A food delivery app uses a model to estimate delivery times. At launch it was out by about {maeLaunch} minutes. Six months later, it's out by {maeNow}. Nothing in the code changed. So what did?

**Scene 2 · The world moved**

*Two histograms of distance per order: training (mostly short trips in the city centre) vs this month (many longer trips from a new suburb).*

2. The world moved. The app expanded into a new suburb, so orders now travel further than anything the model saw in training. That's data drift: the inputs no longer look like the training data.

**Scene 3 · Measuring drift**

*For each feature, compare this month's distribution with training. A drift score per feature: distance high, time of day low, basket size low.*

3. You can measure it. For each feature, compare this month's values with the training data. A drift score, like the population stability index, flags which features have shifted, and by how much. Here it's distance.

**Scene 4 · When the rules change**

*Same distances, new outcome: a new low-traffic scheme in the centre makes short trips slower. The line "distance → minutes" tilts.*

4. Sometimes the inputs look the same but the relationship changes. A new traffic scheme makes short trips in the centre slower. That's concept drift, and you only see it when the real delivery times come in.

**Scene 5 · What to monitor**

*A dashboard with four panels: input drift, prediction distribution, error once outcomes arrive, and business numbers (late deliveries, refunds).*

5. So monitor four things: the inputs, the predictions, the errors once the real outcomes arrive, and the business numbers the model is there to help.

**Scene 6 · Retrain**

*Retraining on recent orders: the error drops back to {maeRetrained}. A calendar with scheduled retrains, plus an alert that can trigger one early.*

6. When drift hurts accuracy, retrain on recent data. Here, retraining on the last three months brings the error back to {maeRetrained} minutes. Many teams retrain on a schedule, with alerts to trigger it early.

**Scene 7 · Watch out**

*An alert firing on a feature nobody uses much (no harm), and a quiet chart hiding a real problem because outcomes arrive weeks late.*

7. Watch out: not every drift matters, so tie alerts to what affects the predictions. And when outcomes arrive late, like loan defaults, input drift may be your only early warning.

**Scene 8 · Recap**

8. Recap: models decay as the world changes. Watch the inputs, the predictions and the errors, measure drift, and retrain on recent data.
9. Follow for more machine learning, visualised.

---

## 3. How LLMs generate text

**Category:** Language models · **Thumbnail title:** "One word at a time" · **~310 words**

**Scene 1 · The question**

*A garden centre's helpline chat. Customer: "How often should I water a cactus?" The answer appears word by word.*

1. A garden centre adds a chatbot to answer plant-care questions. Ask it how often to water a cactus, and the answer appears one word at a time. That's not a typing effect. It's how the model works.

**Scene 2 · Predict the next token**

*The text so far, then a bar chart of the most likely next tokens with probabilities: "every" {p1}, "once" {p2}, "only" {p3}…*

2. A language model does one thing: given the text so far, it gives a probability for every possible next token. Here, "every" is the most likely, at {p1}.

**Scene 3 · Pick, append, repeat**

*One token is picked, added to the text, and the whole thing goes back in. The loop runs until a stop token.*

3. It picks one token, adds it to the text, and feeds everything back in to predict the next one. Repeat until it decides to stop. A whole answer is just this loop, run many times.

**Scene 4 · Temperature**

*The same probability bars at three temperatures: low (the top choice dominates), medium, high (flatter, more surprising picks). Sample answers under each.*

4. It doesn't always pick the top token. Temperature controls how adventurous it is. Low temperature almost always takes the most likely word: safe and repetitive. Higher temperature spreads the chances out: more varied, but more likely to wander.

**Scene 5 · Trimming the tail**

*Top-p: keep only the most likely tokens that together make up {topP}, and drop the long tail of unlikely ones.*

5. Most systems also cut off the long tail of unlikely tokens, keeping only the top few that cover, say, {topP} of the probability. That stops the odd wild pick.

**Scene 6 · Where the knowledge comes from**

*Training: billions of sentences, the model learning to predict each next word. Then a second stage: example conversations, so it answers like an assistant.*

6. The model learns these probabilities by predicting the next word across huge amounts of text. A second stage of training on example conversations teaches it to answer questions helpfully.

**Scene 7 · Watch out**

*A confident wrong answer: "Water your cactus daily" with high probabilities all the way. Then the fix: give it the garden centre's own care sheets to answer from.*

7. Watch out: the model predicts what sounds likely, not what's true. It can be fluent and confidently wrong. For facts that matter, give it trusted sources to answer from, and check what it says.

**Scene 8 · Recap**

8. Recap: a language model predicts the next token, picks one, and repeats. Temperature and top-p control how adventurous it is, and fluent isn't the same as true.
9. Follow for more machine learning, visualised.

---

## Decisions (review)

1. Topics approved: time series forecasting, monitoring and data drift, how LLMs generate text.
2. Sectors approved: city bike hire, a food delivery app, a garden centre's plant-care helpline.
3. LLM generation: train a tiny next-word model here so the probabilities and samples are real outputs.
4. Monitoring: name the population stability index (PSI) on screen.
5. Use the new categories "ML in production" and "Language models".

## Original questions

1. **Topics:** time series forecasting, monitoring and data drift, and how LLMs generate text. They mix classic, production and language-model topics, as in earlier batches. Happy with these, or swap any? Other priority topics still to come: loss functions, regression metrics, outliers, DBSCAN, anomaly detection, vectors and dot products, A/B testing models.
2. **Sectors:** city bike hire, a food delivery app and a garden centre's plant-care helpline. Happy with these?
3. **LLM generation:** I can train a tiny next-word model here on made-up plant-care text, so the probabilities and sampled answers are real outputs (it won't be a real LLM, but the loop, temperature and top-p are the same). Or keep the numbers illustrative. Which?
4. **Monitoring:** the drift score is the population stability index (PSI). Name it on screen, or just call it a "drift score"?
5. **Category name:** "ML in production" and "Language models" would be new categories on screen, though the curriculum already lists both as sections. Use them, or fold these videos into existing categories ("Evaluating models", "Deep learning")?
