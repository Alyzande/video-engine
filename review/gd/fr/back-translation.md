# Back-translation: Gradient Descent (3f, French)

Each line: the French text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Setting: euros (€) with the same figures as the English pounds; rents of about €15 per m² a month are realistic in large French and German cities.

Address form: "vous". "Mini-batch" is "mini-lot".

- **lesson.title**: Descente de gradient  
  _EN:_ Gradient Descent
- **lesson.titleHighlight**: Descente  
  _EN:_ Descent
- **category**: Optimisation  
  _EN:_ Optimisation
- **thumb.title**: Comment les modèles apprennent : en descendant  
  _EN:_ How models learn: walking downhill
- **thumb.highlight**: en descendant  
  _EN:_ downhill
- **thumb.tagline**: Machine learning, visualisé  
  _EN:_ Machine learning, visualised
- **obj.1**: Expliquer la surface de perte et le gradient comme la direction locale de plus forte hausse.  
  _EN:_ Explain the loss surface and the gradient as the local direction of steepest increase.
- **obj.2**: Suivre les pas de la descente de gradient et l'effet du taux d'apprentissage.  
  _EN:_ Trace gradient descent steps and the effect of the learning rate.
- **obj.3**: Expliquer pourquoi la mise à l'échelle et les mini-lots comptent en pratique.  
  _EN:_ Explain why feature scaling and mini-batches matter in practice.
- **stage.hook**: La question  
  _EN:_ The question
- **stage.definition**: L'idée  
  _EN:_ The idea
- **stage.principle**: Le gradient  
  _EN:_ The gradient
- **stage.mechanism**: Comment ça marche  
  _EN:_ How it works
- **stage.configuration**: Taux d'apprentissage  
  _EN:_ Learning rate
- **stage.application**: En pratique  
  _EN:_ In practice
- **stage.limitations**: Pièges  
  _EN:_ Pitfalls
- **stage.summary**: Récapitulatif  
  _EN:_ Recap
- **hud.flats**: APPARTEMENTS  
  _EN:_ FLATS
- **hud.step**: PAS  
  _EN:_ STEP
- **hud.slope**: PENTE €/m²  
  _EN:_ SLOPE £/m²
- **axis.area**: Surface (m²)  
  _EN:_ Floor area (m²)
- **axis.rent**: Loyer (€ par mois)  
  _EN:_ Rent (£ per month)
- **tick.yPrefix**:   
  _EN:_ £
- **tick.ySuffix**:  €  
  _EN:_ 
- **axis.slope**: Pente (€ par m²)  
  _EN:_ Slope (£ per m²)
- **axis.error**: Erreur  
  _EN:_ Error
- **axis.w**: Pente (surface standardisée)  
  _EN:_ Slope (scaled area)
- **axis.a**: Ordonnée à l'origine (€)  
  _EN:_ Intercept (£)
- **axis.wArea**: Poids de la surface  
  _EN:_ Area weight
- **axis.wFloor**: Poids de l'étage  
  _EN:_ Floor weight
- **s2.label**: La courbe de perte  
  _EN:_ The loss curve
- **s2.title**: L'erreur forme une vallée  
  _EN:_ Error forms a valley
- **s2.highlight**: vallée  
  _EN:_ valley
- **s3.label**: Le gradient  
  _EN:_ The gradient
- **s3.title**: Sentez la pente  
  _EN:_ Feel the slope
- **s3.highlight**: pente  
  _EN:_ slope
- **s4.label**: Faire un pas  
  _EN:_ Take a step
- **s4.title**: Descendez d'un pas  
  _EN:_ Step downhill
- **s4.highlight**: Descendez  
  _EN:_ downhill
- **s5.label**: Taux d'apprentissage  
  _EN:_ Learning rate
- **s5.title**: Quelle taille de pas ?  
  _EN:_ How big a step?
- **s5.highlight**: Quelle taille  
  _EN:_ How big
- **s5.small**: TROP PETIT  
  _EN:_ TOO SMALL
- **s5.good**: BON  
  _EN:_ GOOD
- **s5.large**: TROP GRAND  
  _EN:_ TOO LARGE
- **s6.label**: Deux paramètres  
  _EN:_ Two settings
- **s6.title**: La vallée devient un bol  
  _EN:_ The valley becomes a bowl
- **s6.highlight**: bol  
  _EN:_ bowl
- **s7.label**: Pièges  
  _EN:_ Pitfalls
- **s7.title**: Mettez vos variables à l'échelle  
  _EN:_ Scale your features
- **s7.highlight**: à l'échelle  
  _EN:_ Scale
- **s7.unscaled**: BRUT  
  _EN:_ UNSCALED
- **s7.scaled**: À L'ÉCHELLE  
  _EN:_ SCALED
- **s8.label**: En pratique  
  _EN:_ In practice
- **s8.title**: Les mini-lots  
  _EN:_ Mini-batches
- **s8.highlight**: mini-lots  
  _EN:_ Mini-batches
- **s9.label**: Récapitulatif  
  _EN:_ Recap
- **s9.title**: La descente de gradient en bref  
  _EN:_ Gradient descent in short
- **s9.highlight**: en bref  
  _EN:_ in short
- **s9.i1**: Mesurez le gradient : de quel côté ça descend  
  _EN:_ Measure the gradient: which way is downhill
- **s9.i2**: Faites un pas à l'opposé, réglé par le taux d'apprentissage  
  _EN:_ Step against it, scaled by the learning rate
- **s9.i3**: Répétez jusqu'à ce que les pas deviennent minuscules  
  _EN:_ Repeat until the steps become tiny
- **s9.i4**: Mettez à l'échelle ; mini-lots pour les gros volumes  
  _EN:_ Scale features; use mini-batches for big data
- **s1.c1**: La régression linéaire a une formule pour la meilleure droite.  
  _EN:_ Linear regression has a formula for the best line.
- **s1.c2**: La plupart des modèles n'en ont pas. Alors comment apprennent-ils ?  
  _EN:_ Most models don't. So how do they learn?
- **s2.c3**: Tracez l'erreur pour chaque pente possible, et vous obtenez une vallée.  
  _EN:_ Plot the error for every possible slope, and you get a valley.
- **s2.c4**: La meilleure pente est tout en bas.  
  _EN:_ The best slope is at the bottom.
- **s3.c5**: Partez de n'importe où. Vous ne voyez pas toute la vallée, mais vous sentez de quel côté ça descend.  
  _EN:_ Start anywhere. You can't see the whole valley, but you can feel which way is downhill.
- **s3.c6**: Cette inclinaison, c'est le gradient.  
  _EN:_ That steepness is the gradient.
- **s4.c7**: Faites un pas vers le bas, proportionnel au gradient. Puis mesurez à nouveau.  
  _EN:_ Take a step downhill, in proportion to the gradient. Then measure again.
- **s4.c8**: Près du fond, le terrain s'aplatit, donc les pas raccourcissent d'eux-mêmes.  
  _EN:_ Near the bottom the ground flattens, so the steps get smaller on their own.
- **s5.c9**: La taille du pas est fixée par le taux d'apprentissage.  
  _EN:_ The step size is set by the learning rate.
- **s5.c10**: Trop petit, et c'est interminable. Trop grand, et ça dépasse le fond, voire s'envole.  
  _EN:_ Too small, and it takes forever. Too large, and it overshoots and can fly off.
- **s6.c11**: Avec deux paramètres, la vallée devient un bol, et le chemin file vers le point le plus bas.  
  _EN:_ With two settings, the valley becomes a bowl, and the path heads for the lowest point.
- **s6.c12**: Après {steps} pas, sa pente est à {gap} € par m² près de la réponse exacte de la formule.  
  _Spoken:_ Après {steps} pas, sa pente est à {gap} euro par mètre carré près de la réponse exacte de la formule.  
  _EN:_ After {steps} steps, its slope is within £{gap} per m² of the exact answer from the formula.  
  _Spoken:_ After {steps} steps, its slope is within {gap} pounds per square metre of the exact answer from the formula.
- **s7.c13**: Si une variable se mesure en unités bien plus grandes que l'autre, le bol s'étire et le chemin zigzague.  
  _EN:_ If one feature is measured in much bigger units than the other, the bowl gets stretched and the path zigzags.
- **s7.c14**: Mettez vos variables à l'échelle, et il descend tout droit.  
  _EN:_ Scale your features, and it heads straight down.
- **s8.c15**: Avec des millions de lignes, les modèles estiment le gradient sur un petit lot aléatoire.  
  _EN:_ With millions of rows, models estimate the gradient from a small random batch.
- **s8.c16**: Chaque pas est un peu bruité, mais bien moins coûteux.  
  _EN:_ Each step is a bit noisy, but much cheaper.
- **s9.c17**: En résumé : mesurez le gradient, descendez d'un pas, recommencez.  
  _EN:_ Recap: measure the gradient, step downhill, repeat.
- **s9.c18**: Choisissez le taux d'apprentissage avec soin, et mettez vos variables à l'échelle.  
  _EN:_ Choose the learning rate with care, and scale your features.
- **s9.c19**: Abonnez-vous pour plus de machine learning, visualisé.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

French:

> La descente de gradient, visualisée.
>
> La plupart des modèles n'ont pas de formule pour leurs meilleurs paramètres. Ils apprennent en descendant : mesurer le gradient, faire un pas à l'opposé, recommencer.
>
> La vidéo reprend les 40 appartements de la régression linéaire : on voit la descente de gradient retrouver la réponse de la formule, à un centime par mètre carré près, en 32 pas.
>
> Deux leçons pratiques : le taux d'apprentissage décide si l'on rampe, si l'on converge ou si l'on s'envole, et des variables non mises à l'échelle étirent le bol, si bien que le chemin zigzague.
>
> #MachineLearning #DataScience #DescenteDeGradient #DeepLearning #Formation

English:

> Gradient descent, visualised.
>
> Most models have no formula for their best settings. They learn by walking downhill: measure the gradient, take a step against it, repeat.
>
> The video uses the same 40 flats as the linear regression one, so you can watch gradient descent find the answer the formula gives: within a penny per square metre after 32 steps.
>
> Two practical lessons: the learning rate decides whether you creep, settle or fly off, and unscaled features stretch the bowl so the path zigzags.
>
> #MachineLearning #DataScience #GradientDescent #DeepLearning #Apprenticeships

**Note:** "à un centime par mètre carré près" = "within a cent per square metre".
