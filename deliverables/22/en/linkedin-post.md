Same model, smarter steps.

A water company trains a model to predict tomorrow's demand. Training means finding the weights with the lowest error: the bottom of a valley. The optimiser decides how to step downhill.

→ Gradient descent: measure the slope, step downhill. The step size is the learning rate
→ Stochastic gradient descent (SGD): measure the slope on a small random batch (32 days instead of all 730). Noisier steps, but much cheaper
→ In a long, narrow valley, SGD zigzags from side to side and crawls along the floor. A bigger learning rate makes the zigzag worse
→ Momentum: each step keeps some of the previous direction. The side-to-side moves cancel out and the move along the valley builds up speed
→ Adam: momentum plus a step size for every weight, based on how big its recent slopes have been

From the same start, on the same batches, after 60 steps: SGD 2.9, momentum 2.4, Adam 1.6 megalitres a day of error (best possible 1.6).

Start with Adam, but still tune the learning rate. Some teams switch to SGD with momentum when it generalises better. This valley was chosen to show the differences clearly: real results vary from problem to problem.

Illustrative data. Update rules match scikit-learn's SGD and Adam optimisers.

#MachineLearning #DeepLearning #Optimisation #Adam #WaterIndustry #MLEngineering #Apprenticeship
