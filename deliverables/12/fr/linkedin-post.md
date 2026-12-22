Pourquoi plusieurs arbres valent mieux qu'un.

Un arbre de décision seul est fragile : rééchantillonnez un peu les mêmes vols, et vous pouvez obtenir un arbre complètement différent. Dans la vidéo, trois échantillons bootstrap des mêmes 300 vols donnent trois arbres qui posent chacun une première question différente (le vent, l'heure, l'affluence à l'aéroport). C'est une variance élevée.

Une forêt aléatoire transforme cette faiblesse en force :
• chaque arbre pousse sur un échantillon bootstrap des lignes (tiré avec remise, donc environ un tiers est laissé de côté) ;
• à chaque coupure, un arbre ne peut essayer que quelques variables tirées au hasard ;
• chaque arbre vote, et la majorité l'emporte (ou l'on fait la moyenne des arbres pour des nombres).

Sur 3 000 nouveaux vols, un arbre poussé jusqu'au bout a raison dans 76 % des cas ; une forêt de 100 arbres, dans 82 %. Ajouter des arbres ne cause pas de surapprentissage : l'exactitude se stabilise. Et les lignes qu'un arbre n'a jamais vues donnent un contrôle gratuit, le score out-of-bag : 80 % ici.

Le prix : plus d'arbre unique et lisible, et des prédictions plus lentes.

Les vols sont simulés à des fins pédagogiques ; chaque chiffre est calculé avec scikit-learn.

#MachineLearning #DataScience #RandomForest #ApprentissageSupervisé #IntelligenceArtificielle
