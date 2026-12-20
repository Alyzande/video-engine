Why averages behave

A government department handled 24,000 licence applications last year and wants to publish how long they take to process. Checking every case file properly takes time. Could a sample tell it enough?

→ A random sample gives every case the same chance of being picked, so its average is a fair estimate: 7.3 days from 50 cases, against a true 8.2
→ Draw a thousand samples of 50 and plot their averages: the processing times are lopsided, but the averages form a bell-shaped, normal curve centred on the truth. That's the central limit theorem
→ The standard error shrinks with the square root of the sample size. Samples of 200 land within about 1.2 days of the truth, 95 times in 100
→ Confidence intervals, significance tests and A/B tests all lean on averages being roughly normal, even when the data isn't
→ Watch out: the theorem needs independent values (an outage delays hundreds of cases together) and large enough samples (one year-long case can swamp a sample of ten)

Illustrative data: the licence applications are simulated.

#MachineLearning #DataScience #Statistics #CentralLimitTheorem #Sampling #MLEngineering #Apprenticeship
