The camera says faulty. Is it?

A chocolate maker's camera catches 96% of faulty bars. It flags a bar. How likely is it to be faulty? Most people guess about 96%. The answer here is about 11%.

→ A probability is a share of outcomes between 0 and 1. On this line faults are rare: 1 bar in 200
→ "If faulty, how often flagged?" is not "if flagged, how often faulty?". Mixing them up is a very common mistake
→ Count it out: of 10,000 bars, 50 are faulty and 48 of those are flagged. The camera also wrongly flags 4% of good bars: 398 more. So only 48 of 446 flagged bars are faulty
→ Bayes' theorem in one line: P(faulty | flagged) = P(flagged | faulty) × P(faulty) / P(flagged) = 0.96 × 0.005 / 0.0446 ≈ 11%
→ Evidence updates belief: a second independent flag lifts it to 74%. Today's posterior is tomorrow's prior
→ Watch out: if faults were 1 in 10,000, only about 1 flag in 418 would be real. Always ask how common it is to begin with

Illustrative data: the rates are made up for this video; a simulated million bars agrees with the counts.

#MachineLearning #DataScience #Probability #BayesTheorem #Statistics #MLEngineering #Apprenticeship
