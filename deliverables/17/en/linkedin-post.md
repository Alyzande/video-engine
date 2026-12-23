Lots of lines separate two groups. Which one is best?

A support vector machine picks the one with the widest gap either side: the widest street you can draw between the classes. Here, 60 readings from a factory's motors, vibration against temperature, healthy or failing:

→ The gap either side of the line is the margin
→ Only the points on the edge of the street decide where it goes. These are the support vectors: 3 of the 60 readings. Move any other point and nothing changes
→ Real data overlaps, so a setting called C decides how strict to be. Here C = 100 gives a narrow street with 6 readings inside it; C = 0.1 gives a street about 4× wider with 39 inside. Choose C with cross-validation
→ When the failing readings surround the healthy ones, no straight line works (the best gets 72%). Lift each point by its distance from the centre and a flat cut separates them. Back on the chart, that's a circle. That's the idea behind the kernel trick; the RBF kernel is the most common choice

Scale your features first: the margin is measured in distances. SVMs shine on small and medium data sets but get slow on millions of rows.

Illustrative data. Fitted with scikit-learn's SVC.

#MachineLearning #DataScience #SVM #PredictiveMaintenance #MLEngineering #Apprenticeship
