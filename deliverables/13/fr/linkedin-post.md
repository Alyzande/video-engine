Ne vous fiez pas à un découpage chanceux.

Une salle de sport veut prédire quels adhérents vont renouveler. Gardez un cinquième d'entre eux au hasard pour tester le modèle et vous obtenez un score, mais le cinquième que vous gardez compte plus qu'on ne le croit. Dans la vidéo, cinq découpages au hasard des mêmes 200 adhérents donnent entre 73 % et 93 %.

La validation croisée en k blocs règle ce problème :
• divisez les données en 5 blocs ;
• entraînez sur quatre, testez sur le cinquième, et faites tourner jusqu'à ce que chaque bloc ait servi de test une fois ;
• donnez la moyenne (85 % ici) et la dispersion (± 3 %).

C'est aussi comme ça qu'on choisit les réglages : validez chaque k des k plus proches voisins et gardez le meilleur (k = 25 ici).

Trois règles pratiques :
• mettez un jeu de test final sous clé avant tout cela, et utilisez-le une seule fois, tout à la fin ;
• si une classe est rare, utilisez des blocs stratifiés pour que chaque bloc garde le même mélange ;
• pour des données dans le temps, ne mélangez jamais : entraînez sur le passé, testez sur l'avenir.

Le coût : 5 blocs, c'est 5 modèles à entraîner.

Les adhérents sont simulés à des fins pédagogiques ; chaque chiffre est calculé et vérifié avec scikit-learn.

#MachineLearning #DataScience #ÉvaluationDesModèles #ValidationCroisée #IntelligenceArtificielle
