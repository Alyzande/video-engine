How many to send to each store?

In this simulated example, a clothing chain with 60 stores launches a new range. Before the season, it must decide how much of each item to send to each store.

→ Sales aren't demand: when a store sells out, sales stop but customers keep coming. Raw sales under-count demand by 28%, and a model trained on them sends too little
→ New items have no history, so describe them by their features (category, price, colour, fabric) and learn from similar past items, plus store features
→ Tested on last season, a gradient-boosted model cuts the average error from 13.3 to 10.4 units per store, against "sell as much as last year's most similar item"
→ The costs aren't equal: a lost sale costs about £50 of margin, a leftover about £15. Sending enough to cover demand 80% of the time cuts the total cost by 9% compared with sending the forecast itself
→ Hold back 30% and send it after two weeks to the stores selling fastest: 27% fewer lost sales and 6% less left over
→ One item in one store is noisy (49% error); a range in a region is far steadier (6%)

The retailer, stores and sales are simulated; the model, forecasts and costs are real calculations on that data.

#MachineLearning #DemandForecasting #Retail #Fashion #MLEngineering #Apprenticeship
