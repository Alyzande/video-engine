Dis-moi qui sont tes voisins, je te dirai dans quelle playlist tu vas.

Les k plus proches voisins, c'est le classifieur le plus simple qui soit. Pour ranger un nouveau titre dans une playlist « sport » ou « détente », trouvez les 5 titres qui lui ressemblent le plus, par tempo et par énergie, et faites-les voter. Dans la vidéo, 4 des 5 sont des titres de sport. Pas d'étape d'entraînement : le modèle retient simplement chaque exemple.

Trois points à soigner :
• Mettre les variables à l'échelle. En unités brutes, le tempo (de 60 à 180 bpm) écrase l'énergie (de 0 à 1), les voisins ne sont plus les bons titres, et le vote bascule vers « détente ».
• Choisir k. Avec k = 1, la frontière est dentelée et contourne chaque titre atypique (surapprentissage) ; avec un k très grand, elle est trop lisse (sous-apprentissage). Choisissez-le par validation croisée.
• Surveiller le coût. Chaque prédiction mesure la distance à chaque exemple stocké.

Il prédit aussi des nombres : faites la moyenne des notes en étoiles des voisins.

Les titres sont simulés à des fins pédagogiques ; chaque chiffre est calculé et vérifié avec scikit-learn.

#MachineLearning #DataScience #KNN #ApprentissageSupervisé #IntelligenceArtificielle
