Trop simple, trop malin, juste bien.

Les ventes de glaces d'un café augmentent avec la température, et plus vite quand il fait chaud. Ajustez une droite et elle rate la courbure : l'erreur reste élevée sur les jours d'entraînement comme sur les nouveaux jours (sous-apprentissage, biais élevé). Ajustez une courbe très flexible et elle colle aux 15 jours d'entraînement, puis fait moins bien sur de nouveaux jours (surapprentissage, variance élevée).

Tracez l'erreur en fonction de la complexité du modèle : l'erreur d'entraînement ne fait que baisser, tandis que l'erreur sur les nouveaux jours baisse, puis remonte. Le meilleur modèle se trouve au fond de ce U. Ici, c'est une courbe douce (degré 2) qui gagne.

Remèdes : contre le surapprentissage, plus de données, un modèle plus simple ou la régularisation ; contre le sous-apprentissage, un modèle plus flexible ou de meilleures variables. Avec 150 jours au lieu de 15, même la courbe flexible se calme.

Les données du café sont simulées à des fins pédagogiques ; chaque erreur est calculée et vérifiée avec scikit-learn.

#MachineLearning #DataScience #Surapprentissage #BiaisVariance #IntelligenceArtificielle
