Too many columns, too few months.

A building society wants to predict how much its savers will deposit next month. It has 72 months of history and 40 economic indicators for each one.

→ A plain linear model trained on the first 48 months, using every column, is out by just £1.1m a month on those months. On the 24 months it hasn't seen, it's out by £14.1m: worse than guessing the average (£5.4m)
→ With so many columns and so few rows, the weights tune themselves to the noise: huge, and pulling in opposite directions
→ Regularisation adds a cost for big weights, so training balances fitting the data against keeping the weights small. One setting, the strength, controls the balance
→ Ridge penalises the squared weights: every weight shrinks, and the error on new months falls to £3.4m
→ Lasso penalises their absolute size: many weights hit exactly zero. It keeps 9 of the 40 columns, including all four that really drive deposits, and the error falls to £2.2m
→ Too weak and you still overfit; too strong and the model just predicts the average. Choose the strength by cross-validation on the training months
→ The penalty treats every weight the same, so scale your columns first. A rate in percent needs a big weight and pays a big penalty; house prices in pounds need a tiny weight and get off lightly

Illustrative data: the months, indicators and deposits are simulated for this video. Only four indicators (own savings rate, rivals' best rate, wage growth and house prices) affect deposits; the other 36 move with the economy but have no effect. Models are scikit-learn's LinearRegression, Ridge and Lasso, with the strength chosen by 5-fold cross-validation.

#MachineLearning #Regularisation #DataScience #FinancialServices #MLEngineering #Apprenticeship
