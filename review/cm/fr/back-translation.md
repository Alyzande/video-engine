# Back-translation: Confusion matrix (14f, French)

Each line: the French text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "vous". Recall is "rappel", precision "précision", accuracy "exactitude". The animals (fox, badger, hedgehog) all live in France, so the camera-trap story stays.

Pointers to other videos in the series are dropped in the translation (no references to other videos). s7.c14 drops "as we did in precision and recall".

- **lesson.title**: Matrice de confusion  
  _EN:_ Confusion matrix
- **lesson.titleHighlight**: confusion  
  _EN:_ Confusion
- **category**: Évaluation des modèles  
  _EN:_ Evaluating models
- **thumb.title**: Quelles erreurs fait votre modèle ?  
  _EN:_ Which mistakes is your model making?
- **thumb.highlight**: erreurs  
  _EN:_ mistakes
- **thumb.tagline**: Machine learning, visualisé  
  _EN:_ Machine learning, visualised
- **obj.1**: Lire une matrice de confusion multiclasse : les lignes sont la vérité, les colonnes les prédictions.  
  _EN:_ Read a multi-class confusion matrix: rows are the truth, columns the predictions.
- **obj.2**: Trouver le rappel le long d'une ligne et la précision le long d'une colonne.  
  _EN:_ Find recall along a row and precision down a column.
- **obj.3**: Repérer le piège de l'exactitude quand une classe domine, et normaliser les lignes pour les classes rares.  
  _EN:_ Spot the accuracy trap when one class dominates, and normalise rows for rare classes.
- **stage.hook**: La question  
  _EN:_ The question
- **stage.definition**: La matrice  
  _EN:_ The matrix
- **stage.principle**: La lire  
  _EN:_ Reading it
- **stage.mechanism**: Le piège  
  _EN:_ The trap
- **stage.limitations**: Un modèle paresseux  
  _EN:_ A lazy model
- **stage.configuration**: Classes rares  
  _EN:_ Rare classes
- **stage.application**: En pratique  
  _EN:_ In practice
- **stage.summary**: Récapitulatif  
  _EN:_ Recap
- **cls.fox**: Renard  
  _EN:_ Fox
- **cls.badger**: Blaireau  
  _EN:_ Badger
- **cls.hedgehog**: Hérisson  
  _EN:_ Hedgehog
- **cls.empty**: Vide  
  _EN:_ Empty
- **axis.truth**: RÉEL  
  _EN:_ TRUE
- **axis.predicted**: PRÉDIT  
  _EN:_ PREDICTED
- **axis.recall**: RAPPEL  
  _EN:_ RECALL
- **axis.precision**: PRÉCISION  
  _EN:_ PRECISION
- **hud.photos**: PHOTOS  
  _EN:_ PHOTOS
- **hud.accuracy**: EXACTITUDE  
  _EN:_ ACCURACY
- **hud.empty**: IMAGES VIDES  
  _EN:_ EMPTY FRAMES
- **hud.lazy**: MODÈLE PARESSEUX  
  _EN:_ LAZY MODEL
- **hud.lazyModel**: TOUJOURS « VIDE »  
  _EN:_ ALWAYS "EMPTY"
- **hud.rowPct**: LIGNES EN %  
  _EN:_ ROWS AS %
- **eq.lazy**: 90 % d'exactitude, 0 animal trouvé  
  _EN:_ 90% accurate, 0 animals found
- **card.improve.title**: Où progresser  
  _EN:_ Where to improve
- **card.improve.tag**: PLUS DE DONNÉES  
  _EN:_ MORE DATA
- **card.improve.body**: Plus de photos de nuit de blaireaux et de hérissons  
  _EN:_ More night photos
of badgers and
hedgehogs
- **card.cost.title**: Les erreurs qui coûtent  
  _EN:_ Which errors cost most
- **card.cost.tag**: COÛTS  
  _EN:_ COSTS
- **card.cost.body**: Un animal rare manqué ou une fausse alerte à vérifier à la main  
  _EN:_ A missed rare animal
vs a false alarm
to check by hand
- **s2.label**: La matrice  
  _EN:_ The matrix
- **s2.title**: La vérité en lignes, les prédictions en colonnes  
  _EN:_ Truth in rows, guesses in columns
- **s2.highlight**: prédictions  
  _EN:_ guesses
- **s3.label**: La lire  
  _EN:_ Reading it
- **s3.title**: Exactement quelles confusions  
  _EN:_ Exactly which mix-ups
- **s3.highlight**: confusions  
  _EN:_ mix-ups
- **s4.label**: Le piège  
  _EN:_ The trap
- **s4.title**: La plupart des images sont vides  
  _EN:_ Most frames are empty
- **s4.highlight**: vides  
  _EN:_ empty
- **s5.label**: Un modèle paresseux  
  _EN:_ A lazy model
- **s5.title**: Exact, et inutile  
  _EN:_ Accurate, and useless
- **s5.highlight**: inutile  
  _EN:_ useless
- **s6.label**: Classes rares  
  _EN:_ Rare classes
- **s6.title**: Les lignes en pourcentages  
  _EN:_ Show rows as percentages
- **s6.highlight**: pourcentages  
  _EN:_ percentages
- **s7.label**: En pratique  
  _EN:_ In practice
- **s7.title**: Ce que dit la matrice  
  _EN:_ What the matrix tells you
- **s7.highlight**: dit la matrice  
  _EN:_ tells you
- **s8.label**: Récapitulatif  
  _EN:_ Recap
- **s8.title**: La matrice de confusion en bref  
  _EN:_ Confusion matrix in short
- **s8.highlight**: en bref  
  _EN:_ in short
- **s8.i1**: Les lignes sont la vérité, les colonnes les prédictions  
  _EN:_ Rows are the truth, columns are the guesses
- **s8.i2**: La diagonale est juste ; le reste, ce sont des confusions  
  _EN:_ The diagonal is correct; the rest are mix-ups
- **s8.i3**: Le rappel le long d'une ligne, la précision le long d'une colonne  
  _EN:_ Recall along a row, precision down a column
- **s8.i4**: L'exactitude peut cacher un modèle inutile  
  _EN:_ Accuracy can hide a useless model
- **s1.c1**: Les pièges photographiques d'une association de protection de la faune prennent des milliers de photos par nuit. Un modèle étiquette chacune : renard, blaireau, hérisson, ou vide.  
  _EN:_ A wildlife charity's camera traps take thousands of photos a night. A model labels each one: fox, badger, hedgehog, or empty.
- **s1.c2**: Il est exact à {accuracy}. Ça semble très bien. Mais quelles erreurs fait-il ?  
  _EN:_ It's {accuracy} accurate. Sounds great. But which mistakes is it making?
- **s2.c3**: Une matrice de confusion range chaque prédiction dans une grille. Chaque ligne est la vraie réponse, chaque colonne la prédiction du modèle.  
  _EN:_ A confusion matrix sorts every prediction into a grid. Each row is the true answer, each column is the model's guess.
- **s2.c4**: Les bonnes réponses tombent sur la diagonale. Tout ce qui est hors de la diagonale est une erreur.  
  _EN:_ Correct answers land on the diagonal. Everything off the diagonal is a mistake.
- **s3.c5**: On voit maintenant exactement quelles confusions ont lieu. {badgerAsHedgehog} blaireaux ont été pris pour des hérissons : les deux sont petits, bas et gris la nuit.  
  _EN:_ Now you can see exactly which mix-ups happen. {badgerAsHedgehog} badgers were called hedgehogs: both are small, low and grey at night.
- **s3.c6**: Lisez le long d'une ligne pour le rappel : de tous les vrais blaireaux, seuls {badgerRecall} ont été trouvés.  
  _EN:_ Read along a row for recall: of all the real badgers, only {badgerRecall} were found.
- **s3.c7**: Lisez le long d'une colonne pour la précision : de tout ce qui a été appelé hérisson, {hedgehogPrecision} en étaient vraiment.  
  _EN:_ Read down a column for precision: of everything called a hedgehog, {hedgehogPrecision} really were.
- **s4.c8**: Voici le piège. {emptyShare} des photos sont vides.  
  _EN:_ Here's the trap. {emptyShare} of the photos are empty.
- **s4.c9**: Un modèle inutile qui dit toujours « vide » est exact à {lazyAccuracy}, et ne trouve jamais un seul animal.  
  _EN:_ A useless model that always says "empty" scores {lazyAccuracy} accurate, and never finds a single animal.
- **s5.c10**: Sa matrice de confusion le trahit : une seule colonne pleine, et un rappel nul pour chaque animal.  
  _EN:_ Its confusion matrix gives it away: one full column, and zero recall for every animal.
- **s5.c11**: Donc, quand une classe domine, regardez la matrice, pas seulement l'exactitude.  
  _EN:_ So when one class dominates, look at the matrix, not just the accuracy.
- **s6.c12**: Avec des classes rares, affichez chaque ligne en pourcentages. Les erreurs sur un animal rare se voient alors aussi bien que sur un animal courant.  
  _EN:_ With rare classes, show each row as percentages. Then a rare animal's mistakes are as easy to see as a common one's.
- **s7.c13**: La matrice vous dit où progresser : ici, plus de photos de nuit de blaireaux et de hérissons.  
  _EN:_ The matrix tells you where to improve: here, more night-time photos of badgers and hedgehogs.
- **s7.c14**: Et elle vous permet de peser les erreurs selon leur coût.  
  _EN:_ And it lets you weigh mistakes by their cost, as we did in precision and recall.
  
  **Note:** "And it lets you weigh mistakes by their cost."
- **s8.c15**: En bref : les lignes sont la vérité, les colonnes les prédictions, la diagonale est juste, et l'exactitude peut cacher un modèle inutile.  
  _EN:_ Recap: rows are the truth, columns are the guesses, the diagonal is correct, and accuracy can hide a useless model.
- **s8.c16**: Abonnez-vous pour plus de machine learning, visualisé.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

French:

> Quelles erreurs fait votre modèle ?
>
> Un modèle de piège photographique étiquette des photos de nuit : renard, blaireau, hérisson ou vide, et il est exact à 95 %. Ça semble très bien. La matrice de confusion raconte la vraie histoire.
>
> Les lignes sont l'animal réel, les colonnes la prédiction du modèle ; la diagonale est juste, tout le reste est une confusion. Dans la vidéo :
> • 11 blaireaux sur 30 ont été pris pour des hérissons (petits, bas et gris la nuit) ;
> • le long d'une ligne, le rappel : seuls 60 % des blaireaux ont été trouvés ;
> • le long d'une colonne, la précision : de tout ce qui a été appelé hérisson, seuls 45 % en étaient vraiment.
>
> Et le piège : 90 % des photos sont vides. Un modèle qui dit toujours « vide » est exact à 90 % et ne trouve jamais un seul animal. Sa matrice le trahit aussitôt : une seule colonne pleine, un rappel nul pour chaque animal.
>
> Quand une classe domine, regardez la matrice, pas seulement l'exactitude, et affichez chaque ligne en pourcentages pour lire facilement les classes rares.
>
> Les photos sont simulées à des fins pédagogiques ; chaque chiffre est calculé et vérifié avec scikit-learn.
>
> #MachineLearning #DataScience #ÉvaluationDesModèles #MatriceDeConfusion #IntelligenceArtificielle

English:

> Which mistakes is your model making?
>
> A camera-trap model labels night photos as fox, badger, hedgehog or empty, and it's 95% accurate. Sounds great. The confusion matrix tells the real story.
>
> Rows are the true animal, columns are the model's guess; the diagonal is correct, everything else is a mix-up. In the video:
> • 11 of 30 badgers were called hedgehogs (small, low and grey at night);
> • read along a row for recall: only 60% of badgers were found;
> • read down a column for precision: of everything called a hedgehog, only 45% really were.
>
> And the trap: 90% of the photos are empty. A model that always says "empty" is 90% accurate and never finds a single animal. Its matrix gives it away at once: one full column, zero recall for every animal.
>
> When one class dominates, look at the matrix, not just the accuracy, and show each row as percentages so rare classes are easy to read.
>
> The photos are simulated for teaching; every number is computed and cross-checked against scikit-learn.
>
> #MachineLearning #DataScience #ModelEvaluation #ConfusionMatrix #Apprenticeships
