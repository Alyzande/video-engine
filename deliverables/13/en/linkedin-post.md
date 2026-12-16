Don't trust one lucky split.

A gym wants to predict which members will renew. Hold back a random fifth of them to test the model and you get a score, but which fifth you hold back matters more than you'd think. In the video, five random splits of the same 200 members score anywhere from 73% to 93%.

k-fold cross-validation fixes this:
• divide the data into 5 folds;
• train on four, test on the fifth, and rotate until every fold has been the test set once;
• report the average (85% here) and the spread (± 3%).

It's also how you choose settings: cross-validate every k for k-nearest neighbours and keep the best (k = 25 here).

Three rules of thumb:
• lock away a final test set before any of this, and use it once, at the very end;
• if one class is rare, use stratified folds so each fold keeps the same mix;
• for data over time, never shuffle: train on the past, test on the future.

The cost: 5 folds means training 5 models.

The members are simulated for teaching; every number is computed and cross-checked against scikit-learn.

#MachineLearning #DataScience #ModelEvaluation #CrossValidation #Apprenticeships
