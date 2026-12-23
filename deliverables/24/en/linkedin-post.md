One model, every threshold.

A charity can afford to post its winter appeal to only some of its 4,000 supporters. A model scores how likely each one is to give. But where should it draw the line?

→ Each threshold is one trade-off. At a score of 0.2, the charity reaches 63% of the people who would give, and 13% of the people who won't also get a letter
→ Slide the threshold and both shares move together. Plot every threshold and you get the ROC curve: share of givers reached (up) against share of non-givers mailed (across)
→ Random guessing follows the diagonal; a perfect model hugs the top-left corner
→ AUC, the area under the curve, sums it up in one number: 0.85 here. It's the chance that a random giver gets a higher score than a random non-giver (we checked: 85% of 10,000 random pairs). Random guessing scores 0.5
→ The curve doesn't pick the threshold. With letters at £2 and an average gift of £15, the best cut-off writes to the top 27% and raises £3,799 after postage. Writing to everyone raises £115
→ Watch out: two models can share an AUC (0.75 vs 0.74 here) and still differ where it matters. One finds more givers in a small mailing, the other in a large one. When positives are rare, check precision too

Pick the threshold for the decision you're actually making.

Illustrative data. Supporters and gifts are simulated; the model is a logistic regression, scored with scikit-learn's roc_curve and roc_auc_score.

#MachineLearning #DataScience #ModelEvaluation #Charity #MLEngineering #Apprenticeship
