Find the crowds, ignore the strays.

A council's highways team gets 556 pothole reports a season, pinned on a map. It wants hotspots, so crews can fix whole stretches of road rather than chase one-off reports.

→ K-means is a poor fit: you choose the number of clusters up front, every report is forced into a cluster, and it makes round blobs, while hotspots follow roads
→ DBSCAN looks for crowds. Two settings: a radius and a minimum number of neighbours. A report with at least 5 others within 250 metres is a core point
→ Core points close together link into one cluster, and reports near a core point join it, so clusters take any shape, like a stretch of road. Reports near no crowd are noise
→ The radius matters: at 50 m, 86% of reports are noise; at 2 km, 59% merge into one cluster. A k-distance plot (distance to the 5th nearest report, sorted) has a bend that's a good starting point
→ At 250 m: 12 hotspots, 27% of reports flagged as one-offs, and the biggest hotspot is 66 reports along one road
→ Watch out: one radius has to suit the whole map. At 250 m a quiet lane with 11 reports is all noise; at 600 m the lane is found but the whole town merges into one. HDBSCAN handles varying density. And scale your features so distance means the same in every direction

Illustrative data: the reports and the map are simulated for this video. Clustering uses scikit-learn's DBSCAN and KMeans.

#MachineLearning #Clustering #DBSCAN #DataScience #LocalGovernment #MLEngineering #Apprenticeship
