# Back-translation: Overfitting and the bias–variance trade-off (10f, French)

Each line: the French text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "vous". Overfitting is "surapprentissage", underfitting "sous-apprentissage". No money or units to change (°C, ice creams sold).

- **lesson.title**: Surapprentissage et compromis biais–variance  
  _EN:_ Overfitting and the bias–variance trade-off
- **lesson.titleHighlight**: Surapprentissage  
  _EN:_ Overfitting
- **category**: Évaluation des modèles  
  _EN:_ Model evaluation
- **thumb.title**: Trop simple, trop malin, juste bien  
  _EN:_ Too simple, too clever, just right
- **thumb.highlight**: trop malin  
  _EN:_ too clever
- **thumb.tagline**: Machine learning, visualisé  
  _EN:_ Machine learning, visualised
- **obj.1**: Reconnaître le sous-apprentissage (biais élevé) et le surapprentissage (variance élevée).  
  _EN:_ Recognise underfitting (high bias) and overfitting (high variance).
- **obj.2**: Utiliser l'erreur de validation selon la complexité pour choisir un modèle.  
  _EN:_ Use validation error against model complexity to choose a model.
- **obj.3**: Connaître les remèdes habituels de chacun, dont plus de données.  
  _EN:_ Know the usual fixes for each, including more data.
- **stage.hook**: La question  
  _EN:_ The question
- **stage.definition**: Trop simple  
  _EN:_ Too simple
- **stage.principle**: Trop malin  
  _EN:_ Too clever
- **stage.mechanism**: Juste bien  
  _EN:_ Just right
- **stage.configuration**: La courbe en U  
  _EN:_ The U-curve
- **stage.limitations**: Biais et variance  
  _EN:_ Bias and variance
- **stage.application**: Remèdes  
  _EN:_ Fixes
- **stage.summary**: Récapitulatif  
  _EN:_ Recap
- **axis.temp**: Température (°C)  
  _EN:_ Temperature (°C)
- **axis.tempShort**: °C  
  _EN:_ °C
- **axis.sales**: Glaces vendues  
  _EN:_ Ice creams sold
- **axis.salesShort**: Vendues  
  _EN:_ Sold
- **axis.degree**: Complexité du modèle (degré du polynôme)  
  _EN:_ Model complexity (polynomial degree)
- **axis.error**: Erreur (glaces)  
  _EN:_ Error (cones)
- **lbl.train**: Jours d'entraînement  
  _EN:_ Training days
- **lbl.new**: Nouveaux jours  
  _EN:_ New days
- **lbl.big**: 150 jours d'entraînement  
  _EN:_ 150 training days
- **line.train**: Entraînement  
  _EN:_ Training
- **line.new**: Nouveaux jours  
  _EN:_ New days
- **hud.train**: ERREUR ENTRAÎN.  
  _EN:_ TRAIN ERROR
- **hud.new**: ERREUR NOUV. JOURS  
  _EN:_ NEW-DAY ERROR
- **hud.best**: MEILLEUR DEGRÉ  
  _EN:_ BEST DEGREE
- **hud.simple**: DROITE ×5  
  _EN:_ STRAIGHT LINE ×5
- **hud.flex**: FLEXIBLE ×5  
  _EN:_ FLEXIBLE ×5
- **hud.degree**: DEGRÉ  
  _EN:_ DEGREE
- **card.over.title**: Surapprentissage  
  _EN:_ Overfitting
- **card.over.tag**: VARIANCE ÉLEVÉE  
  _EN:_ HIGH VARIANCE
- **card.over.body**: Plus de données / Un modèle plus simple / La régularisation  
  _EN:_ More data
A simpler model
Regularisation
- **card.under.title**: Sous-apprentissage  
  _EN:_ Underfitting
- **card.under.tag**: BIAIS ÉLEVÉ  
  _EN:_ HIGH BIAS
- **card.under.body**: Un modèle plus flexible / De meilleures variables  
  _EN:_ A more flexible model
Better features
- **s2.label**: Trop simple  
  _EN:_ Too simple
- **s2.title**: Trop simple : sous-apprentissage  
  _EN:_ Too simple: underfitting
- **s2.highlight**: sous-apprentissage  
  _EN:_ underfitting
- **s3.label**: Trop malin  
  _EN:_ Too clever
- **s3.title**: Trop malin : surapprentissage  
  _EN:_ Too clever: overfitting
- **s3.highlight**: surapprentissage  
  _EN:_ overfitting
- **s4.label**: Juste bien  
  _EN:_ Just right
- **s4.title**: Juste bien  
  _EN:_ Just right
- **s4.highlight**: bien  
  _EN:_ right
- **s5.label**: La courbe en U  
  _EN:_ The U-curve
- **s5.title**: Trouvez le fond du U  
  _EN:_ Find the bottom of the U
- **s5.highlight**: fond du U  
  _EN:_ bottom of the U
- **s6.label**: Biais et variance  
  _EN:_ Bias and variance
- **s6.title**: Instable ou faux ?  
  _EN:_ Wobbly or wrong?
- **s6.highlight**: Instable  
  _EN:_ Wobbly
- **s7.label**: Remèdes  
  _EN:_ Fixes
- **s7.title**: Comment corriger chacun  
  _EN:_ How to fix each
- **s7.highlight**: corriger  
  _EN:_ fix
- **s8.label**: Plus de données  
  _EN:_ More data
- **s8.title**: Plus de données le calment  
  _EN:_ More data calms it down
- **s8.highlight**: Plus de données  
  _EN:_ More data
- **s9.label**: Récapitulatif  
  _EN:_ Recap
- **s9.title**: Le compromis en bref  
  _EN:_ The trade-off in short
- **s9.highlight**: en bref  
  _EN:_ in short
- **s9.i1**: Trop simple : biais élevé, rate la tendance  
  _EN:_ Too simple: high bias, misses the pattern
- **s9.i2**: Trop flexible : variance élevée, suit le bruit  
  _EN:_ Too flexible: high variance, chases the noise
- **s9.i3**: Choisissez la complexité par l'erreur de validation  
  _EN:_ Choose complexity by validation error
- **s9.i4**: Plus de données calment les modèles flexibles  
  _EN:_ More data tames flexible models
- **s1.c1**: Un café note chaque jour ses ventes de glaces et la température.  
  _EN:_ A café records its ice-cream sales and the temperature each day.
- **s1.c2**: Quelle complexité donner à un modèle de ces données ?  
  _EN:_ How complex should a model of this be?
- **s2.c3**: Une droite est trop simple. Elle rate la courbure, sur les jours d'entraînement comme sur les nouveaux jours.  
  _EN:_ A straight line is too simple. It misses the bend, on the training days and on new days alike.
- **s2.c4**: C'est le sous-apprentissage, qu'on appelle aussi biais élevé.  
  _EN:_ That's underfitting, also called high bias.
- **s3.c5**: Une courbe très flexible passe tout près de chaque point d'entraînement. Elle suit le bruit.  
  _EN:_ A very flexible curve gets close to every training point. It's chasing the noise.
- **s3.c6**: Sur de nouveaux jours, elle fait moins bien. C'est le surapprentissage, qu'on appelle aussi variance élevée.  
  _EN:_ On new days it does worse. That's overfitting, also called high variance.
- **s4.c7**: Entre les deux, un modèle capte la tendance et ignore le bruit.  
  _EN:_ In between, a model captures the pattern and ignores the noise.
- **s5.c8**: Plus un modèle est complexe, plus son erreur d'entraînement baisse.  
  _EN:_ As a model gets more complex, its training error keeps falling.
- **s5.c9**: Mais l'erreur sur les nouveaux jours baisse, puis remonte. Le meilleur modèle se trouve au fond du U.  
  _EN:_ But error on new days falls, then rises again. The best model sits at the bottom of the U.
- **s6.c10**: La variance, c'est quand le modèle change beaucoup d'un échantillon à l'autre. Réajustez la courbe flexible sur de nouveaux jours, et elle part dans tous les sens.  
  _EN:_ Variance means the model changes a lot with the sample. Refit the flexible curve on new days, and it swings about.
- **s6.c11**: La droite bouge à peine, mais elle se trompe de la même façon à chaque fois. C'est le biais.  
  _EN:_ The straight line barely moves, but it's wrong in the same way every time. That's bias.
- **s7.c12**: Contre le surapprentissage : plus de données, un modèle plus simple, ou la régularisation, qui pénalise les courbes extrêmes.  
  _EN:_ To fix overfitting: get more data, use a simpler model, or add regularisation, which penalises extreme curves.
- **s7.c13**: Contre le sous-apprentissage : un modèle plus flexible, ou de meilleures variables.  
  _EN:_ To fix underfitting: use a more flexible model, or give it better features.
- **s8.c14**: Avec {nBig} jours au lieu de {nSmall}, même la courbe flexible se calme.  
  _EN:_ With {nBig} days instead of {nSmall}, even the flexible curve calms down.
- **s9.c15**: En résumé : trop simple, c'est du biais ; trop flexible, c'est de la variance ; et l'erreur sur de nouvelles données montre où est l'équilibre.  
  _EN:_ Recap: too simple means bias, too flexible means variance, and error on new data shows you where the balance lies.
- **s9.c16**: Abonnez-vous pour plus de machine learning, visualisé.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

French:

> Trop simple, trop malin, juste bien.
>
> Les ventes de glaces d'un café augmentent avec la température, et plus vite quand il fait chaud. Ajustez une droite et elle rate la courbure : l'erreur reste élevée sur les jours d'entraînement comme sur les nouveaux jours (sous-apprentissage, biais élevé). Ajustez une courbe très flexible et elle colle aux 15 jours d'entraînement, puis fait moins bien sur de nouveaux jours (surapprentissage, variance élevée).
>
> Tracez l'erreur en fonction de la complexité du modèle : l'erreur d'entraînement ne fait que baisser, tandis que l'erreur sur les nouveaux jours baisse, puis remonte. Le meilleur modèle se trouve au fond de ce U. Ici, c'est une courbe douce (degré 2) qui gagne.
>
> Remèdes : contre le surapprentissage, plus de données, un modèle plus simple ou la régularisation ; contre le sous-apprentissage, un modèle plus flexible ou de meilleures variables. Avec 150 jours au lieu de 15, même la courbe flexible se calme.
>
> Les données du café sont simulées à des fins pédagogiques ; chaque erreur est calculée et vérifiée avec scikit-learn.
>
> #MachineLearning #DataScience #Surapprentissage #BiaisVariance #IntelligenceArtificielle

English:

> Too simple, too clever, just right.
>
> A café's ice-cream sales rise with temperature, faster on hot days. Fit a straight line and it misses the bend: error stays high on the training days and on new days (underfitting, high bias). Fit a very flexible curve and it hugs all 15 training days, then does worse on new days (overfitting, high variance).
>
> Plot error against model complexity and training error keeps falling, while error on new days falls, then rises: the best model sits at the bottom of that U. Here, a gentle curve (degree 2) wins.
>
> Fixes: for overfitting, more data, a simpler model or regularisation; for underfitting, a more flexible model or better features. With 150 days instead of 15, even the flexible curve calms down.
>
> The café data is simulated for teaching; every error is computed and cross-checked against scikit-learn.
>
> #MachineLearning #DataScience #Overfitting #BiasVariance #Apprenticeships
