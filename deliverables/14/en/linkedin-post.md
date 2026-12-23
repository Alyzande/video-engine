Which mistakes is your model making?

A camera-trap model labels night photos as fox, badger, hedgehog or empty, and it's 95% accurate. Sounds great. The confusion matrix tells the real story.

Rows are the true animal, columns are the model's guess; the diagonal is correct, everything else is a mix-up. In the video:
• 11 of 30 badgers were called hedgehogs (small, low and grey at night);
• read along a row for recall: only 60% of badgers were found;
• read down a column for precision: of everything called a hedgehog, only 45% really were.

And the trap: 90% of the photos are empty. A model that always says "empty" is 90% accurate and never finds a single animal. Its matrix gives it away at once: one full column, zero recall for every animal.

When one class dominates, look at the matrix, not just the accuracy, and show each row as percentages so rare classes are easy to read.

The photos are simulated for teaching; every number is computed and cross-checked against scikit-learn.

#MachineLearning #DataScience #ModelEvaluation #ConfusionMatrix #Apprenticeships
