Better columns, better model

A mortgage lender wants to predict which applications will complete, so its team can help the ones at risk. Trained on the raw columns (dates, property price, loan, income), its model scores 0.78.

→ Feature engineering builds new columns from the ones you have, using what you know about the problem
→ Ratios: a £200,000 loan on a £210,000 house is 95% loan-to-value; on a £500,000 house it's 40%. Above 85% LTV, only 10% completed, against 52%
→ Time since events: raw dates mean little, but days since last contact means a lot. Applications quiet for over two weeks completed 23% of the time, against 78%
→ Same model, same data: the score rises from 0.78 to 0.86. The columns got cleverer, not the model
→ Other moves: group rare categories, count things (documents outstanding), turn text into flags. Each with a reason you can explain
→ Watch out for leakage: "completion fee paid" pushes the score to 0.99, but it only exists after the outcome. And build every feature the same way in training and in use

The score here is the area under the ROC curve on held-out applications, from a gradient-boosted tree model.

Illustrative data: the applications are simulated.

#MachineLearning #DataScience #FeatureEngineering #Mortgages #FinancialServices #MLEngineering #Apprenticeship
