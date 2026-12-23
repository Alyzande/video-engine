From a straight line to a probability.

Predicting a yes/no outcome, like whether a shot at goal scores, with a straight line fails: far enough out, it predicts a chance below zero.

Logistic regression keeps the straight line inside (a weighted sum of the inputs) and squeezes it through an S-shaped curve, the sigmoid, so every prediction is a probability between 0 and 1. It's trained by minimising log loss, which punishes confident wrong answers hardest.

In the video's sample of 100 shots, each extra metre multiplies the odds of scoring by 0.83, and at a 50% cut-off shots from inside 11.2 metres are predicted goals. The same idea powers expected goals in football and credit scoring in banking.

The shots are simulated for teaching; every number is computed and cross-checked against scikit-learn.

#MachineLearning #DataScience #LogisticRegression #Classification #Apprenticeships
