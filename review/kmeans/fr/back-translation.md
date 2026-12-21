# Back-translation: K-means (1f, French)

Each line: the French text, then the English it was translated from. Notes mark anything that differs in meaning. French uses "vous" throughout (polite and plural). French spacing puts a non-breaking space before : ; ? !

- **lesson.title**: Clustering K-means  
  _EN:_ K-Means Clustering
- **lesson.titleHighlight**: Clustering  
  _EN:_ Clustering
- **category**: Apprentissage non supervisé  
  _EN:_ Unsupervised learning
- **thumb.title**: Comment K-means trouve des groupes  
  _EN:_ How K-means finds groups
- **thumb.highlight**: K-means  
  _EN:_ K-means
- **thumb.tagline**: Machine learning, visualisé  
  _EN:_ Machine learning, visualised
- **obj.1**: Expliquer ce que K-means optimise.  
  _EN:_ Explain what K-means optimises.
- **obj.2**: Suivre les étapes d'affectation et de mise à jour jusqu'à la convergence.  
  _EN:_ Trace the assign and update steps to convergence.
- **obj.3**: Choisir K avec la méthode du coude et connaître les limites de K-means.  
  _EN:_ Choose K with the elbow method and recognise K-means' limitations.
- **stage.hook**: La question  
  _EN:_ The question
- **stage.definition**: L'idée  
  _EN:_ The idea
- **stage.principle**: L'objectif  
  _EN:_ The goal
- **stage.mechanism**: Comment ça marche  
  _EN:_ How it works
- **stage.configuration**: Choisir K  
  _EN:_ Choosing K
- **stage.application**: En pratique  
  _EN:_ In practice
- **stage.limitations**: Limites  
  _EN:_ Limitations
- **stage.summary**: Récapitulatif  
  _EN:_ Recap
- **hud.points**: POINTS  
  _EN:_ POINTS
- **hud.labels**: ÉTIQUETTES  
  _EN:_ LABELS
- **hud.none**: AUCUNE  
  _EN:_ NONE
- **hud.iteration**: ITÉRATION  
  _EN:_ ITERATION
- **hud.wcss**: Σd²  
  _EN:_ Σd²
- **step.assign**: Affecter  
  _EN:_ Assign
- **step.update**: Mettre à jour  
  _EN:_ Update
- **badge.converged**: Convergé  
  _EN:_ Converged
- **eq.minimise**: minimiser  
  _EN:_ minimise
- **axis.k**: K (nombre de clusters)  
  _EN:_ K (number of clusters)
- **axis.visits**: Visites par mois  
  _EN:_ Visits per month
- **axis.spend**: Dépense par visite (€)  
  _EN:_ Spend per visit (£)
  
  **Note:** Currency changed from £ to €.
- **seg.occasional**: Visiteurs occasionnels  
  _EN:_ Occasional visitors
- **seg.loyal**: Habitués fidèles  
  _EN:_ Loyal regulars
  
  **Note:** "Habitués fidèles" means "loyal regulars".
- **seg.highSpender**: Gros dépensiers  
  _EN:_ High spenders
  
  **Note:** "Gros dépensiers" means "big spenders".
- **s2.label**: L'objectif  
  _EN:_ The goal
- **s2.title**: Regrouper les données en K clusters  
  _EN:_ Group data into K clusters
- **s2.highlight**: K clusters  
  _EN:_ K clusters
- **s3.label**: Initialiser  
  _EN:_ Initialise
- **s3.title**: Placer K centroïdes  
  _EN:_ Place K centroids
- **s3.highlight**: K centroïdes  
  _EN:_ K centroids
- **s4.label**: Affecter  
  _EN:_ Assign
- **s4.title**: Le plus proche l'emporte  
  _EN:_ Nearest centroid wins
  
  **Note:** Shortened to fit: "The nearest one wins".
- **s4.highlight**: plus proche  
  _EN:_ centroid
- **s5.label**: Mettre à jour  
  _EN:_ Update
- **s5.title**: Cap sur la moyenne  
  _EN:_ Move to the mean
  
  **Note:** "Cap sur la moyenne" means "Heading for the mean": a natural French heading for "Move to the mean".
- **s5.highlight**: moyenne  
  _EN:_ mean
- **s6.label**: Répéter  
  _EN:_ Repeat
- **s6.title**: Jusqu'à ce que rien ne change  
  _EN:_ Until nothing changes
- **s6.highlight**: rien ne change  
  _EN:_ nothing changes
- **s7.label**: Choisir K  
  _EN:_ Choosing K
- **s7.title**: Combien de clusters ?  
  _EN:_ How many clusters?
- **s7.highlight**: Combien  
  _EN:_ How many
- **s8.label**: Choisir K  
  _EN:_ Choosing K
- **s8.title**: La méthode du coude  
  _EN:_ The elbow method
- **s8.highlight**: coude  
  _EN:_ elbow
- **s8.elbowLabel**: coude  
  _EN:_ elbow
- **s9.label**: En pratique  
  _EN:_ In practice
- **s9.title**: Segmentation client  
  _EN:_ Customer segmentation
- **s9.highlight**: Segmentation  
  _EN:_ segmentation
- **s10.label**: Limites  
  _EN:_ Limitations
- **s10.title**: Mettez vos variables à l'échelle  
  _EN:_ Scale your features
  
  **Note:** "Put your variables to scale" (vous form). French ML usually says "variables" for features.
- **s10.highlight**: à l'échelle  
  _EN:_ Scale
- **s10.unscaled**: BRUT  
  _EN:_ UNSCALED
  
  **Note:** "BRUT" means "raw".
- **s10.scaled**: À L'ÉCHELLE  
  _EN:_ SCALED
- **s11.label**: Récapitulatif  
  _EN:_ Recap
- **s11.title**: K-means en bref  
  _EN:_ K-means in short
- **s11.highlight**: en bref  
  _EN:_ in short
- **s11.i1**: Choisissez K et placez K centroïdes  
  _EN:_ Choose K and place K centroids
- **s11.i2**: Affectez chaque point au centroïde le plus proche  
  _EN:_ Assign each point to its nearest centroid
- **s11.i3**: Déplacez chaque centroïde vers la moyenne de ses points  
  _EN:_ Move each centroid to the mean of its points
- **s11.i4**: Répétez jusqu'à ce qu'aucun point ne change de cluster  
  _EN:_ Repeat until no point changes cluster
- **s11.i5**: Mettez à l'échelle d'abord ; le coude n'est qu'un repère  
  _EN:_ Scale features first; treat the elbow as a guide
**linkedin.post**

French:

> Le clustering K-means, visualisé étape par étape.
> 
> L'algorithme alterne deux étapes simples :
> 1. Affecter chaque point au centroïde le plus proche
> 2. Déplacer chaque centroïde vers la moyenne de ses points
> 
> Il recommence jusqu'à ce qu'aucun point ne change de cluster. Chaque chiffre de cette vidéo vient d'une vraie exécution de l'algorithme.
> 
> Deux choses à retenir : mettez vos variables à l'échelle d'abord, et prenez la méthode du coude comme un repère, pas comme une règle.
> 
> #MachineLearning #DataScience #Clustering #KMeans #IntelligenceArtificielle #Formation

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

  
  **Note:** Hashtag #Apprenticeships replaced by #IntelligenceArtificielle and #Formation (training).
- **sf.intro.caption**: Un algorithme peut-il trouver des groupes que personne n'a étiquetés ?  
  _EN:_ Can an algorithm find groups that nobody has labelled?
- **sf.intro.emphasis**: ['groupes']  
  _EN:_ groups
- **sf.assign.label**: Affecter  
  _EN:_ Assign
- **sf.assign.title**: Le plus proche l'emporte  
  _EN:_ Nearest centroid wins
- **sf.assign.highlight**: plus proche  
  _EN:_ centroid
- **sf.assign.caption**: Chaque point rejoint le centroïde dont il est le plus proche.  
  _EN:_ Each point joins the centroid it is closest to.
- **sf.assign.emphasis**: ['le plus proche']  
  _EN:_ closest
- **sf.converged.label**: Répéter  
  _EN:_ Repeat
- **sf.converged.title**: Jusqu'à ce que rien ne change  
  _EN:_ Until nothing changes
- **sf.converged.highlight**: rien ne change  
  _EN:_ nothing changes
- **sf.converged.caption**: Aucun point n'a changé de cluster : l'algorithme a convergé.  
  _EN:_ No point changed cluster, so the algorithm has converged.
- **sf.converged.emphasis**: ['convergé']  
  _EN:_ converged
- **s1.c1**: {'say': "Voici {n} points de données. Aucun n'a d'étiquette.", 'emphasis': ['étiquette']}  
  _EN:_ Here are {n} data points. None of them has a label.
- **s1.c2**: {'say': 'Un algorithme peut-il trouver les groupes tout seul\xa0?', 'emphasis': ['groupes']}  
  _EN:_ Can an algorithm find the groups on its own?
- **s2.c1**: {'say': 'K-means répartit les données en K clusters, chacun avec un centre, appelé centroïde.', 'emphasis': ['centroïde']}  
  _EN:_ K-means splits data into K clusters, each with a centre, called a centroid.
- **s2.c3**: {'say': "L'objectif\xa0: garder chaque point près de son centroïde, en minimisant la somme des distances au carré.", 'caption': "L'objectif\xa0: garder chaque point près de son centroïde, en minimisant la somme des distances au carré, Σd².", 'emphasis': ['Σd²']}  
  _EN:_ The goal: keep every point close to its centroid, by minimising the total squared distance.
- **s3.c1**: {'say': "D'abord, choisissez K. Ici, K vaut {k}.", 'emphasis': ['choisissez K']}  
  _EN:_ First, choose K. Here, it's {k}.
- **s3.c2**: {'say': 'Puis placez {k} centroïdes au hasard.', 'emphasis': ['au hasard']}  
  _EN:_ Then place {k} centroids at random.
- **s3.c3**: {'say': "Les bibliothèques utilisent un départ plus malin, K-means plus plus, mais le hasard suffit à montrer l'idée.", 'caption': "Les bibliothèques utilisent un départ plus malin, k-means++, mais le hasard suffit à montrer l'idée.", 'emphasis': ['k-means++']}  
  _EN:_ Libraries use a smarter start, k-means plus plus, but random shows the idea.
- **s4.c1**: {'say': "Étape un, l'affectation\xa0: chaque point rejoint le centroïde le plus proche.", 'emphasis': ['le plus proche']}  
  _EN:_ Step one, assign: each point joins its nearest centroid.
- **s4.c2**: {'say': 'Les pointillés marquent le territoire de chaque centroïde.', 'emphasis': ['territoire']}  
  _EN:_ Dashed lines mark each centroid's territory.
- **s5.c1**: {'say': 'Étape deux, la mise à jour\xa0: chaque centroïde se déplace vers la moyenne de ses points.', 'emphasis': ['moyenne']}  
  _EN:_ Step two, update: each centroid moves to the mean of its points.
- **s5.c2**: {'say': 'La somme des distances au carré passe de {a} à {b}.', 'caption': 'Σd² passe de {a} à {b}.', 'emphasis': ['{b}']}  
  _EN:_ The total squared distance drops from {a} to {b}.
- **s6.c1**: {'say': 'Puis on répète\xa0: des points changent de cluster, et les centroïdes suivent.', 'emphasis': ['changent de cluster']}  
  _EN:_ Then repeat: points switch clusters, and the centroids follow.
- **s6.c2**: {'say': 'À chaque tour, moins de points bougent.', 'emphasis': ['moins']}  
  _EN:_ Each round, fewer points move.
- **s6.c3**: {'say': "Au tour {r}, plus rien ne change\xa0: l'algorithme a convergé.", 'emphasis': ['convergé']}  
  _EN:_ In round {r}, nothing changes: the algorithm has converged.
- **s7.c1**: {'say': 'Mais comment choisir K\xa0?', 'emphasis': ['choisir K']}  
  _EN:_ But how do we choose K?
- **s7.c2**: {'say': 'Voici les mêmes données, avec K de un à six.', 'emphasis': ['un à six']}  
  _EN:_ Here's the same data with K from one to six.
- **s7.c3**: {'say': "Plus il y a de clusters, plus l'ajustement est serré\xa0: la plus petite distance n'est donc pas la réponse.", 'emphasis': ['pas la réponse']}  
  _EN:_ More clusters always fit tighter, so the lowest distance isn't the answer.
  
  **Note:** Reworded: "The more clusters, the tighter the fit, so the smallest distance isn't the answer."
- **s8.c1**: {'say': 'Tracez la somme des distances au carré pour chaque K.', 'caption': 'Tracez Σd² pour chaque K.', 'emphasis': ['chaque K']}  
  _EN:_ Plot the total squared distance for each K.
- **s8.c2**: {'say': 'Elle chute fortement, puis se stabilise.', 'emphasis': ['se stabilise']}  
  _EN:_ It falls steeply, then levels off.
- **s8.c3**: {'say': 'La cassure, ou coude, à K égal {k}, est un bon choix.', 'caption': 'La cassure, ou coude, à K = {k}, est un bon choix.', 'emphasis': ['coude']}  
  _EN:_ The bend, or elbow, at K equals {k}, is a good choice.
  
  **Note:** "La cassure, ou coude" means "The break, or elbow".
- **s8.c4**: {'say': 'Les vraies données sont rarement aussi nettes\xa0: prenez le coude comme un repère, pas comme une règle.', 'emphasis': ['un repère, pas comme une règle']}  
  _EN:_ Real data is rarely this tidy: treat the elbow as a guide, not a rule.
- **s9.c1**: {'say': 'En pratique, regroupez des clients selon leurs visites par mois et leur dépense par visite,', 'emphasis': ['clients']}  
  _EN:_ In practice, cluster customers by visits per month and spend per visit,
- **s9.c2**: {'say': 'et trois segments apparaissent\xa0: visiteurs occasionnels, habitués fidèles et gros dépensiers.', 'emphasis': ['trois segments']}  
  _EN:_ and three segments emerge: occasional visitors, loyal regulars and high spenders.
- **s10.c1**: {'say': 'Un piège\xa0: K-means compare des distances brutes.', 'emphasis': ['distances brutes']}  
  _EN:_ One catch: K-means compares raw distances.
- **s10.c2**: {'say': "Sans mise à l'échelle, la dépense en euros écrase les visites, et les segments sont faux. Standardisez d'abord, et on les retrouve.", 'emphasis': ['sont faux', 'Standardisez']}  
  _EN:_ Unscaled, spend in pounds swamps visits, and the segments come out wrong. Standardise first, and they're found.
  
  **Note:** "spend in pounds" becomes "spend in euros".
- **s10.c4**: {'say': 'K-means est aussi sensible aux valeurs aberrantes, et suppose des clusters ronds de taille similaire.', 'emphasis': ['valeurs aberrantes', 'clusters ronds']}  
  _EN:_ It's also pulled by outliers, and expects round clusters of similar size.
- **s11.c1**: {'say': "En résumé\xa0: choisir K, affecter, mettre à jour, et répéter jusqu'à ce que rien ne change.", 'emphasis': ['répéter']}  
  _EN:_ Recap: choose K, assign, update, and repeat until nothing changes.
- **s11.c2**: {'say': "Mettez vos variables à l'échelle, et choisissez K avec soin.", 'emphasis': ["à l'échelle"]}  
  _EN:_ Scale your features, and choose K with care.
- **s11.c3**: {'say': 'Abonnez-vous pour plus de machine learning, visualisé.', 'emphasis': ['visualisé']}  
  _EN:_ Follow for more machine learning, visualised.
  
  **Note:** "Abonnez-vous" means "Subscribe" (French LinkedIn's usual "follow").
