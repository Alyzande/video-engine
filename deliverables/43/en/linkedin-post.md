What is the model looking at?

A vet practice predicts which appointments will be missed, so staff can call ahead. It works (AUC 0.74). But the practice manager asks: what is it actually basing that on?

→ Feature importance scores how much the model relies on each column. Here the top three are past missed appointments, how far ahead it was booked, and the appointment type
→ Permutation importance: shuffle one column so it no longer lines up with the outcome, and measure how much worse the model gets. Shuffling past missed appointments drops the AUC from 0.74 to 0.65; shuffling travel time changes almost nothing
→ A trap: built-in tree importance favours columns with many distinct values. A meaningless pet ID number ranks second of 8; permutation importance gives it almost nothing
→ Shared credit: distance and travel time carry the same information (r = 0.98). Shuffled alone, each looks unimportant (0.004 and 0.000); shuffled together, 0.028
→ Importance describes the whole model. Local methods explain one prediction: for one booking (70% risk against an average of 18%), the biggest pushes were being booked 34 days ahead and two missed visits before
→ Watch out: importance shows what the model uses, not what causes no-shows. Use it to check the model makes sense, spot leaks and explain decisions, not as proof of cause

Illustrative data: the bookings are simulated for this video.

#MachineLearning #ExplainableAI #ResponsibleAI #FeatureImportance #DataScience #MLEngineering #Apprenticeship
