Each tree fixes the last one's mistakes.

That's gradient boosting in one line. Here it predicts a household's daily electricity use from the outside temperature:

→ Start with the average, 11.0 kWh, every day
→ Fit a small decision tree to the errors, not to the usage
→ Add a little of that tree's answer (the learning rate, here 0.1)
→ Repeat: each new tree learns the errors that are left
→ Watch the error on validation data and stop when it stops improving (early stopping)

After 28 trees the average training error falls from 2.2 to 0.7 kWh. Keep going to 300 and the training error keeps falling, but the error on new days rises again. That's overfitting.

A random forest grows its trees side by side and averages them. Boosting grows them in a chain, each one correcting the last. Libraries like XGBoost, LightGBM and CatBoost make it fast, and it's often the strongest model for tables of data.

Illustrative data. Built with scikit-learn's GradientBoostingRegressor.

#MachineLearning #DataScience #GradientBoosting #XGBoost #MLEngineering #Apprenticeship
