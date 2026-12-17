# Narration script: ml.data.encode (en)

Estimated length **117.2 s** (target 70–130 s) · 272 spoken words · timings are estimates until audio is recorded.

Spoken text is shown first; if the on-screen caption differs it is shown underneath.

## 1. Encoding categories  _(hook, 0.0–15.0 s)_

- **0.3 s** · A recruitment agency wants to predict the salary for 3,000 job adverts. Most of the columns are words, not numbers: region, contract type, seniority.
- **10.2 s** · Models need numbers. How do we turn categories into numbers?

## 2. Just number them?  _(definition, 15.0–35.2 s)_

- **15.3 s** · The quick fix is to number them: North East is 1, London is 2, and so on.
- **22.1 s** · But now the model thinks London sits between the North East and the North West, and that the South West is "bigger" than Wales. The numbers invent an order that isn't there.

## 3. When order is real  _(principle, 35.2–45.8 s)_

- **35.4 s** · Numbering is fine when the order is real. Junior, mid and senior can be 1, 2 and 3. This is called ordinal encoding.

## 4. One column per region  _(mechanism, 45.8–64.3 s)_

- **46.1 s** · For categories with no order, give each one its own column: 1 if the advert is in that region, 0 if not. This is one-hot encoding.
- **56.3 s** · Now no region is "bigger" than another, and the model learns a separate effect for each one.

## 5. Too many categories  _(configuration, 64.3–79.3 s)_

- **64.6 s** · But job title has 119 different values. One-hot would add 119 columns, and rare titles have too few adverts to learn from.
- **73.4 s** · One option is target encoding: replace each title with the average salary for that title.

## 6. Training data only  _(limitations, 79.3–91.8 s)_

- **79.5 s** · Work out those averages from training data only, or the column leaks the answer. And pull rare titles towards the overall average: two adverts are not enough to trust.

## 7. Never seen before  _(application, 91.8–101.7 s)_

- **92.1 s** · And plan for categories you've never seen: a new job title next month needs a sensible default, such as the overall average.

## 8. Encoding in short  _(summary, 101.7–117.2 s)_

- **102.0 s** · Recap: number categories only when the order is real, one-hot encode the rest, use target encoding for many categories, fit it on training data, and plan for new ones.
- **113.5 s** · Follow for more machine learning, visualised.

## Automated checks

- ✓ no issues
