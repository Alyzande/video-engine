98% accurate, totally useless.

A rail operator wants a model to flag sections of track that need an urgent inspection. Out of 10,000 sections, only 195 have a fault: about 2%.

→ A model that says every section is fine is 98.1% accurate, and finds no faults at all. When one class is rare, accuracy hides what you care about
→ A model trained the usual way learns that playing safe is almost always right. At the default 0.5 cut-off it finds 33% of the faults
→ Measure what matters: recall (the share of real faults found) and precision (the share of alarms that are real)
→ Fixes: weight the rare class in training (here each fault counts 50 times as much), rebalance the data, or lower the alarm threshold
→ With class weights: recall 33% → 91%, precision 78% → 16%, accuracy 98.5% → 90.5%. More false alarms, far fewer missed faults: for a railway, a good trade
→ Watch out: use stratified splits so every part gets some of the rare class, and remember reweighted scores aren't probabilities (here the average score is 15% when only 1.9% of sections are faulty)

Choose the threshold by the cost of a miss, not by accuracy.

Illustrative data. Track sections and faults are simulated; the models are scikit-learn logistic regressions, with and without class_weight="balanced".

#MachineLearning #DataScience #ModelEvaluation #Rail #MLEngineering #Apprenticeship
