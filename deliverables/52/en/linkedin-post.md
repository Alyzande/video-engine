Families of clinics

A hospital's operations team wants to group its 24 outpatient clinics by how they're booked: how far ahead, how many appointments are missed, how many are by phone or video, how many are follow-ups. Similar clinics could share booking rules.

→ Hierarchical clustering starts with every clinic on its own, merges the two most similar, and repeats until everything is one group
→ The result is a family tree, a dendrogram: the height of each join shows how different the two groups were
→ Cut the tree at a height to get groups. No need to pick the number of groups in advance
→ Here, three families: planned ahead (74 days, 5% missed), short notice (16% missed) and virtual follow-ups (67% by phone or video). Each could get its own reminder and booking rules
→ Choose how to measure the distance between groups: closest members, furthest members, or the growth in spread. Each gives a slightly different tree
→ Watch out: scale the measures first (unscaled, days ahead decides everything), merges are never undone, and comparing every pair gets slow: 100,000 records means about 5 billion pairs

Illustrative data: the clinics and their booking measures are simulated.

#MachineLearning #DataScience #Clustering #UnsupervisedLearning #HealthcareOperations #MLEngineering #Apprenticeship
