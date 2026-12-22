D'une droite à une probabilité.

Prédire un résultat oui/non, par exemple si un tir au but est marqué, avec une droite ne marche pas : assez loin, elle prédit une chance inférieure à zéro.

La régression logistique garde la droite à l'intérieur (une somme pondérée des variables) et la fait passer dans une courbe en S, la sigmoïde : chaque prédiction devient une probabilité entre 0 et 1. On l'entraîne en minimisant la log loss, qui punit le plus les mauvaises réponses données avec assurance.

Sur l'échantillon de 100 tirs de la vidéo, chaque mètre de plus multiplie la cote de marquer par 0,83, et avec un seuil de 50 %, les tirs à moins de 11,2 mètres sont prédits comme buts. La même idée est derrière les buts attendus (xG) au football et le scoring de crédit en banque.

Les tirs sont simulés à des fins pédagogiques ; chaque chiffre est calculé et vérifié avec scikit-learn.

#MachineLearning #DataScience #RégressionLogistique #Classification #IntelligenceArtificielle
