How wrong is wrong?

A removals firm predicts how many hours each house move will take, to quote prices and plan crews. Two models, 120 past moves. Which is better?

→ Errors are actual minus predicted. Averaging them is useless: they cancel out (model A's average error is 2 minutes)
→ MAE, the mean absolute error, is the average size of the miss, in real units. Model A: 37 minutes. Model B: 29
→ RMSE squares each error, averages, then takes the square root, so big misses count more. Model B overran by hours on 7 moves: RMSE 70 minutes, against 48 for model A
→ MAPE is the average miss as a percentage of the actual: A 12%, B 9%. Small jobs weigh heavily: an hour over on a two-hour job is 50%
→ R² compares with always guessing the average job length: 1 is perfect, 0 is no better than the average. A 0.88, B 0.76
→ Pick by what a miss costs. Overruns mean overtime and late keys, so the firm picks model A, with the lower RMSE, though B wins on MAE and MAPE
→ Watch out: R² can look impressive just because jobs vary a lot. Compare with a baseline (always guessing the average: MAE 107 minutes) and plot the errors: model A underestimates 8 of the 10 biggest moves

Illustrative data: the moves and both models' estimates are simulated for this video.

#MachineLearning #DataScience #ModelEvaluation #Regression #MLEngineering #Apprenticeship
