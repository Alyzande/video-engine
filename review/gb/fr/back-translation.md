# Back-translation: Gradient boosting (15f, French)

Each line: the French text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "vous". "Gradient boosting" stays in English (usual in French ML); learning rate is "taux d'apprentissage", early stopping "arrêt précoce". Already metric (kWh, °C): nothing to convert.

No references to other videos in this lesson. The learning rate in the equation is shown as 0,1.

- **lesson.title**: Gradient boosting  
  _EN:_ Gradient boosting
- **lesson.titleHighlight**: boosting  
  _EN:_ boosting
- **category**: Apprentissage supervisé  
  _EN:_ Supervised learning
- **thumb.title**: Chaque arbre corrige les erreurs du précédent  
  _EN:_ Each tree fixes the last one's mistakes
- **thumb.highlight**: erreurs  
  _EN:_ mistakes
- **thumb.tagline**: Machine learning, visualisé  
  _EN:_ Machine learning, visualised
- **obj.1**: Décrire le boosting comme une suite de petits arbres, chacun ajusté aux erreurs laissées par les précédents.  
  _EN:_ Describe boosting as a sequence of small trees, each fitted to the errors left by the ones before.
- **obj.2**: Expliquer le taux d'apprentissage et pourquoi de petits pas aident.  
  _EN:_ Explain the learning rate and why small steps help.
- **obj.3**: Utiliser l'erreur de validation et l'arrêt précoce pour choisir le nombre d'arbres.  
  _EN:_ Use validation error and early stopping to choose the number of trees.
- **stage.hook**: La question  
  _EN:_ The question
- **stage.definition**: Commencer simple  
  _EN:_ Start simple
- **stage.principle**: Un arbre pour les erreurs  
  _EN:_ A tree for the errors
- **stage.mechanism**: Ajouter un peu  
  _EN:_ Add a little
- **stage.limitations**: Quand s'arrêter  
  _EN:_ When to stop
- **stage.application**: Boosting ou forêt  
  _EN:_ Boosting vs a forest
- **stage.configuration**: En pratique  
  _EN:_ In practice
- **stage.summary**: Récapitulatif  
  _EN:_ Recap
- **axis.temp**: TEMPÉRATURE EXTÉRIEURE (°C)  
  _EN:_ OUTSIDE TEMPERATURE (°C)
- **axis.kwh**: kWh / JOUR  
  _EN:_ kWh / DAY
- **axis.errors**: ERREURS  
  _EN:_ ERRORS
- **axis.tree**: ARBRE SUIVANT  
  _EN:_ NEXT TREE
- **axis.ghost**: ARBRE ENTIER AJOUTÉ  
  _EN:_ WHOLE TREE ADDED
- **axis.trees**: NOMBRE D'ARBRES  
  _EN:_ NUMBER OF TREES
- **axis.err**: ERREUR MOYENNE (kWh)  
  _EN:_ AVERAGE ERROR (kWh)
- **hud.days**: JOURS  
  _EN:_ DAYS
- **hud.average**: MOYENNE kWh  
  _EN:_ AVERAGE kWh
- **hud.trainErr**: ERREUR MOY. kWh  
  _EN:_ AVG ERROR kWh
- **hud.lr**: TAUX D'APPR.  
  _EN:_ LEARNING RATE
- **hud.trees**: ARBRES  
  _EN:_ TREES
- **hud.best**: ARBRES OPTIMAUX  
  _EN:_ BEST NO. OF TREES
- **eq.new**: nouvelle prédiction  
  _EN:_ new prediction
- **eq.old**: ancienne  
  _EN:_ old
- **eq.tree**: arbre  
  _EN:_ tree
- **eq.lr**: 0,1  
  _EN:_ 0.1
- **line.train**: Jours d'entraînement  
  _EN:_ Training days
- **line.val**: Nouveaux jours (validation)  
  _EN:_ New days (validation)
- **line.best**: Arrêter ici  
  _EN:_ Stop here
- **ens.forest**: FORÊT ALÉATOIRE  
  _EN:_ RANDOM FOREST
- **ens.forestNote**: Arbres indépendants, côte à côte  
  _EN:_ Independent trees, side by side
- **ens.boost**: GRADIENT BOOSTING  
  _EN:_ GRADIENT BOOSTING
- **ens.boostNote**: Petits arbres en chaîne  
  _EN:_ Small trees in a chain
- **ens.average**: MOYENNE  
  _EN:_ AVERAGE
- **ens.plus**: corrige  
  _EN:_ fixes
- **card.tools.title**: Bibliothèques connues  
  _EN:_ Popular libraries
- **card.tools.tag**: OUTILS  
  _EN:_ TOOLS
- **card.tools.body**: XGBoost
LightGBM
CatBoost  
  _EN:_ XGBoost
LightGBM
CatBoost
- **card.use.title**: Là où il brille  
  _EN:_ Where it shines
- **card.use.tag**: DONNÉES TABULAIRES  
  _EN:_ TABLES OF DATA
- **card.use.body**: Prix, risque,
demande, attrition  
  _EN:_ Prices, risk,
demand, churn
- **s1.label**: La question  
  _EN:_ The question
- **s1.title**: Gradient boosting  
  _EN:_ Gradient boosting
- **s1.highlight**: boosting  
  _EN:_ boosting
- **s1.c1**: Voici la consommation d'électricité quotidienne d'un foyer sur {n} jours, en fonction de la température extérieure.  
  _EN:_ Here's a household's daily electricity use over {n} days, against the outside temperature.
- **s1.c2**: Peut-on prédire la consommation de demain à partir de la météo ?  
  _EN:_ Can we predict tomorrow's use from the weather forecast?
- **s2.label**: Commencer simple  
  _EN:_ Start simple
- **s2.title**: Commencer par la moyenne  
  _EN:_ Start with the average
- **s2.highlight**: moyenne  
  _EN:_ average
- **s2.c3**: Le gradient boosting commence par la supposition la plus simple : la moyenne, {mean} kilowattheures, chaque jour.  
  _EN:_ Gradient boosting starts with the simplest guess: the average, {mean} kilowatt-hours, every day.
- **s2.c4**: Puis il regarde les erreurs : l'écart entre chaque jour et cette supposition.  
  _EN:_ Then it looks at the errors: how far each day is from that guess.
- **s3.label**: Un arbre pour les erreurs  
  _EN:_ A tree for the errors
- **s3.title**: Ajuster un arbre aux erreurs  
  _EN:_ Fit a tree to the errors
- **s3.highlight**: erreurs  
  _EN:_ errors
- **s3.c5**: Le modèle suivant est un petit arbre de décision, entraîné à prédire ces erreurs.  
  _EN:_ The next model is a small decision tree, trained to predict those errors.
- **s3.c6**: Il apprend, par exemple, que les jours froids consomment plus que la moyenne.  
  _EN:_ It learns, for example, that cold days use more than the average.
- **s4.label**: Ajouter un peu  
  _EN:_ Add a little
- **s4.title**: En ajouter un peu  
  _EN:_ Add a little of it
- **s4.highlight**: un peu  
  _EN:_ a little
- **s4.c7**: On ajoute une petite part de la réponse de cet arbre à la prédiction. Ici, {learningRate}. Cette fraction s'appelle le taux d'apprentissage.  
  _EN:_ We add a small part of that tree's answer to the prediction. Here it's {learningRate}. This fraction is called the learning rate.
- **s4.c8**: Les petits pas sont plus sûrs : aucun arbre ne domine à lui seul.  
  _EN:_ Small steps are safer: no single tree gets to dominate.
- **s5.label**: Répéter  
  _EN:_ Repeat
- **s5.title**: Puis répéter  
  _EN:_ Then repeat
- **s5.highlight**: répéter  
  _EN:_ repeat
- **s5.c9**: Puis on répète. Chaque nouvel arbre apprend les erreurs qui restent, et la courbe colle de mieux en mieux.  
  _EN:_ Then repeat. Each new tree learns the errors that are left, and the curve fits better and better.
- **s5.c10**: Après {nTrees} arbres, l'erreur moyenne passe de {errStart} à {errEnd} kilowattheure.  
  _EN:_ After {nTrees} trees, the average error falls from {errStart} to {errEnd} kilowatt-hours.
- **s6.label**: Quand s'arrêter  
  _EN:_ When to stop
- **s6.title**: Savoir s'arrêter  
  _EN:_ Know when to stop
- **s6.highlight**: s'arrêter  
  _EN:_ stop
- **s6.c11**: Si l'on continue trop longtemps, il se met à apprendre le bruit. C'est du surapprentissage.  
  _EN:_ Keep going too long and it starts fitting noise. That's overfitting.
- **s6.c12**: On surveille donc l'erreur sur des données de validation, et on s'arrête quand elle ne s'améliore plus. C'est l'arrêt précoce.  
  _EN:_ So we watch the error on validation data, and stop when it stops improving. This is called early stopping.
- **s7.label**: Boosting ou forêt  
  _EN:_ Boosting vs a forest
- **s7.title**: Côte à côte, ou en chaîne  
  _EN:_ Side by side, or in a chain
- **s7.highlight**: en chaîne  
  _EN:_ in a chain
- **s7.c13**: Une forêt aléatoire fait pousser ses arbres indépendamment et en fait la moyenne. Le boosting les fait pousser l'un après l'autre, chacun corrigeant les erreurs du précédent.  
  _EN:_ A random forest grows its trees independently and averages them. Boosting grows them one after another, each fixing the last one's mistakes.
- **s8.label**: En pratique  
  _EN:_ In practice
- **s8.title**: Le gradient boosting en pratique  
  _EN:_ Gradient boosting in practice
- **s8.highlight**: en pratique  
  _EN:_ in practice
- **s8.c14**: Des bibliothèques comme XGBoost et LightGBM le rendent rapide, et c'est souvent le modèle le plus performant sur des données tabulaires.  
  _EN:_ Libraries like XGBoost and LightGBM make it fast, and it's often the strongest model for tables of data.
- **s9.label**: Récapitulatif  
  _EN:_ Recap
- **s9.title**: Le gradient boosting en bref  
  _EN:_ Gradient boosting in short
- **s9.highlight**: en bref  
  _EN:_ in short
- **s9.i1**: Commencer par la moyenne  
  _EN:_ Start with the average
- **s9.i2**: Ajuster un petit arbre aux erreurs  
  _EN:_ Fit a small tree to the errors
- **s9.i3**: En ajouter un peu (taux d'apprentissage)  
  _EN:_ Add a little of it (learning rate)
- **s9.i4**: Répéter  
  _EN:_ Repeat
- **s9.i5**: S'arrêter avant le surapprentissage  
  _EN:_ Stop before it overfits
- **s9.c15**: En bref : commencez par la moyenne, ajustez un petit arbre aux erreurs, ajoutez-en un peu, répétez, et arrêtez-vous avant le surapprentissage.  
  _EN:_ Recap: start with the average, fit a small tree to the errors, add a little of it, repeat, and stop before it overfits.
- **s9.c16**: Abonnez-vous pour plus de machine learning, visualisé.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

French:

> Chaque arbre corrige les erreurs du précédent.
>
> C'est le gradient boosting en une phrase. Ici, il prédit la consommation d'électricité quotidienne d'un foyer à partir de la température extérieure :
>
> → Commencer par la moyenne, 11,0 kWh, chaque jour
> → Ajuster un petit arbre de décision aux erreurs, pas à la consommation
> → Ajouter une petite part de la réponse de cet arbre (le taux d'apprentissage, ici 0,1)
> → Répéter : chaque nouvel arbre apprend les erreurs qui restent
> → Surveiller l'erreur sur des données de validation et s'arrêter quand elle ne s'améliore plus (arrêt précoce)
>
> Après 28 arbres, l'erreur moyenne d'entraînement passe de 2,2 à 0,7 kWh. En continuant jusqu'à 300, l'erreur d'entraînement continue de baisser, mais l'erreur sur de nouveaux jours remonte. C'est du surapprentissage.
>
> Une forêt aléatoire fait pousser ses arbres côte à côte et en fait la moyenne. Le boosting les fait pousser en chaîne, chacun corrigeant le précédent. Des bibliothèques comme XGBoost, LightGBM et CatBoost le rendent rapide, et c'est souvent le modèle le plus performant sur des données tabulaires.
>
> Données illustratives. Construit avec GradientBoostingRegressor de scikit-learn.
>
> #MachineLearning #DataScience #GradientBoosting #XGBoost #IntelligenceArtificielle

English:

> Each tree fixes the last one's mistakes.
>
> That's gradient boosting in one line. Here it predicts a household's daily electricity use from the outside temperature:
>
> → Start with the average, 11.0 kWh, every day
> → Fit a small decision tree to the errors, not to the usage
> → Add a little of that tree's answer (the learning rate, here 0.1)
> → Repeat: each new tree learns the errors that are left
> → Watch the error on validation data and stop when it stops improving (early stopping)
>
> After 28 trees the average training error falls from 2.2 to 0.7 kWh. Keep going to 300 and the training error keeps falling, but the error on new days rises again. That's overfitting.
>
> A random forest grows its trees side by side and averages them. Boosting grows them in a chain, each one correcting the last. Libraries like XGBoost, LightGBM and CatBoost make it fast, and it's often the strongest model for tables of data.
>
> Illustrative data. Built with scikit-learn's GradientBoostingRegressor.
>
> #MachineLearning #DataScience #GradientBoosting #XGBoost #MLEngineering #Apprenticeship
