# Batch 6: draft scripts for review

Three more explainers in English, in the same format as batches 4 and 5: about 1½–2 minutes each, read by the Google voice. *Italics* describe what's on screen; {curly brackets} are numbers the maths fills in. All data is made up for teaching unless marked.

New sectors this batch, to keep the range wide: wildlife conservation (camera traps), energy (household electricity use) and farming (a greenhouse).

---

## 1. Confusion matrix

**Category:** Evaluating models · **Thumbnail title:** "Which mistakes is your model making?" · **~270 words**

Picks up from precision and recall (video 4), which introduced the four cells for two classes. This one goes further: several classes, and why accuracy alone can mislead.

**Scene 1 · The question**

*A grid of camera-trap photos at night: fox, badger, hedgehog, and many empty frames.*

1. A wildlife charity's camera traps take thousands of photos a night. A model labels each one: fox, badger, hedgehog, or empty.
2. It's {accuracy} accurate. Sounds great. But which mistakes is it making?

**Scene 2 · Building the matrix**

*Photos drop one by one into a 4 × 4 grid: rows are the true animal, columns are the model's guess. Counts build up in each cell.*

3. A confusion matrix sorts every prediction into a grid. Each row is the true answer, each column is the model's guess.
4. Correct answers land on the diagonal. Everything off the diagonal is a mistake.

**Scene 3 · Reading the mistakes**

*One off-diagonal cell lights up: {badgerAsHedgehog} badgers labelled as hedgehogs. Then a row lights up for one animal's recall.*

5. Now you can see exactly which mix-ups happen. {badgerAsHedgehog} badgers were called hedgehogs: both are small, low and grey at night.
6. Read along a row for recall: of all the real badgers, only {badgerRecall} were found.
7. Read down a column for precision: of everything called a hedgehog, {hedgehogPrecision} really were.

**Scene 4 · The accuracy trap**

*A bar shows the share of empty frames: {emptyShare}. A second, lazy model that always answers "empty" appears beside it, with its accuracy.*

8. Here's the trap. {emptyShare} of the photos are empty.
9. A useless model that always says "empty" scores {lazyAccuracy} accurate, and never finds a single animal.

**Scene 5 · The lazy model's matrix**

*The lazy model's matrix: one full column, every other cell zero; recall for every animal is 0%.*

10. Its confusion matrix gives it away: one full column, and zero recall for every animal.
11. So when one class dominates, look at the matrix, not just the accuracy.

**Scene 6 · Normalising**

*The counts switch to percentages of each row, so rare animals are as easy to read as common ones.*

12. With rare classes, show each row as percentages. Then a rare animal's mistakes are as easy to see as a common one's.

**Scene 7 · In practice**

*Two cards: "Which errors cost most?" (missing a rare species vs a false alarm); "Where to improve" (more badger photos).*

13. The matrix tells you where to improve: here, more night-time photos of badgers and hedgehogs.
14. And it lets you weigh mistakes by their cost, as we did in precision and recall.

**Scene 8 · Recap**

*Summary card.*

15. Recap: rows are the truth, columns are the guesses, the diagonal is correct, and accuracy can hide a useless model.
16. Follow for more machine learning, visualised.

---

## 2. Gradient boosting

**Category:** Supervised learning · **Thumbnail title:** "Each tree fixes the last one's mistakes" · **~280 words**

**Scene 1 · The question**

*Daily electricity use of a household (kWh) plotted against outside temperature: high on cold days, lowest in mild weather, rising a little on hot days.*

1. Here's a household's daily electricity use over {n} days, against the outside temperature.
2. Can we predict tomorrow's use from the weather forecast?

**Scene 2 · Start simple**

*A flat line at the average; each day shows a vertical gap to the line: its error, or residual.*

3. Gradient boosting starts with the simplest guess: the average, {mean} kilowatt-hours, every day.
4. Then it looks at the errors: how far each day is from that guess.

**Scene 3 · A tree for the errors**

*A small tree (one or two splits) is fitted to the errors, not to the usage. Its steps appear as a staircase on the residual chart.*

5. The next model is a small decision tree, trained to predict those errors.
6. It learns, for example, that cold days use more than the average.

**Scene 4 · Add a little**

*The prediction line moves a fraction of the way towards the tree's correction ({learningRate} of it). The errors shrink.*

7. We add a small part of that tree's answer to the prediction. This fraction is called the learning rate.
8. Small steps are safer: no single tree gets to dominate.

**Scene 5 · Repeat**

*Rounds 1, 2, 3 … {nShow}: each new tree targets the errors that remain; the prediction curve bends to fit the data. A counter shows the training error falling.*

9. Then repeat. Each new tree learns the errors that are left, and the curve fits better and better.
10. After {nTrees} trees, the average error falls from {errStart} to {errEnd} kilowatt-hours.

**Scene 6 · When to stop**

*Error on training days keeps falling; error on new days falls, then flattens and starts to rise. The best number of trees is marked.*

11. Keep going too long and it starts fitting noise. That's overfitting.
12. So we watch the error on validation data, and stop when it stops improving. This is called early stopping.

**Scene 7 · Boosting vs a forest**

*Left: a random forest, many trees grown side by side and averaged. Right: boosting, small trees in a chain, each one correcting the last.*

13. A random forest grows its trees independently and averages them. Boosting grows them one after another, each fixing the last one's mistakes.

**Scene 8 · In practice**

*Cards: XGBoost, LightGBM, CatBoost; "tables of data: prices, risk, demand".*

14. Libraries like XGBoost and LightGBM make it fast, and it's often the strongest model for tables of data.

**Scene 9 · Recap**

*Summary card.*

15. Recap: start with the average, fit a small tree to the errors, add a little of it, repeat, and stop before it overfits.
16. Follow for more machine learning, visualised.

---

## 3. The neuron and activation functions

**Category:** Deep learning · **Thumbnail title:** "The building block of neural networks" · **~280 words**

**Scene 1 · The question**

*A greenhouse with a roof vent. Readings over many hours: temperature and humidity, each marked "vent opened" or "vent closed" by the grower.*

1. A grower opens the greenhouse vents when it gets too warm or too humid. Here are {n} hours of their decisions.
2. Can one artificial neuron learn when to open the vents?

**Scene 2 · Inside a neuron**

*A diagram: two inputs (temperature, humidity) flow along arrows labelled with weights into a circle; a bias is added; the sum goes through a function to give an output.*

3. A neuron takes its inputs, multiplies each by a weight, adds them up, and adds a bias.
4. The weights say how much each input matters. The bias shifts the point where it switches on.

**Scene 3 · The activation function**

*The weighted sum passes through a step: below zero gives 0 (closed), above zero gives 1 (open).*

5. The sum then goes through an activation function. The simplest is a step: below zero, keep the vents closed; above zero, open them.
6. This is a perceptron, one of the first neural network ideas, from the 1950s.

**Scene 4 · What it draws**

*The greenhouse data on a plot of temperature against humidity; the neuron's decision appears as a straight line, open on one side, closed on the other.*

7. On a chart, a single neuron draws a straight line. Open on one side, closed on the other.

**Scene 5 · Learning**

*Each time it gets an hour wrong, the line nudges towards the right answer. A mistake counter falls to {mistakesEnd}.*

8. It learns from mistakes. Each time it gets an hour wrong, it nudges the weights, and the line moves.
9. After {epochs} passes through the data, it gets {accuracy} of the hours right.

**Scene 6 · Smoother activations**

*Three curves side by side: step, sigmoid (S-curve), ReLU (flat, then a straight ramp).*

10. Modern networks use smoother activation functions. The sigmoid gives a probability; a sigmoid neuron is exactly logistic regression.
11. ReLU, which keeps positive values and zeroes the rest, is the most common inside today's networks.

**Scene 7 · One line is not enough**

*New data where vents open when it's warm or humid, but not both: no single straight line separates the two groups. Two neurons draw two lines; a third combines them.*

12. But one neuron can only draw one straight line. Some patterns need more.
13. Connect neurons in layers, and the lines combine into curves and regions. That's a neural network.

**Scene 8 · Recap**

*Summary card.*

14. Recap: weigh the inputs, add a bias, pass it through an activation function. Stack neurons in layers for harder problems.
15. Follow for more machine learning, visualised.

---

## Questions for you

1. **Examples:** camera traps (confusion matrix), household electricity (gradient boosting) and a greenhouse vent (the neuron). Happy with these sectors?
2. **Confusion matrix:** five classes (four animals plus "empty"). Is a 5 × 5 grid too busy on a phone, or should I drop to four classes (three animals plus empty)?
3. **Gradient boosting, line 14:** it names XGBoost, LightGBM and CatBoost. Fine to name tools, or keep it tool-neutral?
4. **The neuron, scene 7:** the "warm or humid, but not both" pattern is the classic XOR problem. Keep this scene, or save it for the backpropagation video?
5. **The neuron, line 15:** it trails the next deep learning video ("Next in the series"). OK to trail, given the posting order is still mixed across areas?
6. **Batch 7 proposal:** support vector machines, missing data, and backpropagation. OK?

## Decisions (review)

1. Sectors approved: camera traps, household electricity, greenhouse vent.
2. Confusion matrix: four classes (fox, badger, hedgehog, empty), a 4 × 4 grid.
3. Gradient boosting: name the tools (XGBoost, LightGBM, CatBoost).
4. The neuron: keep the XOR scene.
5. No references to other videos in the series ("later", "as we saw", "again"): viewers usually see a few scattered videos. The neuron's trailer line is removed; gradient boosting says "That's overfitting." Applies to new videos only; finished videos are not redone.
6. Batch 7 approved: support vector machines, missing data, backpropagation.
