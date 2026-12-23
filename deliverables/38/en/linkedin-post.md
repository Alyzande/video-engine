Spot the odd one out.

A company processes 8,105 staff expense claims a month. Its auditors have time to check a few hundred. Which ones should they look at first?

→ No labels: nobody has marked claims as right or wrong, so there's nothing to train a classifier on. Anomaly detection looks for claims that are rare and different, and puts them in front of a person
→ One column at a time: a simple rule (flag amounts over 5× the usual) catches a £900 hotel night, but misses odd combinations, like a £14 taxi at 3 a.m. on a Sunday from someone who never travels. Each value on its own is normal
→ Isolation forest: random cuts through all the columns together. On one random tree, the 3 a.m. taxi is isolated after 5 cuts; a typical claim takes 15. Averaged over many trees, the quickest to isolate are the most unusual
→ You set how many to flag: here the top 2%, 162 claims a month
→ The result: 49 of the 162 flagged claims were real problems (personal spending, wrong currencies, an inflated hotel bill). A random sample of the same size found 1
→ Watch out: unusual isn't wrong (a real conference trip to Tokyo was flagged), and wrong isn't always unusual: regular mileage overclaims (0 of 40 flagged) and duplicates (1 of 26) look ordinary. Use simple rules for known problems, keep a person in the loop, and feed their findings back

Illustrative data: the claims and the planted problems are simulated for this video; the isolation forest is real (scikit-learn).

#MachineLearning #AnomalyDetection #IsolationForest #UnsupervisedLearning #DataScience #MLEngineering #Apprenticeship
