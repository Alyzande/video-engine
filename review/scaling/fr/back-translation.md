# Back-translation: Feature scaling (9f, French)

Each line: the French text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Setting: kilometres. The French, German and Russian videos use their own copy of the car data with every distance ×1.609344 (same cars and ages, rounded to 100 km). The nearest car is still A in raw units and B after standardising; unscaled gradient descent takes 224 steps instead of 88 (5 when standardised, as in English), and the taxi has 500,000 km. The mileage axis title says "thousands of km", so its ticks show the number only.

Address form: "vous". Feature scaling is "mise à l'échelle des variables"; the scaler stays "scaler". The table in the last scene shows spend in euros, as in the data-leakage video.

- **lesson.title**: Mise à l'échelle des variables  
  _EN:_ Feature scaling
- **lesson.titleHighlight**: Mise à l'échelle  
  _EN:_ scaling
- **category**: Préparer les données  
  _EN:_ Preparing data
- **thumb.title**: Pourquoi les kilomètres écrasent les années  
  _EN:_ Why miles drown out years
- **thumb.highlight**: écrasent  
  _EN:_ drown out
- **thumb.tagline**: Machine learning, visualisé  
  _EN:_ Machine learning, visualised
- **obj.1**: Expliquer pourquoi des variables dans des unités différentes faussent les distances.  
  _EN:_ Explain why features in different units distort distances.
- **obj.2**: Standardiser les variables, et comparer avec la normalisation min-max.  
  _EN:_ Standardise features, and compare min-max scaling.
- **obj.3**: Savoir quels modèles ont besoin de mise à l'échelle, et ajuster le scaler sur l'entraînement seulement.  
  _EN:_ Know which models need scaling, and fit scalers on training data only.
- **stage.hook**: La question  
  _EN:_ The question
- **stage.definition**: Unités brutes  
  _EN:_ Raw units
- **stage.principle**: Standardiser  
  _EN:_ Standardising
- **stage.mechanism**: Un nouveau voisin  
  _EN:_ A new neighbour
- **stage.configuration**: Entraînement  
  _EN:_ Training
- **stage.limitations**: Min-max  
  _EN:_ Min-max
- **stage.application**: En pratique  
  _EN:_ In practice
- **stage.summary**: Récapitulatif  
  _EN:_ Recap
- **view.x**: Kilométrage (milliers de km)  
  _EN:_ Mileage
- **view.y**: Âge (années)  
  _EN:_ Age (years)
- **view.yShort**: Âge  
  _EN:_ Age
- **view.zx**: Kilométrage (standardisé)  
  _EN:_ Mileage (standardised)
- **view.zy**: Âge (standardisé)  
  _EN:_ Age (standardised)
- **view.a**: A  
  _EN:_ A
- **view.b**: B  
  _EN:_ B
- **view.nearest**: LA PLUS PROCHE  
  _EN:_ NEAREST
- **view.trueScale**: ÉCHELLE RÉELLE : 1 KM = 1 AN  
  _EN:_ TRUE SCALE: 1 MILE = 1 YEAR
- **view.thousand**:   
  _EN:_ k
- **hud.distA**: DISTANCE À A  
  _EN:_ DISTANCE TO A
- **hud.distB**: À B  
  _EN:_ TO B
- **hud.sdMiles**: ÉCART-TYPE KM  
  _EN:_ SD MILEAGE
- **hud.sdAge**: ÉCART-TYPE ÂGE  
  _EN:_ SD AGE
- **hud.stepsU**: BRUT · PAS  
  _EN:_ UNSCALED · STEPS
- **hud.stepsS**: STANDARDISÉ · PAS  
  _EN:_ SCALED · STEPS
- **hud.minmax**: KILOMÉTRAGE MIN-MAX  
  _EN:_ MIN-MAX SCALED MILEAGE
- **eq.value**: valeur  
  _EN:_ value
- **eq.mean**: moyenne  
  _EN:_ mean
- **eq.sd**: écart-type  
  _EN:_ standard deviation
- **eq.fitOn**: Moyenne et écart-type : du tas d'entraînement seulement  
  _EN:_ Mean and SD: from the training pile only
- **eq.carA**: A : 68 200 km, 11 ans  
  _EN:_ A: 42,400 mi, 11 yrs
- **eq.carB**: B : 72 700 km, 5,2 ans  
  _EN:_ B: 45,200 mi, 5.2 yrs
- **gd.unscaled**: Brut  
  _EN:_ Unscaled
- **gd.scaled**: Standardisé  
  _EN:_ Standardised
- **axis.wMiles**: Poids : kilométrage  
  _EN:_ Weight: mileage
- **axis.wAge**: Poids : âge  
  _EN:_ Weight: age
- **mm.without**: 40 voitures  
  _EN:_ 40 cars
- **mm.with**: Les mêmes 40 voitures…  
  _EN:_ The same 40 cars…
- **mm.taxi**: …plus un taxi  
  _EN:_ …plus one taxi
- **card.needs.title**: En ont besoin  
  _EN:_ Needs scaling
- **card.needs.tag**: DISTANCES  
  _EN:_ DISTANCES
- **card.needs.body**: K-means / Plus proches voisins / ACP / Réseaux de neurones  
  _EN:_ K-means
Nearest neighbours
PCA
Neural networks
- **card.not.title**: N'en ont pas besoin  
  _EN:_ Doesn't
- **card.not.tag**: COUPURES  
  _EN:_ SPLITS
- **card.not.body**: Arbres de décision / Forêts aléatoires  
  _EN:_ Decision trees
Random forests
- **col.signup**: INSCRIT  
  _EN:_ JOINED
- **col.plan**: OFFRE  
  _EN:_ PLAN
- **col.spend**: DÉPENSE  
  _EN:_ SPEND
- **col.closed**: CLÔTURÉ LE  
  _EN:_ CLOSED ON
- **col.left**: PARTI ?  
  _EN:_ LEFT?
- **pile.train**: ENTRAÎN.  
  _EN:_ TRAIN
- **pile.test**: TEST  
  _EN:_ TEST
- **s2.label**: Unités brutes  
  _EN:_ Raw units
- **s2.title**: Les kilomètres écrasent les années  
  _EN:_ Miles drown out years
- **s2.highlight**: écrasent  
  _EN:_ drown out
- **s3.label**: Standardiser  
  _EN:_ Standardising
- **s3.title**: Toutes les colonnes à la même échelle  
  _EN:_ Put every column on one scale
- **s3.highlight**: même échelle  
  _EN:_ one scale
- **s4.label**: Un nouveau voisin  
  _EN:_ A new neighbour
- **s4.title**: Maintenant, l'âge compte  
  _EN:_ Now age counts
- **s4.highlight**: l'âge compte  
  _EN:_ age counts
- **s5.label**: Entraînement  
  _EN:_ Training
- **s5.title**: Une vallée plus ronde  
  _EN:_ A rounder valley
- **s5.highlight**: plus ronde  
  _EN:_ rounder
- **s6.label**: Min-max  
  _EN:_ Min-max
- **s6.title**: Une seule valeur extrême  
  _EN:_ One extreme value
- **s6.highlight**: extrême  
  _EN:_ extreme
- **s7.label**: Qui en a besoin  
  _EN:_ Who needs it
- **s7.title**: Quels modèles en ont besoin ?  
  _EN:_ Which models need scaling?
- **s7.highlight**: en ont besoin  
  _EN:_ need scaling
- **s8.label**: Pas de fuite  
  _EN:_ Don't leak
- **s8.title**: Ajustez le scaler sur l'entraînement  
  _EN:_ Fit the scaler on training data
- **s8.highlight**: l'entraînement  
  _EN:_ training data
- **s9.label**: Récapitulatif  
  _EN:_ Recap
- **s9.title**: La mise à l'échelle en bref  
  _EN:_ Feature scaling in short
- **s9.highlight**: en bref  
  _EN:_ in short
- **s9.i1**: En unités brutes, les grands nombres dominent  
  _EN:_ Raw units let big numbers dominate
- **s9.i2**: Standardisez : retirez la moyenne, divisez par l'écart-type  
  _EN:_ Standardise: subtract the mean, divide by the SD
- **s9.i3**: Modèles à distances et à gradient : oui ; arbres : non  
  _EN:_ Distance and gradient models need it; trees don't
- **s9.i4**: Ajustez le scaler sur l'entraînement seulement  
  _EN:_ Fit the scaler on training data only
- **s1.c1**: Voici {n} voitures d'occasion, selon leur kilométrage et leur âge.  
  _EN:_ Here are {n} used cars, by mileage and age.
- **s1.c2**: Quelle voiture ressemble le plus à celle-ci : A, ou B ?  
  _EN:_ Which car is most like this one: A, or B?
- **s2.c3**: Beaucoup de modèles mesurent la ressemblance par une distance.  
  _EN:_ Many models measure similarity as distance.
- **s2.c4**: Mais en unités brutes, mille kilomètres comptent mille fois plus qu'une année d'âge.  
  _EN:_ But in raw units, a thousand miles counts a thousand times more than one year of age.
  
  **Note:** "…a thousand kilometres count a thousand times more than one year of age."
- **s2.c5**: Le kilométrage décide donc de tout, et l'âge est ignoré.  
  _EN:_ So mileage decides everything, and age is ignored.
- **s3.c6**: La standardisation corrige cela : retirez la moyenne de chaque colonne, puis divisez par son écart-type.  
  _EN:_ Standardising fixes this: subtract each column's mean, then divide by its standard deviation.
- **s3.c7**: Désormais, une unité veut dire un écart-type, dans chaque colonne.  
  _EN:_ Now one unit means one standard deviation, in every column.
- **s4.c8**: Et la voiture la plus proche change, parce que l'âge compte enfin.  
  _EN:_ And the nearest car changes, because age finally counts.
- **s5.c9**: La mise à l'échelle aide aussi l'entraînement. Sans elle, la descente de gradient zigzague au fond d'une vallée étroite.  
  _EN:_ Scaling helps training too. Unscaled, gradient descent zig-zags down a narrow valley.
- **s5.c10**: Avec elle, la vallée est bien plus ronde, et le minimum est atteint en {scaledSteps} pas au lieu de {unscaledSteps}.  
  _EN:_ Scaled, the valley is much rounder, and it gets there in {scaledSteps} steps instead of {unscaledSteps}.
- **s6.c11**: Autre option, la normalisation min-max ramène chaque colonne entre zéro et un.  
  _EN:_ Another option, min-max scaling, squeezes each column between zero and one.
- **s6.c12**: Mais une seule valeur extrême, comme un taxi à {taxi} kilomètres, écrase tout le reste.  
  _EN:_ But one extreme value, like a taxi with {taxi} miles, squashes everything else.
- **s7.c13**: Les modèles fondés sur des distances ou des gradients en ont besoin : K-means, plus proches voisins, ACP et réseaux de neurones.  
  _EN:_ Models built on distances or gradients need scaling: K-means, nearest neighbours, PCA and neural networks.
- **s7.c14**: Les modèles à base d'arbres, non. Une coupure fonctionne pareil dans n'importe quelle unité.  
  _EN:_ Tree-based models don't. A split works the same in any units.
- **s8.c15**: Et ajustez le scaler sur les données d'entraînement seulement, sinon le jeu de test fuit dans le modèle.  
  _EN:_ And fit the scaler on training data only, or the test set leaks in.
- **s9.c16**: En résumé : standardisez pour les modèles à distances et à gradient, méfiez-vous des valeurs extrêmes, et ajustez sur l'entraînement seulement.  
  _EN:_ Recap: standardise for distance and gradient models, watch for extreme values, and fit on training data only.
- **s9.c17**: Abonnez-vous pour plus de machine learning, visualisé.  
  _EN:_ Follow for more machine learning, visualised.
- **cur.prefix**:   
  _EN:_ £
- **cur.suffix**:  €  
  _EN:_ 

**linkedin.post**

French:

> Pourquoi les kilomètres écrasent les années.
>
> Demandez quelle voiture d'occasion ressemble le plus à une autre, selon le kilométrage et l'âge : en unités brutes, le kilométrage gagne à tous les coups, car un écart de mille kilomètres compte mille fois plus qu'une année. Dans la vidéo, la voiture « la plus proche » a presque le même kilométrage, mais six ans de plus.
>
> Standardisez chaque colonne (retirez sa moyenne, divisez par son écart-type) et l'âge compte enfin : la voiture la plus proche change. L'entraînement en profite aussi : sur les mêmes données, la descente de gradient a besoin de 5 pas au lieu de 224.
>
> La normalisation min-max est l'autre option courante, mais une seule valeur extrême, comme un taxi à 500 000 km, écrase tout le reste.
>
> K-means, les plus proches voisins, l'ACP et les réseaux de neurones ont besoin de mise à l'échelle ; les arbres de décision et les forêts aléatoires, non. Et ajustez le scaler sur les données d'entraînement seulement.
>
> Les voitures sont simulées à des fins pédagogiques ; chaque chiffre est calculé et vérifié avec scikit-learn.
>
> #MachineLearning #DataScience #FeatureEngineering #PréparationDesDonnées #IntelligenceArtificielle

English:

> Why miles drown out years.
>
> Ask which used car is most like another, by mileage and age, and in raw units mileage wins every time: a gap of a thousand miles counts a thousand times more than a year. In the video, the 'nearest' car has almost the same mileage, but is six years older.
>
> Standardise each column (subtract its mean, divide by its standard deviation) and age finally counts: the nearest car changes. It helps training too: on the same data, gradient descent needs 5 steps instead of 88.
>
> Min-max scaling is the other common option, but one extreme value, like a 310,000-mile taxi, squashes everything else.
>
> K-means, nearest neighbours, PCA and neural networks need scaling; decision trees and random forests don't. And fit the scaler on training data only.
>
> The cars are simulated for teaching; every number is computed and cross-checked against scikit-learn.
>
> #MachineLearning #DataScience #FeatureEngineering #DataPreparation #Apprenticeships

**Note:** Figures in kilometres: 5 steps instead of 224; a 500,000 km taxi.
