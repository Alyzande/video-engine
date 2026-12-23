Block it, or let it through?

UK Finance reports that remote purchase card fraud (stolen card details used to buy online) cost £423.5 million in 2025, across 3.2 million cases. Banks have a fraction of a second to decide on every payment.

In this simulated example, a bank handles 2 million card payments a day and about 1 in 2,000 is fraud:

→ Fraud looks odd for that customer, not on its own: the strongest features compare each payment with the cardholder's habits (amount, country, kind of shop, device, attempts in a few minutes)
→ Accuracy is useless here: a model that never flags anything is 99.95% accurate and catches nothing
→ Set the threshold by cost: with a missed fraud at about £130 and a wrongly declined payment at about £10, the cheapest threshold catches 89% of fraud and stops 2.4 genuine payments in 10,000
→ Add a middle band: asking customers to confirm in their banking app raises fraud stopped to 94% and cuts the daily cost from about £19K to £10K
→ Labels arrive late: two weeks on, only 49% of the fraud is known, so recent data under-counts it
→ Fraudsters adapt: as a new pattern spreads, the same model's catch rate falls from 90% to 35%; retrained on recent fraud, it's back to 71%

Source: UK Finance, Annual Fraud Report 2026 (figures for 2025). The bank, payments and costs in the video are simulated; the model, thresholds and rates are real calculations on that data.

#MachineLearning #FraudDetection #Banking #FinancialServices #MLEngineering #Apprenticeship
