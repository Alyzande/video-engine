Can you rebuild last month's model?

An insurer retrains its motor pricing model every month. An auditor asks why one driver's premium changed in March. Nobody can rebuild March's model: the notebook has changed and the data has moved on. Retraining it today gives premiums up to 72% different.

→ A pipeline runs every step as code, the same way each time: extract, check, build features, train, evaluate, register
→ To rebuild a model exactly, pin four things: the data snapshot (DVC), the code version (Git), the settings and seed (MLflow), and the environment (Docker). Rebuilt with all four, March's premiums match to the penny
→ Experiment tracking (MLflow) logs every run: data, code, settings, score. Look it up instead of guessing, and compare runs side by side
→ Automate it (Airflow) with a gate: a new model goes live only if it scores as well as the current one and similar drivers' prices stay stable. Here, a July trial with deeper trees scored lower and moved prices by 19%, so it never went live
→ Any premium can then be traced back to its model version, run, data and code
→ Watch out: use the same feature code in training and live pricing (a mileage band defined two ways put one driver 16% apart), a seed alone doesn't help if the data has changed, and log every run, not just the good ones

Illustrative data: the policies and claims are simulated; the models, rebuilds and checks are real calculations on that data.

#MachineLearning #MLOps #MLflow #Reproducibility #Insurance #MLEngineering #Apprenticeship
