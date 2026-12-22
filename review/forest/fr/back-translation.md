# Back-translation: Random forests (12f, French)

Each line: the French text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "vous". Bootstrapping is "bootstrap"; the out-of-bag score keeps its English name, as is usual in French ML. A split is "coupure".

Pointers to other videos in the series are dropped in the translation (no references to other videos). s2.c4 says "That's high variance: the tree overfits" in place of "the same problem we saw in overfitting".

- **lesson.title**: Forêts aléatoires  
  _EN:_ Random forests
- **lesson.titleHighlight**: aléatoires  
  _EN:_ forests
- **category**: Apprentissage supervisé  
  _EN:_ Supervised learning
- **thumb.title**: Pourquoi plusieurs arbres valent mieux qu'un  
  _EN:_ Why many trees beat one
- **thumb.highlight**: plusieurs arbres  
  _EN:_ many trees
- **thumb.tagline**: Machine learning, visualisé  
  _EN:_ Machine learning, visualised
- **obj.1**: Expliquer pourquoi un arbre de décision seul a une variance élevée.  
  _EN:_ Explain why a single decision tree has high variance.
- **obj.2**: Décrire les deux sources de hasard d'une forêt aléatoire : des lignes tirées par bootstrap et des variables au hasard à chaque coupure.  
  _EN:_ Describe the two sources of randomness in a random forest: bootstrapped rows and random features at each split.
- **obj.3**: Lire le vote d'une forêt, et utiliser le score out-of-bag comme contrôle gratuit.  
  _EN:_ Read a forest's vote, and use the out-of-bag score as a free check.
- **stage.hook**: La question  
  _EN:_ The question
- **stage.definition**: Un arbre  
  _EN:_ One tree
- **stage.principle**: Bootstrap  
  _EN:_ Bootstrapping
- **stage.mechanism**: Variables au hasard  
  _EN:_ Random features
- **stage.configuration**: La forêt  
  _EN:_ The forest
- **stage.limitations**: Le compromis  
  _EN:_ The trade-off
- **stage.summary**: Récapitulatif  
  _EN:_ Recap
- **unit.wind**: km/h  
  _EN:_ km/h
- **board.time**: DÉPART  
  _EN:_ DEPARTS
- **board.wind**: VENT  
  _EN:_ WIND
- **board.busy**: VOLS/H  
  _EN:_ FLIGHTS/HR
- **board.status**: STATUT  
  _EN:_ STATUS
- **cls.ontime**: À l'heure  
  _EN:_ On time
- **cls.delayed**: Retardé  
  _EN:_ Delayed
- **tree.yes**: oui  
  _EN:_ yes
- **tree.no**: non  
  _EN:_ no
- **feat.hour**: Heure  
  _EN:_ Hour
- **feat.wind**: Vent  
  _EN:_ Wind
- **feat.busy**: Départs  
  _EN:_ Departures
- **hud.sample**: BOOTSTRAP  
  _EN:_ BOOTSTRAP SAMPLE
- **hud.tree**: UN ARBRE  
  _EN:_ ONE TREE
- **hud.forest**: FORÊT  
  _EN:_ FOREST
- **hud.oob**: OUT-OF-BAG  
  _EN:_ OUT-OF-BAG
- **hud.test**: TEST  
  _EN:_ TEST
- **bags.all**: VOLS  
  _EN:_ FLIGHTS
- **bags.bag**: SAC  
  _EN:_ BAG
- **bags.out**: HORS SAC  
  _EN:_ LEFT OUT
- **bags.test**: → LIGNES DE TEST  
  _EN:_ → TEST ROWS
- **eq.bag**: 12 tirages, avec remise  
  _EN:_ 12 draws, with replacement
- **eq.picks**: Chaque coupure ne peut essayer que 2 des 3 variables  
  _EN:_ Each split may try only 2 of the 3 features
- **eq.average**: Prédire un nombre ? Moyenne des arbres  
  _EN:_ Predicting a number? Average the trees
- **picks.split**: COUPURE  
  _EN:_ SPLIT
- **vote.flight**: NOUVEAU VOL · 20:00 · VENT 16 km/h · 36 DÉPARTS/H  
  _EN:_ NEW FLIGHT · 20:00 · WIND 16 km/h · 36 DEPARTURES/HR
- **line.tree**: Un arbre  
  _EN:_ One tree
- **line.forest**: Forêt  
  _EN:_ Forest
- **axis.trees**: Nombre d'arbres  
  _EN:_ Number of trees
- **axis.acc**: Exactitude sur de nouveaux vols  
  _EN:_ Accuracy on new flights
- **card.tree.title**: Un arbre  
  _EN:_ One tree
- **card.tree.tag**: LISIBLE  
  _EN:_ READABLE
- **card.tree.body**: On suit les questions
à la main
Rapide à exécuter  
  _EN:_ Follow the questions
by hand
Fast to run
- **card.forest.title**: Une forêt  
  _EN:_ A forest
- **card.forest.tag**: PRÉCISE  
  _EN:_ ACCURATE
- **card.forest.body**: 100 arbres à expliquer
Plus lente à exécuter
Plus de mémoire  
  _EN:_ 100 trees to explain
Slower to run
More memory
- **s2.label**: Un arbre  
  _EN:_ One tree
- **s2.title**: Autres données, autre arbre  
  _EN:_ Change the data, change the tree
- **s2.highlight**: autre arbre  
  _EN:_ change the tree
- **s3.label**: Bootstrap  
  _EN:_ Bootstrapping
- **s3.title**: Beaucoup de jeux un peu différents  
  _EN:_ Many slightly different datasets
- **s3.highlight**: différents  
  _EN:_ different
- **s4.label**: Variables au hasard  
  _EN:_ Random features
- **s4.title**: Une deuxième dose de hasard  
  _EN:_ A second dose of randomness
- **s4.highlight**: hasard  
  _EN:_ randomness
- **s5.label**: Le vote  
  _EN:_ The vote
- **s5.title**: Chaque arbre vote  
  _EN:_ Every tree votes
- **s5.highlight**: vote  
  _EN:_ votes
- **s6.label**: Pourquoi ça marche  
  _EN:_ Why it works
- **s6.title**: Les erreurs se compensent  
  _EN:_ Mistakes cancel out
- **s6.highlight**: se compensent  
  _EN:_ cancel out
- **s7.label**: Contrôle gratuit  
  _EN:_ A free check
- **s7.title**: Tester sur les lignes laissées de côté  
  _EN:_ Test on the rows left out
- **s7.highlight**: laissées de côté  
  _EN:_ left out
- **s8.label**: Le compromis  
  _EN:_ The trade-off
- **s8.title**: Précision ou explication  
  _EN:_ Accuracy vs explanation
- **s8.highlight**: explication  
  _EN:_ explanation
- **s9.label**: Récapitulatif  
  _EN:_ Recap
- **s9.title**: Les forêts aléatoires en bref  
  _EN:_ Random forests in short
- **s9.highlight**: en bref  
  _EN:_ in short
- **s9.i1**: Un arbre profond est fragile : variance élevée  
  _EN:_ One deep tree is fragile: high variance
- **s9.i2**: Chaque arbre reçoit un échantillon bootstrap des lignes  
  _EN:_ Each tree gets a bootstrap sample of the rows
- **s9.i3**: Chaque coupure essaie quelques variables au hasard  
  _EN:_ Each split tries a random few features
- **s9.i4**: Les arbres votent ; le score out-of-bag les contrôle  
  _EN:_ Many trees vote; the out-of-bag score checks them
- **s1.c1**: Voici {n} vols, avec leur heure de départ, la vitesse du vent et l'affluence à l'aéroport, et pour chacun, s'il a été retardé.  
  _EN:_ Here are {n} flights, with the hour they left, the wind speed and how busy the airport was, and whether each one was delayed.
- **s1.c2**: Peut-on prédire quels vols seront en retard ?  
  _EN:_ Can we predict which flights will be late?
- **s2.c3**: Un arbre de décision est un bon début, mais il est fragile. Changez un peu les données, et vous pouvez obtenir un arbre très différent.  
  _EN:_ A decision tree is a good start, but it's fragile. Change the data a little, and you can get a very different tree.
- **s2.c4**: C'est une variance élevée : l'arbre fait du surapprentissage.  
  _EN:_ That's high variance, the same problem we saw in overfitting.
  
  **Note:** "That's high variance: the tree overfits."
- **s3.c5**: Une forêt aléatoire fait pousser de nombreux arbres, chacun sur un échantillon aléatoire différent des lignes, tiré avec remise.  
  _EN:_ A random forest grows many trees, each on a different random sample of the rows, drawn with replacement.
- **s3.c6**: C'est ce qu'on appelle le bootstrap. Chaque échantillon laisse de côté environ un tiers des lignes.  
  _EN:_ This is called bootstrapping. Each sample leaves out about a third of the rows.
- **s4.c7**: Il y a une deuxième dose de hasard. À chaque coupure, un arbre ne peut choisir que parmi quelques variables tirées au hasard.  
  _EN:_ There's a second dose of randomness. At each split, a tree may only choose from a random few of the features.
- **s4.c8**: Ainsi, les arbres ne s'appuient pas tous sur la même variable forte, et ils divergent de façon utile.  
  _EN:_ That stops every tree from relying on the same strong feature, so the trees disagree in useful ways.
- **s5.c9**: Pour prédire, chaque arbre vote. {votesDelayed} arbres sur {nTrees} disent que ce vol sera retardé : la forêt dit donc retardé.  
  _EN:_ To predict, every tree votes. {votesDelayed} of {nTrees} trees say this flight will be delayed, so the forest says delayed.
- **s5.c10**: Pour des nombres, elle fait plutôt la moyenne des arbres.  
  _EN:_ For numbers, it averages the trees instead.
- **s6.c11**: Chaque arbre fait ses propres erreurs, et la moyenne en compense beaucoup. Un arbre seul a raison sur {accTree} des nouveaux vols. La forêt, sur {accForest}.  
  _EN:_ Each tree makes its own mistakes, and averaging cancels many of them out. One tree gets {accTree} of new flights right. The forest gets {accForest}.
- **s6.c12**: Ajouter des arbres ne cause pas de surapprentissage. L'exactitude se stabilise, simplement.  
  _EN:_ Adding more trees doesn't cause overfitting. The accuracy just levels off.
- **s7.c13**: Les lignes qu'un arbre n'a jamais vues donnent un score de test gratuit, appelé l'estimation out-of-bag. Ici, {oobAcc}, proche du vrai score de test.  
  _EN:_ The rows each tree never saw give a free test score, called the out-of-bag estimate. Here it's {oobAcc}, close to the real test score.
- **s8.c14**: Le prix : on perd l'arbre unique et lisible. Une forêt est plus difficile à expliquer, et plus lente à exécuter.  
  _EN:_ The cost: you lose the single readable tree. A forest is harder to explain, and slower to run.
- **s9.c15**: En bref : des lignes au hasard, des variables au hasard, beaucoup d'arbres, un seul vote.  
  _EN:_ Recap: random rows, random features, many trees, one vote.
- **s9.c16**: Abonnez-vous pour plus de machine learning, visualisé.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

French:

> Pourquoi plusieurs arbres valent mieux qu'un.
>
> Un arbre de décision seul est fragile : rééchantillonnez un peu les mêmes vols, et vous pouvez obtenir un arbre complètement différent. Dans la vidéo, trois échantillons bootstrap des mêmes 300 vols donnent trois arbres qui posent chacun une première question différente (le vent, l'heure, l'affluence à l'aéroport). C'est une variance élevée.
>
> Une forêt aléatoire transforme cette faiblesse en force :
> • chaque arbre pousse sur un échantillon bootstrap des lignes (tiré avec remise, donc environ un tiers est laissé de côté) ;
> • à chaque coupure, un arbre ne peut essayer que quelques variables tirées au hasard ;
> • chaque arbre vote, et la majorité l'emporte (ou l'on fait la moyenne des arbres pour des nombres).
>
> Sur 3 000 nouveaux vols, un arbre poussé jusqu'au bout a raison dans 76 % des cas ; une forêt de 100 arbres, dans 82 %. Ajouter des arbres ne cause pas de surapprentissage : l'exactitude se stabilise. Et les lignes qu'un arbre n'a jamais vues donnent un contrôle gratuit, le score out-of-bag : 80 % ici.
>
> Le prix : plus d'arbre unique et lisible, et des prédictions plus lentes.
>
> Les vols sont simulés à des fins pédagogiques ; chaque chiffre est calculé avec scikit-learn.
>
> #MachineLearning #DataScience #RandomForest #ApprentissageSupervisé #IntelligenceArtificielle

English:

> Why many trees beat one.
>
> A single decision tree is fragile: resample the same flights a little and you can get a completely different tree. In the video, three bootstrap samples of the same 300 flights give three trees that each ask a different first question (wind, hour of day, how busy the airport is). That's high variance.
>
> A random forest turns that weakness into a strength:
> • each tree is grown on a bootstrap sample of the rows (drawn with replacement, so about a third are left out);
> • at each split, a tree may only try a random few of the features;
> • every tree votes, and the majority wins (or the trees' answers are averaged for numbers).
>
> On 3,000 new flights, one fully grown tree gets 76% right; a forest of 100 trees gets 82%. Adding trees doesn't overfit: accuracy just levels off. And the rows each tree never saw give a free check, the out-of-bag score: 80% here.
>
> The cost: no single readable tree, and slower predictions.
>
> The flights are simulated for teaching; every number is computed with scikit-learn.
>
> #MachineLearning #DataScience #RandomForest #SupervisedLearning #Apprenticeships
