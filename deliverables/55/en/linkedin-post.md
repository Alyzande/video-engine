Tonight, or right now?

An investment platform has a model that spots customers taking on more risk than suits them. It wants to use it twice: to review every portfolio overnight, and to warn a customer the moment they're about to place a risky trade.

→ Batch: score everyone on a schedule. Here, 420,000 customers in about 17 minutes each night, with a list ready for the morning. Simple, cheap, easy to check, a little stale
→ Real-time: a model service (for example, built with FastAPI) scores each trade on request, within a 200 ms budget. Fresh, but it must run all day and answer fast every time
→ Look at the slow tail, not the average: the average answer takes 42 ms, and 95 in 100 arrive within 61 ms
→ Mix the two: compute heavy features, like a year of trading history, overnight. Computed on every request instead, 95 in 100 answers take up to 310 ms and 39% miss the budget
→ Watch out: have a fallback rule for when the model can't answer in time (0.2% of requests here), version every model so you can roll back, and use the same feature code overnight and live

Illustrative data: the run times, risk scores and response times are simulated; the percentiles are calculated from them.

#MachineLearning #MLOps #ModelDeployment #FinancialServices #Investing #MLEngineering #Apprenticeship
