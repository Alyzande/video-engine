Too simple, too clever, just right.

A café's ice-cream sales rise with temperature, faster on hot days. Fit a straight line and it misses the bend: error stays high on the training days and on new days (underfitting, high bias). Fit a very flexible curve and it hugs all 15 training days, then does worse on new days (overfitting, high variance).

Plot error against model complexity and training error keeps falling, while error on new days falls, then rises: the best model sits at the bottom of that U. Here, a gentle curve (degree 2) wins.

Fixes: for overfitting, more data, a simpler model or regularisation; for underfitting, a more flexible model or better features. With 150 days instead of 15, even the flexible curve calms down.

The café data is simulated for teaching; every error is computed and cross-checked against scikit-learn.

#MachineLearning #DataScience #Overfitting #BiasVariance #Apprenticeships
