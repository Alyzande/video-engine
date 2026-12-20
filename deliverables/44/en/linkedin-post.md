What does a mistake cost?

A florist uses a model to decide how many bouquets to make each day before Valentine's Day. What counts as a good forecast depends on how you score its mistakes: the loss function.

→ A loss turns each mistake into a penalty. Training adjusts the model to make the average penalty as small as possible. Change the loss, and you change what the model learns
→ Squared error: big misses count far more (missing by 20 costs 100× missing by 2). Minimising it gives the mean
→ Absolute error is gentler on big misses and gives the median. One huge wedding order pulls the forecast less: 61 bouquets with squared error, 55 with absolute error
→ Unequal mistakes: an unsold bouquet wastes £8 of flowers, a missed sale loses £24 of profit. A loss that charges more for running out forecasts 66 a day and cuts the cost of mistakes by 12% against squared error
→ Log loss for yes/no predictions: 99% sure and wrong costs 4.61; 60% sure and wrong costs 0.92
→ Watch out: the loss is a choice, not a law. Scored on new days, squared error had the best squared error (196) but the asymmetric forecast had the lowest cost (£151 a day against £171). Pick the loss from the problem, not out of habit

Illustrative data: the florist's sales are simulated for this video.

#MachineLearning #DataScience #LossFunctions #Forecasting #Statistics #MLEngineering #Apprenticeship
