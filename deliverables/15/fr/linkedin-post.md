Chaque arbre corrige les erreurs du précédent.

C'est le gradient boosting en une phrase. Ici, il prédit la consommation d'électricité quotidienne d'un foyer à partir de la température extérieure :

→ Commencer par la moyenne, 11,0 kWh, chaque jour
→ Ajuster un petit arbre de décision aux erreurs, pas à la consommation
→ Ajouter une petite part de la réponse de cet arbre (le taux d'apprentissage, ici 0,1)
→ Répéter : chaque nouvel arbre apprend les erreurs qui restent
→ Surveiller l'erreur sur des données de validation et s'arrêter quand elle ne s'améliore plus (arrêt précoce)

Après 28 arbres, l'erreur moyenne d'entraînement passe de 2,2 à 0,7 kWh. En continuant jusqu'à 300, l'erreur d'entraînement continue de baisser, mais l'erreur sur de nouveaux jours remonte. C'est du surapprentissage.

Une forêt aléatoire fait pousser ses arbres côte à côte et en fait la moyenne. Le boosting les fait pousser en chaîne, chacun corrigeant le précédent. Des bibliothèques comme XGBoost, LightGBM et CatBoost le rendent rapide, et c'est souvent le modèle le plus performant sur des données tabulaires.

Données illustratives. Construit avec GradientBoostingRegressor de scikit-learn.

#MachineLearning #DataScience #GradientBoosting #XGBoost #IntelligenceArtificielle
