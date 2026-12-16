# Narration script: ml.supervised.svm (en)

Estimated length **117.6 s** (target 70–130 s) · 275 spoken words · timings are estimates until audio is recorded.

Spoken text is shown first; if the on-screen caption differs it is shown underneath.

## 1. Support vector machines  _(hook, 0.0–12.8 s)_

- **0.3 s** · A factory monitors its motors. Here are 60 readings of vibration and temperature, marked healthy or failing.
- **7.1 s** · Lots of straight lines separate the two groups. Which one is best?

## 2. The widest street  _(definition, 12.8–34.6 s)_

- **13.1 s** · A support vector machine picks the line with the widest gap on either side. This gap is called the margin.
- **20.8 s** · Think of it as the widest street you can draw between the two groups. A wide street leaves room. New readings can land a little off and still fall on the right side.

## 3. Only the edges matter  _(principle, 34.6–48.2 s)_

- **34.9 s** · Only the points on the edge of the street decide where it goes. These are the support vectors, 3 of the 60 readings.
- **43.9 s** · Move any other point, and nothing changes.

## 4. How strict to be  _(configuration, 48.2–69.4 s)_

- **48.4 s** · Real data overlaps, so the street is allowed to have a few points inside it. A setting called C decides how strict to be.
- **57.6 s** · A high C gives a narrow street with few training mistakes, and can overfit. A low C gives a wider, more forgiving street. Choose C with cross-validation.

## 5. The kernel trick  _(mechanism, 69.4–90.3 s)_

- **69.7 s** · Sometimes no straight line works: here the failing readings surround the healthy ones.
- **74.8 s** · The kernel trick lets the model work as if the data had an extra dimension. Up there, a flat cut separates the groups. Down here, it becomes a curve. The most common choice is the RBF kernel.

## 6. Support vector machines in practice  _(application, 90.3–102.6 s)_

- **90.6 s** · Scale your features first, because the margin is measured in distances.
- **95.0 s** · Support vector machines shine on small and medium data sets, but get slow on millions of rows.

## 7. Support vector machines in short  _(summary, 102.6–117.6 s)_

- **102.8 s** · Recap: find the widest street between the classes, let the support vectors set it, tune C for how strict to be, and use a kernel for curved boundaries.
- **113.8 s** · Follow for more machine learning, visualised.

## Automated checks

- ✓ no issues
