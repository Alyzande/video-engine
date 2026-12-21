# Back-translation: K-means (1g, German)

Each line: the German text, then the English it was translated from. Notes mark anything that differs in meaning.

- **lesson.title**: K-Means-Clustering  
  _EN:_ K-Means Clustering
- **lesson.titleHighlight**: Clustering  
  _EN:_ Clustering
- **category**: Unüberwachtes Lernen  
  _EN:_ Unsupervised learning
- **thumb.title**: Wie K-Means Gruppen findet  
  _EN:_ How K-means finds groups
- **thumb.highlight**: K-Means  
  _EN:_ K-means
- **thumb.tagline**: Machine Learning, visualisiert  
  _EN:_ Machine learning, visualised
- **obj.1**: Erklären, was K-Means optimiert.  
  _EN:_ Explain what K-means optimises.
- **obj.2**: Die Schritte Zuordnen und Aktualisieren bis zur Konvergenz nachvollziehen.  
  _EN:_ Trace the assign and update steps to convergence.
- **obj.3**: K mit der Ellbogenmethode wählen und die Grenzen von K-Means erkennen.  
  _EN:_ Choose K with the elbow method and recognise K-means' limitations.
- **stage.hook**: Die Frage  
  _EN:_ The question
- **stage.definition**: Die Idee  
  _EN:_ The idea
- **stage.principle**: Das Ziel  
  _EN:_ The goal
- **stage.mechanism**: So funktioniert's  
  _EN:_ How it works
- **stage.configuration**: K wählen  
  _EN:_ Choosing K
- **stage.application**: In der Praxis  
  _EN:_ In practice
- **stage.limitations**: Grenzen  
  _EN:_ Limitations
- **stage.summary**: Zusammenfassung  
  _EN:_ Recap
- **hud.points**: PUNKTE  
  _EN:_ POINTS
- **hud.labels**: LABELS  
  _EN:_ LABELS
- **hud.none**: KEINE  
  _EN:_ NONE
- **hud.iteration**: ITERATION  
  _EN:_ ITERATION
- **hud.wcss**: Σd²  
  _EN:_ Σd²
- **step.assign**: Zuordnen  
  _EN:_ Assign
- **step.update**: Aktualisieren  
  _EN:_ Update
- **badge.converged**: Konvergiert  
  _EN:_ Converged
- **eq.minimise**: minimiere  
  _EN:_ minimise
- **axis.k**: K (Anzahl der Cluster)  
  _EN:_ K (number of clusters)
- **axis.visits**: Besuche pro Monat  
  _EN:_ Visits per month
- **axis.spend**: Ausgaben pro Besuch (€)  
  _EN:_ Spend per visit (£)
  
  **Note:** Currency changed from £ to €.
- **seg.occasional**: Gelegenheitskunden  
  _EN:_ Occasional visitors
- **seg.loyal**: Stammkunden  
  _EN:_ Loyal regulars
- **seg.highSpender**: Großeinkäufer  
  _EN:_ High spenders
  
  **Note:** "Großeinkäufer" literally means "big shoppers": the usual German for high spenders.
- **s2.label**: Das Ziel  
  _EN:_ The goal
- **s2.title**: Daten in K Cluster gruppieren  
  _EN:_ Group data into K clusters
- **s2.highlight**: K Cluster  
  _EN:_ K clusters
- **s3.label**: Initialisieren  
  _EN:_ Initialise
- **s3.title**: K Zentroide platzieren  
  _EN:_ Place K centroids
- **s3.highlight**: K Zentroide  
  _EN:_ K centroids
- **s4.label**: Zuordnen  
  _EN:_ Assign
- **s4.title**: Der nächste Zentroid gewinnt  
  _EN:_ Nearest centroid wins
- **s4.highlight**: Zentroid  
  _EN:_ centroid
- **s5.label**: Aktualisieren  
  _EN:_ Update
- **s5.title**: Ab zum Mittelwert  
  _EN:_ Move to the mean
  
  **Note:** "Ab zum Mittelwert" means "Off to the mean": a natural German heading for "Move to the mean".
- **s5.highlight**: Mittelwert  
  _EN:_ mean
- **s6.label**: Wiederholen  
  _EN:_ Repeat
- **s6.title**: Bis sich nichts mehr ändert  
  _EN:_ Until nothing changes
- **s6.highlight**: nichts mehr ändert  
  _EN:_ nothing changes
- **s7.label**: K wählen  
  _EN:_ Choosing K
- **s7.title**: Wie viele Cluster?  
  _EN:_ How many clusters?
- **s7.highlight**: Wie viele  
  _EN:_ How many
- **s8.label**: K wählen  
  _EN:_ Choosing K
- **s8.title**: Die Ellbogenmethode  
  _EN:_ The elbow method
- **s8.highlight**: Ellbogen  
  _EN:_ elbow
- **s8.elbowLabel**: Ellbogen  
  _EN:_ elbow
- **s9.label**: In der Praxis  
  _EN:_ In practice
- **s9.title**: Kundensegmentierung  
  _EN:_ Customer segmentation
- **s9.highlight**: Segmentierung  
  _EN:_ segmentation
- **s10.label**: Grenzen  
  _EN:_ Limitations
- **s10.title**: Skaliere deine Merkmale  
  _EN:_ Scale your features
- **s10.highlight**: Skaliere  
  _EN:_ Scale
- **s10.unscaled**: UNSKALIERT  
  _EN:_ UNSCALED
- **s10.scaled**: SKALIERT  
  _EN:_ SCALED
- **s11.label**: Zusammenfassung  
  _EN:_ Recap
- **s11.title**: K-Means in Kürze  
  _EN:_ K-means in short
- **s11.highlight**: in Kürze  
  _EN:_ in short
- **s11.i1**: Wähle K und platziere K Zentroide  
  _EN:_ Choose K and place K centroids
- **s11.i2**: Ordne jeden Punkt seinem nächsten Zentroid zu  
  _EN:_ Assign each point to its nearest centroid
- **s11.i3**: Verschiebe jeden Zentroid zum Mittelwert seiner Punkte  
  _EN:_ Move each centroid to the mean of its points
- **s11.i4**: Wiederhole, bis kein Punkt mehr den Cluster wechselt  
  _EN:_ Repeat until no point changes cluster
- **s11.i5**: Erst skalieren; der Ellbogen ist nur ein Richtwert  
  _EN:_ Scale features first; treat the elbow as a guide
  
  **Note:** Shortened to fit: "Scale first; the elbow is only a guide".
**linkedin.post**

German:

> K-Means-Clustering, Schritt für Schritt visualisiert.
> 
> Der Algorithmus wechselt zwischen zwei einfachen Schritten:
> 1. Ordne jeden Punkt seinem nächsten Zentroid zu
> 2. Verschiebe jeden Zentroid zum Mittelwert seiner Punkte
> 
> Das wiederholt sich, bis kein Punkt mehr den Cluster wechselt. Jede Zahl in diesem Video stammt aus einem echten Durchlauf des Algorithmus.
> 
> Zwei Dinge solltest du dir merken: Skaliere zuerst deine Merkmale, und nimm die Ellbogenmethode als Richtwert, nicht als Regel.
> 
> #MachineLearning #DataScience #Clustering #KMeans #KünstlicheIntelligenz #Weiterbildung

English:

> K-means clustering, visualised step by step.
> 
> The algorithm alternates two simple steps:
> 1. Assign each point to its nearest centroid
> 2. Move each centroid to the mean of its points
> 
> It repeats until no point changes cluster. Every number in this video comes from a real run of the algorithm.
> 
> Two things to remember: scale your features first, and treat the elbow method as a guide, not a rule.
> 
> #MachineLearning #DataScience #Clustering #KMeans #Apprenticeships

  
  **Note:** Hashtag #Apprenticeships replaced by #KünstlicheIntelligenz and #Weiterbildung (further training), which German LinkedIn uses.
- **sf.intro.caption**: Kann ein Algorithmus Gruppen finden, die niemand gelabelt hat?  
  _EN:_ Can an algorithm find groups that nobody has labelled?
- **sf.intro.emphasis**: Gruppen  
  _EN:_ groups
- **sf.assign.label**: Zuordnen  
  _EN:_ Assign
- **sf.assign.title**: Der nächste Zentroid gewinnt  
  _EN:_ Nearest centroid wins
- **sf.assign.highlight**: Zentroid  
  _EN:_ centroid
- **sf.assign.caption**: Jeder Punkt schließt sich dem Zentroid an, der ihm am nächsten ist.  
  _EN:_ Each point joins the centroid it is closest to.
- **sf.assign.emphasis**: am nächsten  
  _EN:_ closest
- **sf.converged.label**: Wiederholen  
  _EN:_ Repeat
- **sf.converged.title**: Bis sich nichts mehr ändert  
  _EN:_ Until nothing changes
- **sf.converged.highlight**: nichts mehr ändert  
  _EN:_ nothing changes
- **sf.converged.caption**: Kein Punkt hat den Cluster gewechselt: Der Algorithmus ist konvergiert.  
  _EN:_ No point changed cluster, so the algorithm has converged.
- **sf.converged.emphasis**: konvergiert  
  _EN:_ converged
- **s1.c1**: Hier sind {n} Datenpunkte. Keiner davon hat ein Label.  
  _EN:_ Here are {n} data points. None of them has a label.
- **s1.c2**: Kann ein Algorithmus die Gruppen selbst finden?  
  _EN:_ Can an algorithm find the groups on its own?
- **s2.c1**: K-Means teilt Daten in K Cluster auf, jeden mit einem Mittelpunkt, dem Zentroid.  
  _EN:_ K-means splits data into K clusters, each with a centre, called a centroid.
- **s2.c3**: Das Ziel: Jeder Punkt soll nah an seinem Zentroid liegen. Dazu wird die Summe der quadrierten Abstände minimiert.  
  _EN:_ The goal: keep every point close to its centroid, by minimising the total squared distance.
- **s3.c1**: Wähle zuerst K. Hier ist es {k}.  
  _EN:_ First, choose K. Here, it's {k}.
- **s3.c2**: Platziere dann {k} Zentroide zufällig.  
  _EN:_ Then place {k} centroids at random.
- **s3.c3**: Bibliotheken nutzen einen klügeren Start, K-Means plus plus, aber der Zufall zeigt die Idee.  
  _EN:_ Libraries use a smarter start, k-means plus plus, but random shows the idea.
- **s4.c1**: Schritt eins, Zuordnen: Jeder Punkt schließt sich seinem nächsten Zentroid an.  
  _EN:_ Step one, assign: each point joins its nearest centroid.
- **s4.c2**: Gestrichelte Linien markieren das Gebiet jedes Zentroids.  
  _EN:_ Dashed lines mark each centroid's territory.
- **s5.c1**: Schritt zwei, Aktualisieren: Jeder Zentroid wandert zum Mittelwert seiner Punkte.  
  _EN:_ Step two, update: each centroid moves to the mean of its points.
- **s5.c2**: Die Summe der quadrierten Abstände sinkt von {a} auf {b}.  
  _EN:_ The total squared distance drops from {a} to {b}.
- **s6.c1**: Dann wiederholen: Punkte wechseln den Cluster, und die Zentroide folgen.  
  _EN:_ Then repeat: points switch clusters, and the centroids follow.
- **s6.c2**: Mit jeder Runde bewegen sich weniger Punkte.  
  _EN:_ Each round, fewer points move.
- **s6.c3**: In Runde {r} ändert sich nichts mehr: Der Algorithmus ist konvergiert.  
  _EN:_ In round {r}, nothing changes: the algorithm has converged.
- **s7.c1**: Aber wie wählst du K?  
  _EN:_ But how do we choose K?
  
  **Note:** "How do we choose K?" becomes "How do you choose K?" (du form).
- **s7.c2**: Hier sind dieselben Daten mit K von eins bis sechs.  
  _EN:_ Here's the same data with K from one to six.
- **s7.c3**: Mehr Cluster passen immer enger, also ist der kleinste Abstand nicht die Antwort.  
  _EN:_ More clusters always fit tighter, so the lowest distance isn't the answer.
- **s8.c1**: Trage die Summe der quadrierten Abstände für jedes K auf.  
  _EN:_ Plot the total squared distance for each K.
- **s8.c2**: Sie fällt erst steil ab und flacht dann ab.  
  _EN:_ It falls steeply, then levels off.
- **s8.c3**: Der Knick, der Ellbogen, bei K gleich {k}, ist eine gute Wahl.  
  _EN:_ The bend, or elbow, at K equals {k}, is a good choice.
- **s8.c4**: Echte Daten sind selten so ordentlich: Nimm den Ellbogen als Richtwert, nicht als Regel.  
  _EN:_ Real data is rarely this tidy: treat the elbow as a guide, not a rule.
- **s9.c1**: In der Praxis: Clustere Kunden nach Besuchen pro Monat und Ausgaben pro Besuch,  
  _EN:_ In practice, cluster customers by visits per month and spend per visit,
- **s9.c2**: und es zeigen sich drei Segmente: Gelegenheitskunden, Stammkunden und Großeinkäufer.  
  _EN:_ and three segments emerge: occasional visitors, loyal regulars and high spenders.
- **s10.c1**: Ein Haken: K-Means vergleicht rohe Abstände.  
  _EN:_ One catch: K-means compares raw distances.
- **s10.c2**: Unskaliert überdecken die Ausgaben in Euro die Besuche, und die Segmente stimmen nicht. Standardisiere zuerst, dann werden sie gefunden.  
  _EN:_ Unscaled, spend in pounds swamps visits, and the segments come out wrong. Standardise first, and they're found.
  
  **Note:** "spend in pounds" becomes "spend in euros" (Ausgaben in Euro).
- **s10.c4**: Außerdem wird es von Ausreißern verzerrt und erwartet runde Cluster ähnlicher Größe.  
  _EN:_ It's also pulled by outliers, and expects round clusters of similar size.
- **s11.c1**: Kurz gesagt: K wählen, zuordnen, aktualisieren und wiederholen, bis sich nichts mehr ändert.  
  _EN:_ Recap: choose K, assign, update, and repeat until nothing changes.
  
  **Note:** "Recap:" becomes "Kurz gesagt:" ("In short:").
- **s11.c2**: Skaliere deine Merkmale und wähle K mit Bedacht.  
  _EN:_ Scale your features, and choose K with care.
- **s11.c3**: Folge mir für mehr Machine Learning, visualisiert.  
  _EN:_ Follow for more machine learning, visualised.
  
  **Note:** "Follow for more" becomes "Folge mir für mehr" ("Follow me for more").
