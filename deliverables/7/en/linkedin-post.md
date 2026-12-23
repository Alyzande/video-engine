PCA: fewer columns, same story.

Many columns say almost the same thing. Height and arm span, for example. Principal component analysis finds the direction where the data spreads out most, and projects each point onto it: one number instead of two, keeping 96% of the variation.

On 1,797 handwritten digits (8×8 pixels, so 64 columns), 10 components keep 74% of the variation, and just 2 are enough to see the digits form groups.

Two cautions: standardise first, or the column with the biggest units takes over, and remember each component is a blend of the original columns, so it's harder to explain.

The digits are scikit-learn's real dataset; every figure is computed and cross-checked against scikit-learn.

#MachineLearning #DataScience #PCA #DimensionalityReduction #Apprenticeships
