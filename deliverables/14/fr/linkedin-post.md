Quelles erreurs fait votre modèle ?

Un modèle de piège photographique étiquette des photos de nuit : renard, blaireau, hérisson ou vide, et il est exact à 95 %. Ça semble très bien. La matrice de confusion raconte la vraie histoire.

Les lignes sont l'animal réel, les colonnes la prédiction du modèle ; la diagonale est juste, tout le reste est une confusion. Dans la vidéo :
• 11 blaireaux sur 30 ont été pris pour des hérissons (petits, bas et gris la nuit) ;
• le long d'une ligne, le rappel : seuls 60 % des blaireaux ont été trouvés ;
• le long d'une colonne, la précision : de tout ce qui a été appelé hérisson, seuls 45 % en étaient vraiment.

Et le piège : 90 % des photos sont vides. Un modèle qui dit toujours « vide » est exact à 90 % et ne trouve jamais un seul animal. Sa matrice le trahit aussitôt : une seule colonne pleine, un rappel nul pour chaque animal.

Quand une classe domine, regardez la matrice, pas seulement l'exactitude, et affichez chaque ligne en pourcentages pour lire facilement les classes rares.

Les photos sont simulées à des fins pédagogiques ; chaque chiffre est calculé et vérifié avec scikit-learn.

#MachineLearning #DataScience #ÉvaluationDesModèles #MatriceDeConfusion #IntelligenceArtificielle
