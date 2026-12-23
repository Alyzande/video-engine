Why your model scored 99% and failed.

A test score only means something if the model has never seen the test data. Data leakage is when information from the test set, or from the future, sneaks into training, and the score looks far better than reality.

Three leaks to watch for:
• Preprocessing: scaling or filling gaps with statistics from all the data. Fit those steps on the training data only.
• Time: a random split lets the model learn from the future. Split by date.
• Leaky features: a column that only exists because of the outcome, like the date an account closed when predicting who leaves.

Tune on a validation set, and touch the test set once, at the end.

#MachineLearning #DataScience #DataLeakage #MLOps #Apprenticeships
