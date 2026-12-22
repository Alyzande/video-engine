Pourquoi les kilomètres écrasent les années.

Demandez quelle voiture d'occasion ressemble le plus à une autre, selon le kilométrage et l'âge : en unités brutes, le kilométrage gagne à tous les coups, car un écart de mille kilomètres compte mille fois plus qu'une année. Dans la vidéo, la voiture « la plus proche » a presque le même kilométrage, mais six ans de plus.

Standardisez chaque colonne (retirez sa moyenne, divisez par son écart-type) et l'âge compte enfin : la voiture la plus proche change. L'entraînement en profite aussi : sur les mêmes données, la descente de gradient a besoin de 5 pas au lieu de 224.

La normalisation min-max est l'autre option courante, mais une seule valeur extrême, comme un taxi à 500 000 km, écrase tout le reste.

K-means, les plus proches voisins, l'ACP et les réseaux de neurones ont besoin de mise à l'échelle ; les arbres de décision et les forêts aléatoires, non. Et ajustez le scaler sur les données d'entraînement seulement.

Les voitures sont simulées à des fins pédagogiques ; chaque chiffre est calculé et vérifié avec scikit-learn.

#MachineLearning #DataScience #FeatureEngineering #PréparationDesDonnées #IntelligenceArtificielle
