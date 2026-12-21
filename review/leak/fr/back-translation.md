# Back-translation: Train/test splits and data leakage (6f, French)

Each line: the French text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Setting: euros (€), same figures as the English pounds (monthly spend €15–80).

Address form: "vous". Data leakage is "fuite de données".

- **lesson.title**: Découpage train/test et fuite de données  
  _EN:_ Train/test splits and data leakage
- **lesson.titleHighlight**: fuite de données  
  _EN:_ data leakage
- **category**: Préparer les données  
  _EN:_ Preparing data
- **thumb.title**: Pourquoi votre modèle a eu 99 % et a échoué  
  _EN:_ Why your model scored 99% and failed
- **thumb.highlight**: 99 %  
  _EN:_ 99%
- **thumb.tagline**: Machine learning, visualisé  
  _EN:_ Machine learning, visualised
- **obj.1**: Expliquer pourquoi un modèle doit être testé sur des données qu'il n'a jamais vues.  
  _EN:_ Explain why a model must be tested on data it has never seen.
- **obj.2**: Reconnaître trois fuites courantes : prétraitement, temps et variables dérivées de la cible.  
  _EN:_ Recognise three common leaks: preprocessing, time and target-derived features.
- **obj.3**: Utiliser un jeu de validation pour les réglages et garder le jeu de test pour une seule vérification finale.  
  _EN:_ Use a validation set for tuning and keep the test set for one final check.
- **stage.hook**: La question  
  _EN:_ The question
- **stage.definition**: L'idée  
  _EN:_ The idea
- **stage.principle**: Surapprentissage  
  _EN:_ Overfitting
- **stage.mechanism**: Fuite nº 1  
  _EN:_ Leak one
- **stage.configuration**: Fuite nº 2  
  _EN:_ Leak two
- **stage.limitations**: Fuite nº 3  
  _EN:_ Leak three
- **stage.application**: En pratique  
  _EN:_ In practice
- **stage.summary**: Récapitulatif  
  _EN:_ Recap
- **card.test.title**: En test  
  _EN:_ In testing
- **card.test.tag**: EXACTITUDE  
  _EN:_ ACCURACY
- **card.test.body**: Semble prêt à déployer.  
  _EN:_ Looks ready to ship.
- **card.prod.title**: En production  
  _EN:_ In production
- **card.prod.tag**: EXACTITUDE  
  _EN:_ ACCURACY
- **card.prod.body**: Sur de vrais clients, un mois plus tard.  
  _EN:_ On real customers, a month later.
- **col.signup**: INSCRIT  
  _EN:_ JOINED
  
  **Note:** "SIGNED UP".
- **col.plan**: OFFRE  
  _EN:_ PLAN
- **col.spend**: DÉPENSE  
  _EN:_ SPEND
- **col.closed**: CLÔTURÉ LE  
  _EN:_ CLOSED ON
- **col.left**: PARTI ?  
  _EN:_ LEFT?
  
  **Note:** "LEFT?"
- **plan.basic**: Basic  
  _EN:_ Basic
- **plan.plus**: Plus  
  _EN:_ Plus
- **yes**: Oui  
  _EN:_ Yes
- **no**: Non  
  _EN:_ No
- **pile.train**: ENTRAÎN.  
  _EN:_ TRAIN
  
  **Note:** "ENTRAÎN." is short for "entraînement" (training), to fit beside the validation pile.
- **pile.val**: VALIDATION  
  _EN:_ VALIDATION
- **pile.test**: TEST  
  _EN:_ TEST
- **axis.input**: Entrée  
  _EN:_ Input
- **axis.output**: Sortie  
  _EN:_ Output
- **axis.spend**: DÉPENSE MENSUELLE  
  _EN:_ MONTHLY SPEND
- **hud.trainErr**: ERREUR ENTRAÎN.  
  _EN:_ TRAIN ERROR
  
  **Note:** "TRAINING ERROR", abbreviated to fit the panel.
- **hud.testErr**: ERREUR TEST  
  _EN:_ TEST ERROR
- **dots.train**: Lignes d'entraînement  
  _EN:_ Training rows
- **dots.test**: Lignes de test  
  _EN:_ Test rows
- **mean.all**: MOYENNE GLOBALE  
  _EN:_ MEAN, ALL ROWS
  
  **Note:** "OVERALL MEAN" (shorter, to fit the chart).
- **mean.train**: MOYENNE ENTRAÎN.  
  _EN:_ MEAN, TRAIN ONLY
  
  **Note:** "TRAINING MEAN", abbreviated to fit the chart.
- **s2.label**: Pourquoi découper  
  _EN:_ Why we split
- **s2.title**: Mettez le test sous clé  
  _EN:_ Lock the test set away
- **s2.highlight**: sous clé  
  _EN:_ Lock
- **s3.label**: Surapprentissage  
  _EN:_ Overfitting
- **s3.title**: Parfait à l'entraînement, faux sur du neuf  
  _EN:_ Perfect on training, wrong on new data
- **s3.highlight**: faux  
  _EN:_ wrong
- **s4.label**: Fuite  
  _EN:_ Leakage
- **s4.title**: Quand le jeu de test fuit  
  _EN:_ When the test set leaks
- **s4.highlight**: fuit  
  _EN:_ leaks
- **s5.label**: Prétraitement  
  _EN:_ Preprocessing
- **s5.title**: Ajustez le prétraitement sur l'entraînement  
  _EN:_ Fit preprocessing on training data
- **s5.highlight**: l'entraînement  
  _EN:_ training data
- **s6.label**: Le temps  
  _EN:_ Time
- **s6.title**: N'apprenez pas du futur  
  _EN:_ Don't learn from the future
- **s6.highlight**: futur  
  _EN:_ future
- **s7.label**: Variables qui fuient  
  _EN:_ Leaky features
- **s7.title**: La réponse déguisée  
  _EN:_ The answer in disguise
- **s7.highlight**: déguisée  
  _EN:_ in disguise
- **s8.label**: Validation  
  _EN:_ Validation
- **s8.title**: Trois piles, pas deux  
  _EN:_ Three piles, not two
- **s8.highlight**: Trois piles  
  _EN:_ Three piles
- **s9.label**: Récapitulatif  
  _EN:_ Recap
- **s9.title**: Éviter les fuites en bref  
  _EN:_ Avoiding leakage in short
- **s9.highlight**: en bref  
  _EN:_ in short
- **s9.i1**: Découpez d'abord, et mettez le test sous clé  
  _EN:_ Split first, and lock the test set away
- **s9.i2**: Ajustez le prétraitement sur l'entraînement seulement  
  _EN:_ Fit preprocessing on training data only
- **s9.i3**: Découpez les séries temporelles par date  
  _EN:_ Split time series by date
- **s9.i4**: Connaîtriez-vous vraiment chaque variable à temps ?  
  _EN:_ Ask if you'd really know each feature in time
- **s1.c1**: Un modèle obtient 99 % en test, puis échoue dans le monde réel.  
  _Spoken:_ Un modèle obtient 99 pour cent en test, puis échoue dans le monde réel.  
  _EN:_ A model scores 99 percent in testing, then fails in the real world.
- **s1.c2**: Qu'est-ce qui n'a pas marché ?  
  _EN:_ What went wrong?
- **s2.c3**: Un modèle doit être jugé sur des données qu'il n'a jamais vues.  
  _EN:_ A model must be judged on data it has never seen.
- **s2.c4**: Alors, avant l'entraînement, mettez de côté un jeu de test, et n'y touchez pas.  
  _EN:_ So before training, set aside a test set, and don't touch it.
- **s3.c5**: Un modèle peut coller parfaitement à ses données d'entraînement, et pourtant échouer sur de nouvelles données.  
  _EN:_ A model can fit its training data perfectly, and still fail on new data.
- **s3.c6**: C'est le jeu de test qui vous le révèle.  
  _EN:_ The test set is how you find out.
- **s4.c7**: Il y a fuite de données quand une information du jeu de test, ou du futur, se glisse dans l'entraînement.  
  _EN:_ Data leakage is when information from the test set, or from the future, sneaks into training.
- **s4.c8**: Le modèle semble brillant, parce qu'il a vu les réponses.  
  _EN:_ The model looks brilliant, because it has seen the answers.
- **s5.c9**: Une fuite courante : mettre à l'échelle, ou combler les trous, avec des statistiques calculées sur toutes les données, test compris.  
  _EN:_ A common leak: scaling, or filling gaps, using statistics from all the data, test set included.
- **s5.c10**: Ajustez ces étapes sur les données d'entraînement seulement, puis appliquez-les aux données de test.  
  _EN:_ Fit those steps on the training data only, then apply them to the test data.
- **s6.c11**: Avec des séries temporelles, un découpage aléatoire laisse le modèle apprendre du futur.  
  _EN:_ With time series, a random split lets the model learn from the future.
- **s6.c12**: Découpez plutôt par date : entraînez sur le passé, testez sur ce qui a suivi.  
  _EN:_ Split by date instead: train on the past, test on what came after.
- **s7.c13**: Parfois, une variable n'existe qu'à cause du résultat, comme la date de clôture d'un compte, quand on prédit qui va partir.  
  _EN:_ Sometimes a feature only exists because of the outcome, like the date an account closed, when you're predicting who leaves.
- **s7.c14**: Demandez-vous pour chaque variable : la connaîtrais-je vraiment au moment de la prédiction ?  
  _EN:_ Ask of every feature: would I really know this at the moment of prediction?
- **s8.c15**: Réglez votre modèle sur un jeu de validation à part, et ne touchez au jeu de test qu'une fois, à la fin.  
  _EN:_ Tune your model on a separate validation set, and touch the test set once, at the end.
- **s9.c16**: En résumé : découpez d'abord, ajustez le prétraitement sur l'entraînement seulement, découpez le temps par date, et questionnez chaque variable.  
  _EN:_ Recap: split first, fit preprocessing on training data only, split time by date, and question every feature.
- **s9.c17**: Abonnez-vous pour plus de machine learning, visualisé.  
  _EN:_ Follow for more machine learning, visualised.
- **card.test.big**: 99 %  
  _EN:_ 99%
- **card.prod.big**: 61 %  
  _EN:_ 61%
- **cur.prefix**:   
  _EN:_ £
- **cur.suffix**:  €  
  _EN:_ 

**linkedin.post**

French:

> Pourquoi votre modèle a eu 99 % et a échoué.
>
> Un score de test n'a de sens que si le modèle n'a jamais vu les données de test. Il y a fuite de données quand une information du jeu de test, ou du futur, se glisse dans l'entraînement : le score paraît bien meilleur que la réalité.
>
> Trois fuites à surveiller :
> • Prétraitement : mettre à l'échelle ou combler les trous avec des statistiques calculées sur toutes les données. Ajustez ces étapes sur l'entraînement seulement.
> • Temps : un découpage aléatoire laisse le modèle apprendre du futur. Découpez par date.
> • Variables qui fuient : une colonne qui n'existe qu'à cause du résultat, comme la date de clôture d'un compte quand on prédit qui va partir.
>
> Réglez sur un jeu de validation, et ne touchez au jeu de test qu'une fois, à la fin.
>
> #MachineLearning #DataScience #FuiteDeDonnees #MLOps #Formation

English:

> Why your model scored 99% and failed.
>
> A test score only means something if the model has never seen the test data. Data leakage is when information from the test set, or from the future, sneaks into training, and the score looks far better than reality.
>
> Three leaks to watch for:
> • Preprocessing: scaling or filling gaps with statistics from all the data. Fit those steps on the training data only.
> • Time: a random split lets the model learn from the future. Split by date.
> • Leaky features: a column that only exists because of the outcome, like the date an account closed when predicting who leaves.
>
> Tune on a validation set, and touch the test set once, at the end.
>
> #MachineLearning #DataScience #DataLeakage #MLOps #Apprenticeships
