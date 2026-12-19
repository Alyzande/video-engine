# Batch 13: draft scripts for review

Three more explainers in English, in the same format as before: about 1½–2 minutes each, read by the Google voice. *Italics* describe what's on screen; {curly brackets} are numbers the maths fills in. All data is made up for teaching unless marked.

Each script stands alone: no references to other videos in the series.

This batch mixes an evaluation topic, an unsupervised topic and a language-model topic. All three are new: none is on the curriculum's list as started. Two are priority (★) topics.

New sectors this batch, to keep the range wide: a home removals firm (how long a move takes), a county council's highways team (pothole reports) and a university's student services (a handbook chatbot).

---

## 1. Regression metrics: MAE, RMSE, R² ★

**Category:** Evaluating models · **Thumbnail title:** "How wrong is wrong?" · **~330 words**

**Scene 1 · The question**

*A removals van. A job card: "3-bed house, 14 miles, piano → estimate {exampleHours} hours". Two models' estimates for the same set of past jobs.*

1. A removals firm predicts how many hours each house move will take, so it can quote a price and plan its crews. It has two models. Which one is better? You need a single number for how wrong each one is.

**Scene 2 · Errors**

*Predicted vs actual hours for past jobs: dots around a diagonal line. Each error drawn as a vertical stick, some above, some below.*

2. Start with the errors: actual hours minus predicted, for every job. Some are too high, some too low. Just averaging them is no use: they cancel out, and the average is close to zero.

**Scene 3 · MAE**

*The sticks flip to all point the same way and line up; their average length is marked.*

3. So ignore the sign. The mean absolute error, or MAE, is the average size of the errors. Model A is out by {maeA} hours on average. It's in the same units as the thing you're predicting, so it's easy to explain.

**Scene 4 · RMSE**

*Each stick becomes a square; one huge square from a single bad job dominates. Square root brings the total back to hours.*

4. The root mean squared error, or RMSE, squares each error before averaging, then takes the square root. Squaring makes big misses count much more. Model B is usually closer, with an MAE of {maeB}, but a few jobs ran hours over, so its RMSE is {rmseB}, against {rmseA} for model A.

**Scene 5 · Percentages and R²**

*Each error as a percentage of the job's length: a 1-hour miss on a 2-hour job is 50%, on a 12-hour job about 8%. Then: always guessing the average job length, with its spread of errors, beside the model's much smaller errors. A bar fills to {r2A}.*

5. Managers often want a percentage. The mean absolute percentage error, or MAPE, is the average miss as a share of the actual: model A is out by {mapeA}. But small jobs weigh heavily: an hour over on a two-hour job counts as fifty percent.

6. R squared compares the model with always guessing the average. It's the share of the variation the model explains: one is perfect, zero is no better than the average. Model A scores {r2A}.

**Scene 6 · Pick by cost**

*A scoreboard of all four measures for both models: MAE and MAPE favour B, RMSE favours A. A crew working into overtime, highlighted.*

7. So which model wins? It depends on what a miss costs. Here, overruns mean overtime and late keys, so big misses hurt most. The firm picks model A, the one with the lower RMSE.

**Scene 7 · Watch out**

*R² high while errors for big houses are all on one side (a residual plot fanning out). Then a baseline line: "always 6 hours".*

8. Watch out: R squared can look impressive just because jobs vary a lot. Always report the error in real units, compare with a simple baseline, and plot the errors, in case the model keeps underestimating the big moves.

**Scene 8 · Recap**

9. Recap: MAE is the average miss, RMSE punishes big misses, MAPE gives a percentage, and R squared compares with guessing the average. Choose by what a miss costs, and look at the errors.
10. Follow for more machine learning, visualised.

---

## 2. DBSCAN ★

**Category:** Unsupervised learning · **Thumbnail title:** "Find the crowds, ignore the strays" · **~300 words**

**Scene 1 · The question**

*A county map with {nReports} pothole reports pinned on it: dense streaks along some roads, scattered single pins elsewhere.*

1. A council's highways team gets {nReports} pothole reports a season, pinned on a map. It wants to find the hotspots, so crews can fix whole stretches of road, rather than chase one-off reports.

**Scene 2 · Why not k-means**

*K-means on the same map: round clusters cutting across roads, every stray pin forced into a cluster.*

2. K-means isn't a good fit here. You have to choose the number of clusters up front, it puts every report into a cluster, even the lonely ones, and it likes round blobs, while hotspots follow roads.

**Scene 3 · Density**

*One report with a circle of radius {eps} metres around it; {minPts} or more neighbours inside, so it lights up as a core point.*

3. DBSCAN looks for crowded places instead. It has two settings: a radius, and a minimum number of neighbours. A report with at least {minPts} others within {eps} metres is a core point: it's in a crowd.

**Scene 4 · Growing clusters**

*Core points that are within the radius of each other link up; clusters grow along the roads. Edge points join; isolated pins turn grey.*

4. Core points that are close together link up into one cluster, and reports near a core point join it, so clusters can take any shape, like a stretch of road. Reports that are near no crowd are labelled noise.

**Scene 5 · Choosing the settings**

*A slider on the radius: too small, nearly everything is grey noise; too big, half the county merges. A k-distance plot with its elbow.*

5. The settings matter. Too small a radius and almost everything is noise. Too big and neighbouring hotspots merge into one. A k-distance plot, the distance to each report's nearest neighbours in order, shows a bend that's a good place to start.

**Scene 6 · The result**

*{nClusters} coloured hotspots ranked by size; {noisePct} of reports grey. A crew icon heads to the biggest.*

6. Here, DBSCAN finds {nClusters} hotspots, and flags {noisePct} of reports as one-offs. The biggest hotspot, {bigSize} reports along one road, goes to the top of the list.

**Scene 7 · Watch out**

*A dense town centre and sparse countryside: one radius finds the town but misses a rural cluster, or merges the town into one blob.*

7. Watch out: one radius has to suit the whole map. Where density varies, like a busy town and quiet lanes, a single setting can't fit both. Variants like HDBSCAN handle that. And scale your features, so distance means the same in every direction.

**Scene 8 · Recap**

8. Recap: DBSCAN finds crowded regions of any shape, using a radius and a minimum number of neighbours, and labels the strays as noise. No need to choose the number of clusters, but choose the radius with care.
9. Follow for more machine learning, visualised.

---

## 3. Retrieval-augmented generation (RAG)

**Category:** Language models · **Thumbnail title:** "Look it up, then answer" · **~310 words**

**Scene 1 · The question**

*A university student services chat. Student: "How many days before an exam can I ask to defer it?" A plain chatbot replies with a fluent, made-up rule.*

1. A university adds a chatbot to answer students' questions. Ask it how late you can ask to defer an exam, and a plain language model will guess. It's never seen this university's rules, but it answers fluently anyway.

**Scene 2 · The idea**

*Question → search the student handbook → top passages → the model → an answer with a source link.*

2. Retrieval-augmented generation, or RAG, fixes that. Before answering, the system looks up the relevant passages in the university's own handbook and gives them to the model along with the question.

**Scene 3 · Preparing the documents**

*The handbook is cut into {nChunks} chunks. Each chunk becomes a dot on a map of meaning; similar topics sit close together.*

3. First, split the handbook into chunks, a paragraph or so each, and turn each chunk into a vector, called an embedding, that captures what it's about. Chunks on similar topics end up close together.

**Scene 4 · Retrieving**

*The question becomes a dot too. The nearest chunks light up with similarity scores: {s1}, {s2}, {s3}. The top one: "Requests to defer an exam must be made at least {deferDays} working days before…"*

4. When a question comes in, turn it into a vector the same way, and find the chunks closest to it. Here, the best match, with a similarity of {s1}, is the section on deferring exams.

**Scene 5 · Generating**

*The prompt assembled: instructions ("Answer only from these passages. Cite the section."), the top chunks, the question. The answer appears with "Source: section {section}".*

5. Then the model gets the question, the top chunks, and an instruction: answer only from these passages, and say which section you used. Now the answer is the university's actual rule, with a source the student can check.

**Scene 6 · Why it helps**

*Three cards: "Up to date" (edit the handbook, not the model), "Your own documents" (private, never in training), "Checkable" (a citation).*

6. RAG keeps answers up to date: change the handbook, and the next answer changes, with no retraining. It works on private documents the model never saw in training. And every answer can point to its source.

**Scene 7 · Watch out**

*A question the retriever gets wrong: "resit fees" pulls back the "library fines" chunk, and the answer is confidently wrong. Then a test table: known questions → did the right chunk come back?*

7. Watch out: if retrieval brings back the wrong passage, the answer will be wrong, just as confidently. Test retrieval on its own with questions you know the answers to, and let the system say "I couldn't find that" when nothing relevant comes back.

**Scene 8 · Recap**

8. Recap: RAG looks up relevant passages, then answers from them. Embed the documents, find the closest chunks, answer with sources, and test the retrieval.
9. Follow for more machine learning, visualised.

---

## Decisions (review)

1. Topics approved: regression metrics, DBSCAN, retrieval-augmented generation (RAG).
2. Sectors approved: a home removals firm, a county council's highways team, a university's student services.
3. RAG: keep it illustrative (no real retrieval computed).
4. Regression metrics: include MAPE (added to scene 5).
5. DBSCAN: show k-means on the same map first (scene 2).

## Original questions

1. **Topics:** regression metrics, DBSCAN and retrieval-augmented generation (RAG). They mix evaluation, unsupervised learning and language models. Happy with these, or swap any? Other topics still to come include loss functions, outliers, anomaly detection, vectors and dot products, A/B testing models, and bias and fairness.
2. **Sectors:** a home removals firm, a county council's highways team (pothole reports) and a university's student services. Happy with these?
3. **RAG:** I can make the retrieval real. I'd write a short made-up student handbook, cut it into chunks, embed them (a simple method that runs here, not a big embedding model) and compute the real similarity scores and the real top matches, including a real retrieval failure if one turns up. The model's written answers would be shown for illustration, since there's no full language model here. Or keep everything illustrative. Which?
4. **Regression metrics:** keep it to MAE, RMSE and R², or also mention MAPE (the average percentage error), which managers often ask for?
5. **DBSCAN:** show k-means on the same map first (scene 2), to show why it's a poor fit for hotspots? Or go straight to DBSCAN and give that time to the settings?
