How does a neural network learn from its mistakes?

A government service wants to spot online applications that will need a follow-up, so staff can help sooner. A small network looks at two things: minutes spent on the form and how many answers were changed. It starts with 9 weights, all set at random.

→ Forward pass: one application flows through the network. It predicts 0.28, but this application did need a follow-up
→ The loss measures how wrong that is: 1.26
→ Backward pass: starting at the output, each layer passes the blame back to the layer before, multiplied by its own local slope. That's the chain rule, and it gives every weight's gradient
→ Update: every weight takes a small step that lowers the loss. Run the same application again and the prediction rises from 0.28 to 0.49
→ Repeat for all 400 applications, many times over: the loss falls from 0.68 to 0.42

One backward pass gives the gradient for every weight for about the cost of a forward pass. That's what makes networks with billions of weights trainable, and libraries like PyTorch and TensorFlow do it automatically.

Illustrative data. Gradients checked numerically; training cross-checked with scikit-learn.

#MachineLearning #DeepLearning #NeuralNetworks #PublicSector #MLEngineering #Apprenticeship
