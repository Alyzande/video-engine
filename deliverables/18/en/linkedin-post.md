Blank cells can quietly bias your model.

A car insurer has 1,000 applications. 24% left the income box blank. What should we do with the blanks?

→ Drop those rows? We lose 24% of the data, and here higher earners skip the question more often. The people who answered average £31,100; the true average is £36,000
→ Fill each blank with the average? We keep every row, but every blank gets the same number. The spread shrinks from £17,800 to £11,500, and links to other columns get weaker
→ Better: predict each blank from the other columns, for example from similar applicants (imputation)
→ Add a column that records which values were blank. Here, applicants who skipped the question claim more often (14% vs 10%)
→ Learn the fill-in values from the training data only, then apply them to the test data. Otherwise information leaks from the test set

Always ask why data is missing. And some tree-based models (LightGBM, XGBoost, scikit-learn's HistGradientBoosting) can handle blanks directly.

Illustrative data. Imputation with scikit-learn's KNNImputer.

#MachineLearning #DataScience #DataQuality #Insurance #MLEngineering #Apprenticeship
