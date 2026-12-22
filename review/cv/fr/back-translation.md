# Back-translation: Cross-validation (13f, French)

Each line: the French text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "vous". Cross-validation is "validation croisée", a fold is "bloc", accuracy "exactitude". The SD marks on the dot plot are shown as σ.

Pointers to other videos in the series are dropped in the translation (no references to other videos). s7.c13 drops "as we saw in data leakage" (says "or there is leakage").

- **lesson.title**: Validation croisée  
  _EN:_ Cross-validation
- **lesson.titleHighlight**: croisée  
  _EN:_ Cross
- **category**: Évaluation des modèles  
  _EN:_ Evaluating models
- **thumb.title**: Ne vous fiez pas à un découpage chanceux  
  _EN:_ Don't trust one lucky split
- **thumb.highlight**: découpage chanceux  
  _EN:_ lucky split
- **thumb.tagline**: Machine learning, visualisé  
  _EN:_ Machine learning, visualised
- **obj.1**: Expliquer pourquoi un seul découpage entraînement/test au hasard donne un score bruité.  
  _EN:_ Explain why one random train/test split gives a noisy score.
- **obj.2**: Mener une validation croisée en k blocs et lire sa moyenne et sa dispersion ; s'en servir pour régler un paramètre.  
  _EN:_ Run k-fold cross-validation and read its mean and spread; use it to tune a setting.
- **obj.3**: Garder un jeu de test final ; utiliser des blocs stratifiés pour les classes rares et des blocs dans le temps pour les séries temporelles.  
  _EN:_ Keep a final test set; use stratified folds for rare classes and forward-in-time folds for time series.
- **stage.hook**: La question  
  _EN:_ The question
- **stage.definition**: Un découpage  
  _EN:_ One split
- **stage.principle**: k blocs  
  _EN:_ k-fold
- **stage.mechanism**: Le résultat  
  _EN:_ The result
- **stage.configuration**: Réglage  
  _EN:_ Tuning
- **stage.application**: Cas particuliers  
  _EN:_ Special cases
- **stage.limitations**: Le coût  
  _EN:_ The cost
- **stage.summary**: Récapitulatif  
  _EN:_ Recap
- **axis.visits**: Visites par mois  
  _EN:_ Visits per month
- **axis.months**: Mois d'adhésion  
  _EN:_ Months as a member
- **axis.k**: k (voisins)  
  _EN:_ k (neighbours)
- **axis.cvAcc**: Exactitude en validation croisée  
  _EN:_ Cross-validated accuracy
- **hud.renewed**: RENOUVELÉ  
  _EN:_ RENEWED
- **hud.cancelled**: RÉSILIÉ  
  _EN:_ CANCELLED
- **hud.lowest**: MIN  
  _EN:_ LOWEST
- **hud.highest**: MAX  
  _EN:_ HIGHEST
- **hud.mean**: MOYENNE  
  _EN:_ MEAN
- **hud.sd**: DISPERSION (σ)  
  _EN:_ SPREAD (SD)
- **hud.bestK**: MEILLEUR k  
  _EN:_ BEST k
- **hud.cvAcc**: EXACTITUDE VC  
  _EN:_ CV ACCURACY
- **hud.final**: TEST FINAL  
  _EN:_ FINAL TEST
- **hud.models**: MODÈLES ENTRAÎNÉS  
  _EN:_ MODELS TRAINED
- **row.split**: ESSAI  
  _EN:_ SPLIT
- **row.round**: TOUR  
  _EN:_ ROUND
- **row.fold**: BLOC  
  _EN:_ FOLD
- **legend.train**: ENTRAÎNEMENT  
  _EN:_ TRAIN
- **legend.test**: TEST  
  _EN:_ TEST
- **legend.locked**: TEST FINAL  
  _EN:_ FINAL TEST
- **legend.fold**: BLOC DE TEST  
  _EN:_ TEST FOLD
- **legend.cancelled**: RÉSILIÉ  
  _EN:_ CANCELLED
- **legend.renewed**: RENOUVELÉ  
  _EN:_ RENEWED
- **legend.past**: PASSÉ : ENTRAÎNEMENT  
  _EN:_ PAST: TRAIN
- **legend.next**: SUITE : TEST  
  _EN:_ NEXT: TEST
- **lock.label**: VERROUILLÉ  
  _EN:_ LOCKED
- **dp.folds**: 5 BLOCS  
  _EN:_ 5 FOLDS
- **dp.splits**: 5 DÉCOUPAGES SIMPLES  
  _EN:_ 5 SINGLE SPLITS
- **dp.axis**: EXACTITUDE (%)  
  _EN:_ ACCURACY (%)
- **dp.mean**: MOYENNE  
  _EN:_ MEAN
- **dp.lo**: −σ  
  _EN:_ −SD
  
  **Note:** σ (standard deviation) in place of SD.
- **dp.hi**: +σ  
  _EN:_ +SD
- **line.best**: meilleur  
  _EN:_ best
- **grid.strat**: BLOCS STRATIFIÉS  
  _EN:_ STRATIFIED FOLDS
- **grid.time**: DANS LE TEMPS  
  _EN:_ OVER TIME
- **s2.label**: Un découpage  
  _EN:_ One split
- **s2.title**: Un découpage, c'est de la chance  
  _EN:_ One split is luck
- **s2.highlight**: chance  
  _EN:_ luck
- **s3.label**: k blocs  
  _EN:_ k-fold
- **s3.title**: Chaque bloc passe à son tour  
  _EN:_ Every fold takes a turn
- **s3.highlight**: à son tour  
  _EN:_ takes a turn
- **s4.label**: Le résultat  
  _EN:_ The result
- **s4.title**: Cinq scores, pas un  
  _EN:_ Five scores, not one
- **s4.highlight**: pas un  
  _EN:_ not one
- **s5.label**: Réglage  
  _EN:_ Tuning
- **s5.title**: Réglez sur les blocs  
  _EN:_ Choose settings on folds
- **s5.highlight**: sur les blocs  
  _EN:_ on folds
- **s6.label**: Test final  
  _EN:_ Final test
- **s6.title**: Mettez le test sous clé  
  _EN:_ Lock the test set away
- **s6.highlight**: sous clé  
  _EN:_ Lock
- **s7.label**: Cas particuliers  
  _EN:_ Special cases
- **s7.title**: Classes rares et temps  
  _EN:_ Rare classes and time
- **s7.highlight**: temps  
  _EN:_ time
- **s8.label**: Le coût  
  _EN:_ The cost
- **s8.title**: Cinq blocs, cinq modèles  
  _EN:_ Five folds, five models
- **s8.highlight**: cinq modèles  
  _EN:_ five models
- **s9.label**: Récapitulatif  
  _EN:_ Recap
- **s9.title**: La validation croisée en bref  
  _EN:_ Cross-validation in short
- **s9.highlight**: en bref  
  _EN:_ in short
- **s9.i1**: Le score d'un seul découpage dépend de la chance  
  _EN:_ One split's score depends on luck
- **s9.i2**: k blocs : chacun sert de test à son tour  
  _EN:_ k folds: each takes a turn as the test set
- **s9.i3**: Faites la moyenne ; la dispersion dit quelle confiance lui accorder  
  _EN:_ Average the scores; the spread shows how much to trust them
- **s9.i4**: Réglez sur les blocs ; gardez un test final sous clé  
  _EN:_ Tune on folds; keep a final test set locked away
- **s1.c1**: Une salle de sport veut prédire lesquels de ses {n} adhérents vont renouveler leur abonnement.  
  _EN:_ A gym wants to predict which of its {n} members will renew their membership.
- **s1.c2**: On garde de côté des adhérents pour tester le modèle. Mais lesquels ?  
  _EN:_ We hold back some members to test the model. But which ones?
- **s2.c3**: Découpez les données au hasard, et le score dépend des adhérents tombés dans le jeu de test.  
  _EN:_ Split the data at random, and the score depends on which members landed in the test set.
- **s2.c4**: Cinq découpages différents donnent entre {accMin} et {accMax}. Un découpage peut être chanceux, ou malchanceux.  
  _EN:_ Five different splits give anywhere from {accMin} to {accMax}. One split can be lucky, or unlucky.
- **s3.c5**: La validation croisée règle ce problème. Divisez les données en {folds} parts égales, appelées blocs.  
  _EN:_ Cross-validation fixes this. Divide the data into {folds} equal parts, called folds.
- **s3.c6**: Entraînez sur quatre, testez sur le cinquième. Puis faites tourner, jusqu'à ce que chaque bloc ait servi de test une fois.  
  _EN:_ Train on four, test on the fifth. Then rotate, until every fold has been the test set once.
- **s4.c7**: Vous obtenez {folds} scores au lieu d'un. Leur moyenne, {cvMean}, est une estimation plus stable.  
  _EN:_ You get {folds} scores instead of one. Their average, {cvMean}, is a steadier estimate.
- **s4.c8**: Et leur dispersion, plus ou moins {cvSd}, vous dit quelle confiance lui accorder.  
  _EN:_ And their spread, plus or minus {cvSd}, tells you how far to trust it.
- **s5.c9**: C'est aussi comme ça qu'on choisit les réglages, comme le k des k plus proches voisins.  
  _EN:_ It's also how we choose settings, like the k in k-nearest neighbours.
- **s5.c10**: Essayez chaque valeur, validez chacune par validation croisée, et gardez la meilleure. Ici, k égal {kBest}.  
  _EN:_ Try each value, cross-validate each one, and keep the best. Here, k equals {kBest}.
- **s6.c11**: Avant tout cela, mettez de côté un jeu de test final, sous clé. Ne l'utilisez qu'une fois, tout à la fin.  
  _EN:_ Before any of this, lock away a final test set. Use it only once, at the very end.
- **s7.c12**: Si une classe est rare, utilisez des blocs stratifiés, pour que chaque bloc garde le même mélange.  
  _EN:_ If one class is rare, use stratified folds, so each fold keeps the same mix.
- **s7.c13**: Pour des données dans le temps, ne mélangez jamais. Entraînez sur le passé et testez sur l'avenir, sinon il y a fuite.  
  _EN:_ For data over time, never shuffle. Train on the past and test on the future, or you'll leak, as we saw in data leakage.
  
  **Note:** "For data over time, never shuffle. Train on the past and test on the future, or there is leakage."
- **s8.c14**: Le coût, c'est le temps : {folds} blocs, c'est {folds} modèles à entraîner.  
  _EN:_ The cost is time: {folds} folds means training {folds} models.
- **s9.c15**: En bref : faites tourner le jeu de test, faites la moyenne des scores, réglez sur les blocs, et gardez un test final sous clé.  
  _EN:_ Recap: rotate the test set, average the scores, tune on folds, and keep a final test set locked away.
- **s9.c16**: Abonnez-vous pour plus de machine learning, visualisé.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

French:

> Ne vous fiez pas à un découpage chanceux.
>
> Une salle de sport veut prédire quels adhérents vont renouveler. Gardez un cinquième d'entre eux au hasard pour tester le modèle et vous obtenez un score, mais le cinquième que vous gardez compte plus qu'on ne le croit. Dans la vidéo, cinq découpages au hasard des mêmes 200 adhérents donnent entre 73 % et 93 %.
>
> La validation croisée en k blocs règle ce problème :
> • divisez les données en 5 blocs ;
> • entraînez sur quatre, testez sur le cinquième, et faites tourner jusqu'à ce que chaque bloc ait servi de test une fois ;
> • donnez la moyenne (85 % ici) et la dispersion (± 3 %).
>
> C'est aussi comme ça qu'on choisit les réglages : validez chaque k des k plus proches voisins et gardez le meilleur (k = 25 ici).
>
> Trois règles pratiques :
> • mettez un jeu de test final sous clé avant tout cela, et utilisez-le une seule fois, tout à la fin ;
> • si une classe est rare, utilisez des blocs stratifiés pour que chaque bloc garde le même mélange ;
> • pour des données dans le temps, ne mélangez jamais : entraînez sur le passé, testez sur l'avenir.
>
> Le coût : 5 blocs, c'est 5 modèles à entraîner.
>
> Les adhérents sont simulés à des fins pédagogiques ; chaque chiffre est calculé et vérifié avec scikit-learn.
>
> #MachineLearning #DataScience #ÉvaluationDesModèles #ValidationCroisée #IntelligenceArtificielle

English:

> Don't trust one lucky split.
>
> A gym wants to predict which members will renew. Hold back a random fifth of them to test the model and you get a score, but which fifth you hold back matters more than you'd think. In the video, five random splits of the same 200 members score anywhere from 73% to 93%.
>
> k-fold cross-validation fixes this:
> • divide the data into 5 folds;
> • train on four, test on the fifth, and rotate until every fold has been the test set once;
> • report the average (85% here) and the spread (± 3%).
>
> It's also how you choose settings: cross-validate every k for k-nearest neighbours and keep the best (k = 25 here).
>
> Three rules of thumb:
> • lock away a final test set before any of this, and use it once, at the very end;
> • if one class is rare, use stratified folds so each fold keeps the same mix;
> • for data over time, never shuffle: train on the past, test on the future.
>
> The cost: 5 folds means training 5 models.
>
> The members are simulated for teaching; every number is computed and cross-checked against scikit-learn.
>
> #MachineLearning #DataScience #ModelEvaluation #CrossValidation #Apprenticeships
