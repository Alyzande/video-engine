Tomorrow looks a lot like last Tuesday.

A city bike hire scheme needs to know how many bikes it will need each day, so it can move bikes and staff to the right places. It has 3 years of daily hires.

→ Most time series are patterns stacked together: a long-term trend, a yearly season (busy summers), a weekly rhythm (weekday commutes, quieter weekends) and noise
→ Start with a baseline. On the last 3 months, "same as yesterday" is out by 967 hires a day; "same day last week" by 817, because it captures the weekly rhythm
→ Turn each date into features: day of the week, the season, bank holidays, the weather, and hires a week ago. A model on those features is out by 263 hires a day (average 3,902)
→ Never split a time series at random: if the model trains on Tuesday and Thursday, Wednesday is too easy. Train on the past, test on the most recent months
→ Walk forward: train up to a date, forecast the next month, move on a month, repeat. It shows how the forecast holds up through the year
→ Forecasts get less certain further ahead, so give a range, not one number. And no model foresees a shock it has never seen, like a week of heavy snow

Illustrative data: the hires, weather and snow week are simulated for this video. The model is a linear regression on the logarithm of hires, with the weather taken as known (a perfect forecast); the widening range uses a noisier weather forecast further ahead.

#MachineLearning #Forecasting #TimeSeries #DataScience #Transport #MLEngineering #Apprenticeship
