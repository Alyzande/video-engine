# Back-translation: Decision Trees (5f, French)

Each line: the French text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "vous". Overfitting is "surapprentissage"; Gini impurity "impureté de Gini". No money in this video.

The English line "Forests fix that, in another video" is translated without "in another video" (no references to other videos).

- **lesson.title**: Arbres de décision  
  _EN:_ Decision Trees
- **lesson.titleHighlight**: Arbres  
  _EN:_ Trees
- **category**: Apprentissage supervisé  
  _EN:_ Supervised learning
- **thumb.title**: Comment décide un arbre de décision  
  _EN:_ How a decision tree decides
- **thumb.highlight**: arbre de décision  
  _EN:_ decision tree
- **thumb.tagline**: Machine learning, visualisé  
  _EN:_ Machine learning, visualised
- **obj.1**: Expliquer comment un arbre choisit une coupure en réduisant l'impureté de Gini.  
  _EN:_ Explain how a tree chooses a split by reducing Gini impurity.
- **obj.2**: Lire les règles d'un arbre et les régions qu'elles découpent.  
  _EN:_ Read a tree's rules and the regions they carve out.
- **obj.3**: Reconnaître le surapprentissage des arbres profonds et le limiter par la profondeur ou la taille des feuilles.  
  _EN:_ Recognise overfitting in deep trees and control it with depth or leaf size.
- **stage.hook**: La question  
  _EN:_ The question
- **stage.definition**: L'idée  
  _EN:_ The idea
- **stage.principle**: Mesurer la pureté  
  _EN:_ Measuring purity
- **stage.mechanism**: Le fonctionnement  
  _EN:_ How it works
- **stage.configuration**: Réglages  
  _EN:_ Tuning
- **stage.application**: Prédire  
  _EN:_ Predicting
- **stage.limitations**: Limites  
  _EN:_ Limitations
- **stage.summary**: Récapitulatif  
  _EN:_ Recap
- **hud.deliveries**: LIVRAISONS  
  _EN:_ DELIVERIES
- **hud.late**: EN RETARD  
  _EN:_ LATE
- **hud.gini**: GINI  
  _EN:_ GINI
- **hud.before**: GINI AVANT  
  _EN:_ GINI BEFORE
- **hud.train**: ENTRAÎNEMENT  
  _EN:_ TRAINING
- **hud.test**: NOUVELLES DONNÉES  
  _EN:_ NEW DATA
- **hud.bestDepth**: MEILLEURE PROFONDEUR  
  _EN:_ BEST DEPTH
- **axis.km**: Distance du trajet (km)  
  _EN:_ Route distance (km)
- **axis.stops**: Arrêts sur le trajet  
  _EN:_ Stops on the route
- **axis.depth**: Profondeur de l'arbre  
  _EN:_ Tree depth
- **axis.accuracy**: Exactitude  
  _EN:_ Accuracy
- **feat.km**: Distance  
  _EN:_ Distance
- **feat.stops**: Arrêts  
  _EN:_ Stops
- **cls.ontime**: À l'heure  
  _EN:_ On time
- **cls.late**: En retard  
  _EN:_ Late
- **tree.yes**: oui  
  _EN:_ yes
- **tree.no**: non  
  _EN:_ no
- **line.train**: Données d'entraînement  
  _EN:_ Training data
- **line.test**: Nouvelles livraisons  
  _EN:_ New deliveries
- **card.good.title**: Atouts  
  _EN:_ Strengths
- **card.good.tag**: FACILE À EXPLIQUER  
  _EN:_ EASY TO EXPLAIN
- **card.good.body**: Des règles lisibles par tous.
Pas besoin de mettre les variables à l'échelle.  
  _EN:_ Rules anyone can read.
No feature scaling needed.
- **card.bad.title**: Limites  
  _EN:_ Limits
- **card.bad.tag**: INSTABLE  
  _EN:_ UNSTABLE
- **card.bad.body**: Un petit changement dans les données peut beaucoup changer l'arbre.
Les forêts aléatoires corrigent cela.  
  _EN:_ Small changes in the data can change the tree a lot.
Forests fix that.
- **s2.label**: La première question  
  _EN:_ The first question
- **s2.title**: Essayez toutes les coupures  
  _EN:_ Try every cut
- **s2.highlight**: toutes les coupures  
  _EN:_ every cut
- **s3.label**: Mesurer le meilleur  
  _EN:_ Measuring best
- **s3.title**: Rendez chaque côté pur  
  _EN:_ Make each side pure
- **s3.highlight**: pur  
  _EN:_ pure
- **s4.label**: Recouper  
  _EN:_ Splitting again
- **s4.title**: Répétez de chaque côté  
  _EN:_ Repeat on each side
- **s4.highlight**: Répétez  
  _EN:_ Repeat
- **s5.label**: Lire l'arbre  
  _EN:_ Reading the tree
- **s5.title**: Suivez les questions  
  _EN:_ Follow the questions
- **s5.highlight**: questions  
  _EN:_ questions
- **s6.label**: Trop de croissance  
  _EN:_ Growing too far
- **s6.title**: Une case par point  
  _EN:_ A box for every point
- **s6.highlight**: par point  
  _EN:_ every point
- **s7.label**: Garder le contrôle  
  _EN:_ Keeping it in check
- **s7.title**: Limitez la profondeur  
  _EN:_ Limit the depth
- **s7.highlight**: profondeur  
  _EN:_ depth
- **s8.label**: Atouts et limites  
  _EN:_ Strengths and limits
- **s8.title**: Simple, mais instable  
  _EN:_ Simple, but unstable
- **s8.highlight**: instable  
  _EN:_ unstable
- **s9.label**: Récapitulatif  
  _EN:_ Recap
- **s9.title**: Les arbres de décision en bref  
  _EN:_ Decision trees in short
- **s9.highlight**: en bref  
  _EN:_ in short
- **s9.i1**: Posez la question qui sépare le mieux les groupes  
  _EN:_ Ask the question that best separates the groups
- **s9.i2**: Le mieux = l'impureté de Gini la plus basse de chaque côté  
  _EN:_ Best = lowest Gini impurity on each side
- **s9.i3**: Répétez de chaque côté pour faire pousser l'arbre  
  _EN:_ Repeat on each side to grow the tree
- **s9.i4**: Arrêtez tôt : limitez la profondeur ou la taille des feuilles  
  _EN:_ Stop early: limit depth or leaf size
- **s1.c1**: Voici {n} livraisons de colis. Certaines sont arrivées à l'heure, d'autres en retard.  
  _EN:_ Here are {n} parcel deliveries. Some arrived on time, some were late.
- **s1.c2**: Peut-on trouver des règles simples pour les distinguer ?  
  _EN:_ Can we find simple rules that tell them apart?
- **s2.c3**: Un arbre de décision pose une seule question à la fois, à laquelle on répond par oui ou par non.  
  _EN:_ A decision tree asks one yes-or-no question at a time.
- **s2.c4**: Il essaie toutes les coupures possibles, et garde celle qui sépare le mieux les groupes.  
  _EN:_ It tries every possible cut, and keeps the one that best separates the groups.
- **s3.c5**: « Le mieux », c'est quand les groupes de chaque côté sont aussi purs que possible.  
  _EN:_ "Best" means the groups on each side are as pure as possible.
- **s3.c6**: Une mesure courante est l'impureté de Gini : zéro veut dire une seule couleur.  
  _EN:_ A common measure is Gini impurity: zero means one colour only.
- **s4.c7**: Puis il recommence de chaque côté, avec une nouvelle question.  
  _EN:_ Then it repeats on each side, asking a new question.
- **s4.c8**: Chaque réponse ajoute une branche, et le graphique devient un ensemble de rectangles.  
  _EN:_ Each answer adds a branch, and the plot becomes a set of rectangles.
- **s5.c9**: Pour prédire, suivez les questions depuis le haut.  
  _EN:_ To predict, follow the questions from the top.
- **s5.c10**: Plus de {km} km, et plus de {stops} arrêts ? Probablement en retard.  
  _Spoken:_ Plus de {km} kilomètres, et plus de {stops} arrêts ? Probablement en retard.  
  _EN:_ More than {km} km, and more than {stops} stops? Likely to be late.  
  _Spoken:_ More than {km} kilometres, and more than {stops} stops? Likely to be late.
- **s6.c11**: Continuez à couper, et l'arbre peut tailler une case pour chaque livraison.  
  _EN:_ Keep splitting, and the tree can carve a box for every single delivery.
- **s6.c12**: Il obtient 100 % sur les données apprises, et seulement {test_acc} sur les nouvelles livraisons.  
  _Spoken:_ Il obtient 100 pour cent sur les données apprises, et seulement {test_acc} sur les nouvelles livraisons.  
  _EN:_ It scores 100% on the data it learned from, and only {test_acc} on new deliveries.  
  _Spoken:_ It scores 100 percent on the data it learned from, and only {test_acc} on new deliveries.
- **s6.c13**: C'est le surapprentissage : il a mémorisé le bruit.  
  _EN:_ That's overfitting: it memorised the noise.
- **s7.c14**: Limitez la profondeur, ou exigez un nombre minimum de livraisons par feuille.  
  _EN:_ Limit the depth, or require a minimum number of deliveries per leaf.
- **s7.c15**: Ici, une profondeur de {best_depth} fonctionne le mieux sur de nouvelles données.  
  _EN:_ Here, a depth of {best_depth} works best on new data.
- **s8.c16**: Les arbres sont faciles à expliquer, et n'exigent aucune mise à l'échelle.  
  _EN:_ Trees are easy to explain, and need no feature scaling.
- **s8.c17**: Mais un arbre seul est instable : un petit changement dans les données peut beaucoup le modifier. Les forêts aléatoires corrigent cela.  
  _EN:_ But a single tree is unstable: small changes in the data can change it a lot. Forests fix that, in another video.
- **s9.c18**: En résumé : posez la question qui sépare le mieux les groupes, répétez, et arrêtez avant qu'il ne mémorise.  
  _EN:_ Recap: ask the question that best separates the groups, repeat, and stop before it memorises.
- **s9.c19**: Abonnez-vous pour plus de machine learning, visualisé.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

French:

> Comment décide un arbre de décision, visualisé.
>
> Un arbre pose une question oui/non à la fois, en choisissant la coupure qui rend chaque côté aussi pur que possible (l'impureté de Gini la plus basse), puis recommence de chaque côté.
>
> Dans la vidéo, 120 livraisons de colis : les longs trajets avec beaucoup d'arrêts risquent d'être en retard. Sans limite, l'arbre obtient 100 % sur ses données d'entraînement, mais seulement 78 % sur de nouvelles livraisons. Limité à une profondeur de 2, il obtient 87 %.
>
> Chaque arbre de la vidéo est construit avec scikit-learn : vous pouvez le reproduire.
>
> #MachineLearning #DataScience #ArbresDeDecision #Surapprentissage #Formation

English:

> How a decision tree decides, visualised.
>
> A tree asks one yes-or-no question at a time, choosing the cut that leaves each side as pure as possible (lowest Gini impurity), then repeats on each side.
>
> In the video, 120 parcel deliveries: long routes with many stops are likely to be late. Grow the tree without limits and it scores 100% on its training data but only 78% on new deliveries. Limited to depth 2, it scores 87%.
>
> Every tree in the video is grown with scikit-learn, so you can reproduce it.
>
> #MachineLearning #DataScience #DecisionTrees #Overfitting #Apprenticeships
