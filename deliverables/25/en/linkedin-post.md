How a network learns to see.

An archive is digitising handwritten record cards. Each digit is a tiny 8×8 scan: 64 pixels. Can a network read them?

→ A plain network flattens the image into one long row of numbers. Pixels that were neighbours end up far apart, and moving the digit one pixel changes most of the inputs
→ A convolutional network slides a small filter (a 3×3 grid of weights) across the image. At each position it multiplies and adds; where the patch matches the filter's pattern, such as a vertical edge, the output lights up
→ The network learns its own filters (8 in the first layer here), and each one is reused across the whole image, so a pattern is found wherever it appears
→ Pooling keeps the strongest response in each small block; later layers combine edges into strokes, loops and whole digits
→ Result on 540 digits neither network had seen: the CNN gets 98.5% right with 2,698 weights; a plain network with 4,970 weights also gets 98.5%
→ Move every test digit one pixel: the plain network falls to 47%, the CNN to 66%. Better, not immune: in practice, teams also train on shifted and cropped copies
→ In practice, start from a network pretrained on millions of images and fine-tune it

Real data, illustrative setting: scikit-learn's handwritten digits (1,797 scans, 8×8 pixels), each placed on a blank 12×12 card. The CNN (two 3×3 convolution layers with max pooling) was written and trained in NumPy for this video; the plain network is scikit-learn's MLPClassifier.

#DeepLearning #ComputerVision #MachineLearning #Archives #MLEngineering #Apprenticeship
