Comment décide un arbre de décision, visualisé.

Un arbre pose une question oui/non à la fois, en choisissant la coupure qui rend chaque côté aussi pur que possible (l'impureté de Gini la plus basse), puis recommence de chaque côté.

Dans la vidéo, 120 livraisons de colis : les longs trajets avec beaucoup d'arrêts risquent d'être en retard. Sans limite, l'arbre obtient 100 % sur ses données d'entraînement, mais seulement 78 % sur de nouvelles livraisons. Limité à une profondeur de 2, il obtient 87 %.

Chaque arbre de la vidéo est construit avec scikit-learn : vous pouvez le reproduire.

#MachineLearning #DataScience #ArbresDeDecision #Surapprentissage #Formation
