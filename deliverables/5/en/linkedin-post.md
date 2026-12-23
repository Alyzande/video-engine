How a decision tree decides, visualised.

A tree asks one yes-or-no question at a time, choosing the cut that leaves each side as pure as possible (lowest Gini impurity), then repeats on each side.

In the video, 120 parcel deliveries: long routes with many stops are likely to be late. Grow the tree without limits and it scores 100% on its training data but only 78% on new deliveries. Limited to depth 2, it scores 87%.

Every tree in the video is grown with scikit-learn, so you can reproduce it.

#MachineLearning #DataScience #DecisionTrees #Overfitting #Apprenticeships
