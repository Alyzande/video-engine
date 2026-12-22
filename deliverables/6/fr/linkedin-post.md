Pourquoi votre modèle a eu 99 % et a échoué.

Un score de test n'a de sens que si le modèle n'a jamais vu les données de test. Il y a fuite de données quand une information du jeu de test, ou du futur, se glisse dans l'entraînement : le score paraît bien meilleur que la réalité.

Trois fuites à surveiller :
• Prétraitement : mettre à l'échelle ou combler les trous avec des statistiques calculées sur toutes les données. Ajustez ces étapes sur l'entraînement seulement.
• Temps : un découpage aléatoire laisse le modèle apprendre du futur. Découpez par date.
• Variables qui fuient : une colonne qui n'existe qu'à cause du résultat, comme la date de clôture d'un compte quand on prédit qui va partir.

Réglez sur un jeu de validation, et ne touchez au jeu de test qu'une fois, à la fin.

#MachineLearning #DataScience #FuiteDeDonnees #MLOps #Formation
