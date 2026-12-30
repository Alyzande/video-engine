# Curriculum: 60 explainer videos (English first)

Status: ✅ approved or posted · 🟡 made, awaiting review · 🛠 building · 📝 script with Alyzande for review · ○ not started.
★ = mostly reuses components that already exist.

**Progress (English):** 60 of 60 made · 4 posted · 4 scheduled on LinkedIn · 1 approved · 51 awaiting review (posting dates: [deliverables/SCHEDULE.md](../deliverables/SCHEDULE.md)). **French, German, Russian:** 16 of 60 made in each (videos 1–16; 1f, 1g, 2f, 2g and 3f scheduled on LinkedIn, the rest awaiting review); next: videos 17–19; process in [LOCALISATION.md](LOCALISATION.md).

## Pipeline
Batches of three, mixed across areas so LinkedIn followers see variety. While Alyzande reviews the scripts for batch N+1, batch N is built:

| Batch | Videos | Status |
|---|---|---|
| 1 | K-means | ✅ posted (1) · fr and de scheduled, ru awaiting review |
| 2 | Linear regression · Gradient descent · Precision and recall | 🟡 posted (2, 3) · awaiting review (4) · fr and de scheduled (2), fr scheduled (3), the rest awaiting review · [batch-02-draft.md](scripts/batch-02-draft.md) |
| 3 | Decision trees · Train/test splits and data leakage · PCA | 🟡 awaiting review (5, 6, 7) · fr/de/ru made, awaiting review · [batch-03-draft.md](scripts/batch-03-draft.md) |
| 4 | Logistic regression · Feature scaling · Overfitting and the bias–variance trade-off | 🟡 awaiting review (8, 9, 10) · fr/de/ru made, awaiting review · [batch-04-draft.md](scripts/batch-04-draft.md) |
| 5 | k-nearest neighbours · Random forests · Cross-validation | 🟡 awaiting review (11, 12, 13) · fr/de/ru made, awaiting review · [batch-05-draft.md](scripts/batch-05-draft.md) |
| 6 | Confusion matrix · Gradient boosting · The neuron and activation functions | 🟡 awaiting review (14, 15, 16) · fr/de/ru made, awaiting review · [batch-06-draft.md](scripts/batch-06-draft.md) |
| 7 | Support vector machines · Missing data · Backpropagation | 🟡 awaiting review (17, 18, 19) · [batch-07-draft.md](scripts/batch-07-draft.md) |
| 8 | Naive Bayes · Encoding categories · Optimisers: SGD, momentum, Adam | 🟡 awaiting review (20, 21, 22) · [batch-08-draft.md](scripts/batch-08-draft.md) |
| 9 | The normal distribution · ROC curves and AUC · Convolutional networks (CNNs) | 🟡 awaiting review (23, 24, 25) · [batch-09-draft.md](scripts/batch-09-draft.md) |
| 10 | Imbalanced classes · Attention and transformers (with embeddings) · Correlation vs causation | 🟡 scheduled (27) · awaiting review (26, 28) · [batch-10-draft.md](scripts/batch-10-draft.md) |
| 11 | Regularisation · Hypothesis tests and p-values · Tokenisation | 🟡 awaiting review (29, 30, 31) · [batch-11-draft.md](scripts/batch-11-draft.md) |
| 12 | Time series forecasting · Monitoring and data drift · How LLMs generate text | 🟡 awaiting review (32, 33, 34) · [batch-12-draft.md](scripts/batch-12-draft.md) |
| 13 | Regression metrics · DBSCAN · Retrieval-augmented generation (RAG) | 🟡 awaiting review (35, 36, 37) · [batch-13-draft.md](scripts/batch-13-draft.md) |
| 14 | Anomaly detection · A/B testing models · Bias and fairness | 🟡 awaiting review (38, 39, 40) · [batch-14-draft.md](scripts/batch-14-draft.md) |
| 15 | Outliers · Confidence intervals · Explainability: feature importance | 🟡 scheduled (42) · awaiting review (41, 43) · [batch-15-draft.md](scripts/batch-15-draft.md) |
| 16 | Loss functions · Vectors, dot products and distance · Probability and Bayes' theorem | 🟡 approved (44) · posted (45) · awaiting review (46) · [batch-16-draft.md](scripts/batch-16-draft.md) |
| 17 | Mean, median and spread · Sampling and the central limit theorem · Feature engineering | 🟡 awaiting review (47, 48, 49) · [batch-17-draft.md](scripts/batch-17-draft.md) |
| 18 | Matrices as transformations · Gradients, the intuition · Hierarchical clustering | 🟡 scheduled (50) · awaiting review (51, 52) · [batch-18-draft.md](scripts/batch-18-draft.md) |
| 19 | Fine-tuning vs prompting · ML pipelines, reproducibility and experiment tracking · Deploying models: batch vs real-time | 🟡 awaiting review (53, 54, 55) · [batch-19-draft.md](scripts/batch-19-draft.md) |
| 20 | UK GDPR and data protection for ML · Banking: card fraud detection · Wholesale: trade customers who stop ordering (churn) | 🟡 scheduled (56) · awaiting review (57, 58) · [batch-20-draft.md](scripts/batch-20-draft.md) |
| 21 | Fashion retail: store demand forecasting · Lending: credit scoring, accuracy vs fairness | 🟡 awaiting review (59, 60) · [batch-21-draft.md](scripts/batch-21-draft.md) |

Code-along versions (type 2) and the companion application series are scheduled separately once the explainer format is settled.

## Audience and publishing
- Level 7 ML engineer apprentices in England (plus their managers for the companion series). No need to mirror the apprenticeship standard's wording; learners can map topics themselves.
- **Hold publishing until several videos are ready**, so the LinkedIn series doesn't start with a lone post. Finished videos wait in `deliverables/`.

## Example register (keep a wide range of sectors and everyday settings)
| Video | Example | Sector / setting |
|---|---|---|
| K-means | shop customers: visits vs spend | Retail |
| Linear regression | flat size vs monthly rent | Housing |
| Gradient descent | same flats (continuity with linear regression) | Housing |
| Precision and recall | card payments (fraud); spam filter; screening for a common condition | Banking; email; health (light) |
| Decision trees | late parcel deliveries: distance and stops | Logistics |
| Data leakage | customer model, account-closed-date leak; time-based split | General |
| PCA | height vs arm span; handwritten digits (real, 64 columns); spend vs discount (scaling) | General |
| Logistic regression | football shots: distance (and angle) → goal; credit scoring card | Sport; lending |
| Feature scaling | used cars: mileage and age; nearest neighbour | Motoring |
| Overfitting | café ice-cream sales vs temperature | Hospitality |
| k-nearest neighbours | songs by tempo and energy: workout or chill playlist | Music streaming |
| Random forests | flight delays: departure hour, wind, airport busyness | Air travel |
| Cross-validation | gym members: renew or cancel; tuning k | Fitness |
| Confusion matrix | camera-trap photos: fox, badger, hedgehog, empty | Wildlife conservation |
| Gradient boosting | household daily electricity use vs temperature | Energy |
| The neuron | greenhouse vent: temperature and humidity | Farming |
| Support vector machines | motor bearings: vibration and temperature, healthy or failing | Manufacturing |
| Missing data | car insurance applications with blank income | Insurance |
| Backpropagation | online applications to a government service: will this one need a follow-up? | Civil service |
| Naive Bayes | broadband help-desk messages: billing or fault? | Telecoms |
| Encoding categories | job adverts: region, contract, seniority, job title → salary | Recruitment |
| Optimisers | water company: tomorrow's demand (the error landscape) | Water supply |
| The normal distribution | bakery loaf weights; counter waiting times (skewed) | Food production |
| ROC curves and AUC | charity winter appeal: which supporters to write to | Charity fundraising |
| CNNs | handwritten digits on archive record cards (real scikit-learn digits) | Archives and heritage |
| Imbalanced classes | rail track sections: which need an urgent inspection | Rail maintenance |
| Attention and transformers | repair requests to a housing association: which trade? | Social housing |
| Correlation vs causation | library branches: staff, visitors and complaints | Public libraries |
| Regularisation | building society: monthly savings deposits from economic indicators | Building society savings |
| Hypothesis tests and p-values | online plant shop: old vs new checkout page | Online shopping |
| Tokenisation | holiday cottage guest reviews (English and German) | Holiday lets |
| Time series forecasting | city bike hire: daily hires | Transport (bike hire) |
| Monitoring and data drift | food delivery app: delivery-time estimates | Food delivery |
| How LLMs generate text | garden centre plant-care chatbot | Horticulture |
| Regression metrics | removals firm: hours a house move takes | Home removals |
| DBSCAN | pothole reports on a county map | Local council highways |
| RAG | student handbook chatbot | Higher education |
| Anomaly detection | staff expense claims | Finance and audit |
| A/B testing models | podcast app recommendations | Audio streaming |
| Bias and fairness | brewery technician shortlisting (by age) | Food and drink manufacturing |
| Outliers | second-hand bike listings | Online marketplace |
| Confidence intervals | audience spending on the night | Theatre |
| Explainability | missed appointments | Vet practice |
| Loss functions | Valentine's Day bouquets | Florist |
| Vectors and distance | book recommendations | Independent bookshop |
| Bayes' theorem | a quality camera on the line | Chocolate maker |
| Mean, median and spread | house prices in a market town (+ real Land Registry figures) | Real estate |
| Sampling and the CLT | licence application processing times | Civil service |
| Feature engineering | which mortgage applications complete | Mortgage lender |
| Applications (main 60) | card fraud; wholesale churn; fashion demand; credit scoring | Banking; wholesale; retail; lending |

Avoid: heavy medical examples (e.g. cancer). Light diagnosis is fine.

**House prices in narration:** write round sums as "£200K" (read "two hundred K", not "two hundred thousand pounds"); the narration speller handles this. Applies from batch 18; finished videos are not redone.

**Real figures:** where a script uses real figures, take them from official statistics (ONS, HM Land Registry and similar) or BBC News reports, and credit the source in the LinkedIn post.

**Sectors for the remaining topics (from batch 17):** favour industry: financial services, insurance, asset management and investment, banks, TV and media companies, the civil service, councils, hospitals (operations, not diagnosis) and real estate. Proposed pairing, each confirmed in its batch draft:

| Topic | Proposed sector |
|---|---|
| Mean, median and spread | Real estate: house prices in a market town |
| Sampling and the central limit theorem | Civil service: how long licence applications take to process |
| Feature engineering | Mortgage lender: which applications complete |
| Matrices as transformations | Asset management: funds turned into exposures |
| Gradients, the intuition | TV company: tuning advert minutes and promo spend |
| Hierarchical clustering | Hospital: grouping outpatient clinics by booking patterns |
| Fine-tuning vs prompting | Media company: headlines in a house style |
| ML pipelines, reproducibility and experiment tracking | Insurance: a monthly motor pricing model |
| Deploying models: batch vs real-time | Investment platform: nightly reviews vs instant warnings |
| UK GDPR and data protection for ML | Council: a model to target household support |

**Scripts stand alone:** no references to other videos ("coming up in this series", "as we saw in…", "…again"). Viewers usually see a few scattered videos, not the series in order. Name an idea if it helps ("that's overfitting"), but don't point to another video. Applies from batch 6 onwards; finished videos are not redone.

## Topics

*Maths and statistics foundations (10)*
1. Mean, median and spread 🟡 (batch 17, video 47, awaiting review)
2. The normal distribution 🟡 (batch 9, video 23, awaiting review)
3. Probability and Bayes' theorem 🟡 (batch 16, video 46, awaiting review)
4. Correlation vs causation ★ 🟡 (batch 10, video 28, awaiting review)
5. Sampling and the central limit theorem 🟡 (batch 17, video 48, awaiting review)
6. Hypothesis tests and p-values 🟡 (batch 11, video 30, awaiting review)
7. Confidence intervals ✅ (batch 15, video 42, scheduled 19 January)
8. Vectors, dot products and distance ★ ✅ (batch 16, video 45, posted 24 December)
9. Matrices as transformations ✅ (batch 18, video 50, scheduled 26 January)
10. Gradients, the intuition 🟡 (batch 18, video 51, awaiting review)

*Preparing data (7)*
11. Train/test splits and data leakage 🟡 (batch 3, video 6, awaiting review)
12. Feature scaling ★ 🟡 (batch 4, video 9, awaiting review)
13. Missing data 🟡 (batch 7, video 18, awaiting review)
14. Encoding categories 🟡 (batch 8, video 21, awaiting review)
15. Outliers ★ 🟡 (batch 15, video 41, awaiting review)
16. Feature engineering 🟡 (batch 17, video 49, awaiting review)
17. Imbalanced classes 🟡 (batch 10, video 26, awaiting review)

*Supervised learning (13)*
18. Linear regression ★ ✅ (batch 2, video 2, posted)
19. Gradient descent ★ ✅ (batch 2, video 3, posted)
20. Logistic regression 🟡 (batch 4, video 8, awaiting review)
21. k-nearest neighbours ★ 🟡 (batch 5, video 11, awaiting review)
22. Decision trees 🟡 (batch 3, video 5, awaiting review)
23. Random forests 🟡 (batch 5, video 12, awaiting review)
24. Gradient boosting 🟡 (batch 6, video 15, awaiting review)
25. Support vector machines 🟡 (batch 7, video 17, awaiting review)
26. Naive Bayes 🟡 (batch 8, video 20, awaiting review)
27. Overfitting and the bias–variance trade-off ★ 🟡 (batch 4, video 10, awaiting review)
28. Regularisation 🟡 (batch 11, video 29, awaiting review)
29. Loss functions ★ ✅ (batch 16, video 44, approved)
30. Time series forecasting ★ 🟡 (batch 12, video 32, awaiting review)

*Evaluating models (5)*
31. Confusion matrix 🟡 (batch 6, video 14, awaiting review)
32. Precision, recall and F1 🟡 (batch 2, video 4, awaiting review)
33. ROC curves and AUC ★ 🟡 (batch 9, video 24, awaiting review)
34. Regression metrics: MAE, RMSE, R² ★ 🟡 (batch 13, video 35, awaiting review)
35. Cross-validation and tuning 🟡 (batch 5, video 13, awaiting review)

*Unsupervised learning (5)*
36. K-means ✅ (batch 1, video 1, posted)
37. Hierarchical clustering 🟡 (batch 18, video 52, awaiting review)
38. DBSCAN ★ 🟡 (batch 13, video 36, awaiting review)
39. PCA ★ 🟡 (batch 3, video 7, awaiting review)
40. Anomaly detection ★ 🟡 (batch 14, video 38, awaiting review)

*Deep learning (5, reduced from 8)*: five topics confirmed
41. The neuron, the perceptron and activation functions 🟡 (batch 6, video 16, awaiting review)
42. Backpropagation 🟡 (batch 7, video 19, awaiting review)
43. Optimisers: SGD, momentum, Adam ★ 🟡 (batch 8, video 22, awaiting review)
44. Convolutional networks (CNNs) 🟡 (batch 9, video 25, awaiting review)
45. Attention and transformers (with embeddings) ✅ (batch 10, video 27, scheduled 5 January)

*Language models (4)*
46. Tokenisation 🟡 (batch 11, video 31, awaiting review)
47. How LLMs generate text 🟡 (batch 12, video 34, awaiting review)
48. Retrieval-augmented generation (RAG) 🟡 (batch 13, video 37, awaiting review)
49. Fine-tuning vs prompting 🟡 (batch 19, video 53, awaiting review)

*ML engineering in production (4; experiment tracking folded into pipelines)*
50. ML pipelines, reproducibility and experiment tracking 🟡 (batch 19, video 54, awaiting review)
51. Deploying models: batch vs real-time 🟡 (batch 19, video 55, awaiting review)
52. Monitoring and data drift ★ 🟡 (batch 12, video 33, awaiting review)
53. A/B testing models ★ 🟡 (batch 14, video 39, awaiting review)

*Responsible AI (3)*
54. Bias and fairness 🟡 (batch 14, video 40, awaiting review)
55. Explainability: feature importance 🟡 (batch 15, video 43, awaiting review)
56. UK GDPR and data protection for ML ✅ (batch 20, video 56, scheduled 12 January)

*Applications in practice (4, sector-specific; "illustrative data" tag where figures could be read as real)*
57. Banking: card fraud detection 🟡 (batch 20, video 57, awaiting review)
58. Wholesale: which trade customers are about to stop ordering (churn) 🟡 (batch 20, video 58, awaiting review)
59. Fashion retail: store demand forecasting 🟡 (batch 21, video 59, awaiting review)
60. Lending: credit scoring, accuracy vs fairness 🟡 (batch 21, video 60, awaiting review)

## Companion series (outside the 60)
- Applications: manufacturing predictive maintenance; insurance claims email triage; NHS scan screening support; online grocery recommendations.
- Business value for less technical managers (e.g. "when should my shop start selling winter jumpers?"), each made after its matching explainer.
- Code-along (type 2) versions of selected topics.

