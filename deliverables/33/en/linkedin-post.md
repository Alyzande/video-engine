It worked at launch. Then it didn't.

A food delivery app uses a model to estimate delivery times. At launch it was out by 3.6 minutes on average. Six months later: 7.1. Nothing in the code changed.

→ Data drift: the app expanded into a new suburb, so orders now travel further than anything in the training data. The model (gradient-boosted trees) can't extrapolate past the longest trips it saw
→ Measure it per input with a drift score such as the population stability index (PSI). Distance scores 0.73 this month; time of day, basket size and promo codes are all under 0.01. Rule of thumb: under 0.1 stable, over 0.25 a real shift
→ Concept drift: the inputs look the same but the relationship changes. A low-traffic scheme in the centre means 3 km now takes about 31 minutes, not 26. You only see it when real delivery times come in
→ Monitor four things: inputs, predictions, errors once outcomes arrive, and the business numbers. Late deliveries (10+ minutes over the estimate) rose from 2% to 24%
→ Retrain on recent data. Retraining on the last three months brings the error back to 3.6 minutes (the old model: 6.8)
→ Not every drift matters: a promo campaign set off an alert, but the model barely uses promo codes. Tie alerts to what affects predictions. And when outcomes arrive late (loan defaults), input drift may be your only early warning

Illustrative data: the orders, the suburb, the traffic scheme and the campaign are simulated for this video. The model was trained on 8,000 pre-launch orders and scored on 1,200 orders a week.

#MachineLearning #MLOps #DataDrift #ModelMonitoring #DataScience #MLEngineering #Apprenticeship
