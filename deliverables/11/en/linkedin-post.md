Tell me who your neighbours are, and I'll tell you which playlist you belong in.

k-nearest neighbours is the simplest classifier there is. To place a new song in a "workout" or "chill" playlist, find the 5 songs most like it, by tempo and energy, and let them vote. In the video, 4 of the 5 are workout songs. There's no training step: the model just remembers every example.

Three things to get right:
• Scale the features. In raw units, tempo (60 to 180 bpm) swamps energy (0 to 1), the neighbours become the wrong songs, and the vote flips to chill.
• Choose k. With k = 1 the border is jagged and wraps around single odd songs (overfitting); with a very large k it's too smooth (underfitting). Choose it with cross-validation.
• Mind the cost. Every prediction measures the distance to every stored example.

It predicts numbers too: average the neighbours' star ratings.

The songs are simulated for teaching; every number is computed and cross-checked against scikit-learn.

#MachineLearning #DataScience #KNN #SupervisedLearning #Apprenticeships
