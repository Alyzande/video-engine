La brique de base des réseaux de neurones est étonnamment simple.

Un neurone artificiel apprend quand une horticultrice ouvre les aérations de sa serre, à partir de 120 heures de température et d'humidité :

→ Multiplier chaque entrée par un poids et additionner
→ Ajouter un biais, qui déplace le point où il s'active
→ Passer la somme dans une fonction d'activation. La plus simple est une marche : en dessous de zéro, fermé ; au-dessus, ouvert
→ Sur un graphique, c'est une droite : ouvert d'un côté, fermé de l'autre
→ Il apprend de ses erreurs : chaque heure fausse ajuste les poids et la droite bouge

Après 10 passes sur les données, il a raison pour 97 % des heures. C'est le perceptron, de 1958.

Les réseaux modernes utilisent des activations plus douces : la sigmoïde (un neurone sigmoïde, c'est exactement la régression logistique) et ReLU, la plus courante dans les réseaux d'aujourd'hui.

Mais un neurone ne peut tracer qu'une seule droite. Quand les aérations s'ouvrent s'il fait chaud ou humide, mais pas les deux, la meilleure droite n'a raison que dans 75 % des cas. Trois neurones sur deux couches atteignent 99 %. C'est un réseau de neurones.

Données illustratives. Vérifié avec le Perceptron de scikit-learn.

#MachineLearning #DeepLearning #RéseauxDeNeurones #DataScience #IntelligenceArtificielle
