Why many trees beat one.

A single decision tree is fragile: resample the same flights a little and you can get a completely different tree. In the video, three bootstrap samples of the same 300 flights give three trees that each ask a different first question (wind, hour of day, how busy the airport is). That's high variance.

A random forest turns that weakness into a strength:
• each tree is grown on a bootstrap sample of the rows (drawn with replacement, so about a third are left out);
• at each split, a tree may only try a random few of the features;
• every tree votes, and the majority wins (or the trees' answers are averaged for numbers).

On 3,000 new flights, one fully grown tree gets 76% right; a forest of 100 trees gets 82%. Adding trees doesn't overfit: accuracy just levels off. And the rows each tree never saw give a free check, the out-of-bag score: 80% here.

The cost: no single readable tree, and slower predictions.

The flights are simulated for teaching; every number is computed with scikit-learn.

#MachineLearning #DataScience #RandomForest #SupervisedLearning #Apprenticeships
