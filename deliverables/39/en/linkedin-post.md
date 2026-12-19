Better on paper. Better in practice?

A podcast app has a new recommendation model. On last month's data it scores better than the current one (0.21 → 0.24). But will people actually listen more?

→ Offline isn't enough: past data was shaped by the old model. People could only play what they were shown, so the history can't say whether the new model's picks would be played
→ Split at random: half the listeners keep the current model, half get the new one, over the same weeks. Randomise by listener, not by visit
→ Decide first: the main measure (minutes listened per listener per week), guardrails that mustn't get worse (cancellations, crashes, load time), and the length (4 weeks)
→ Don't peek and stop: each day's difference wobbles (day 3: +10.3 minutes, a big win; day 6: −1.2, a loss). In simulated tests with no real difference, checking daily and stopping at the first 'significant' day declared a win 14% of the time, against 5% when checked once at the end
→ The result: +3.2 minutes per listener per week (95% interval 0.5 to 5.8), against 85 for the current model. Guardrails held, so roll out gradually: 10%, 50%, 100%
→ Watch out: novelty (week one's lift, +6.1, was about twice the full-test figure) and many measures (check twenty, and one will look significant by chance). Pick the main measure in advance

Illustrative data: the app, the listeners and the test are simulated for this video.

#MachineLearning #ABTesting #Experimentation #MLOps #RecommenderSystems #MLEngineering #Apprenticeship
