The building block of neural networks is surprisingly simple.

One artificial neuron, learning when a grower opens the greenhouse vents from 120 hours of temperature and humidity:

→ Multiply each input by a weight and add them up
→ Add a bias, which shifts the point where it switches on
→ Pass the sum through an activation function. The simplest is a step: below zero, closed; above zero, open
→ On a chart, that's a straight line: open on one side, closed on the other
→ It learns from mistakes: each wrong hour nudges the weights and the line moves

After 10 passes through the data it gets 97% of the hours right. This is the perceptron, from 1958.

Modern networks use smoother activations: the sigmoid (a sigmoid neuron is exactly logistic regression) and ReLU, the most common inside today's networks.

But one neuron can only draw one straight line. When the vents open if it's warm or humid but not both, the best single line gets 75% right. Three neurons in two layers get 99%. That's a neural network.

Illustrative data. Cross-checked with scikit-learn's Perceptron.

#MachineLearning #DeepLearning #NeuralNetworks #DataScience #MLEngineering #Apprenticeship
