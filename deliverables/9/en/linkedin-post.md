Why miles drown out years.

Ask which used car is most like another, by mileage and age, and in raw units mileage wins every time: a gap of a thousand miles counts a thousand times more than a year. In the video, the 'nearest' car has almost the same mileage, but is six years older.

Standardise each column (subtract its mean, divide by its standard deviation) and age finally counts: the nearest car changes. It helps training too: on the same data, gradient descent needs 5 steps instead of 88.

Min-max scaling is the other common option, but one extreme value, like a 310,000-mile taxi, squashes everything else.

K-means, nearest neighbours, PCA and neural networks need scaling; decision trees and random forests don't. And fit the scaler on training data only.

The cars are simulated for teaching; every number is computed and cross-checked against scikit-learn.

#MachineLearning #DataScience #FeatureEngineering #DataPreparation #Apprenticeships
