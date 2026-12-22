# Back-translation: Logistic regression (8f, French)

Each line: the French text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "vous". Log loss stays "log loss" (usual in French ML); the cut-off is "seuil"; expected goals "buts attendus (xG)". No money or units to change (metres).

The English line "Choose the cut-off the way we did for precision and recall: by the cost of each mistake" is translated as "Choose the cut-off by the cost of each mistake" (no references to other videos).

- **lesson.title**: Régression logistique  
  _EN:_ Logistic regression
- **lesson.titleHighlight**: logistique  
  _EN:_ Logistic
- **category**: Apprentissage supervisé  
  _EN:_ Supervised learning
- **thumb.title**: D'une droite à une probabilité  
  _EN:_ From a straight line to a probability
- **thumb.highlight**: probabilité  
  _EN:_ probability
- **thumb.tagline**: Machine learning, visualisé  
  _EN:_ Machine learning, visualised
- **obj.1**: Expliquer pourquoi une droite ne peut pas modéliser une probabilité, et comment la sigmoïde corrige cela.  
  _EN:_ Explain why a straight line can't model a probability, and how the sigmoid fixes it.
- **obj.2**: Lire une probabilité sur une courbe ajustée et interpréter un rapport de cotes.  
  _EN:_ Read a probability off a fitted curve and interpret an odds ratio.
- **obj.3**: Décrire la log loss, le seuil et la frontière de décision linéaire.  
  _EN:_ Describe log loss, the cut-off and the linear decision boundary.
- **stage.hook**: La question  
  _EN:_ The question
- **stage.definition**: L'idée  
  _EN:_ The idea
- **stage.principle**: La lecture  
  _EN:_ Reading it
- **stage.mechanism**: L'apprentissage  
  _EN:_ How it learns
- **stage.configuration**: Décider  
  _EN:_ Deciding
- **stage.application**: En pratique  
  _EN:_ In practice
- **stage.summary**: Récapitulatif  
  _EN:_ Recap
- **axis.distance**: Distance au but (m)  
  _EN:_ Distance from goal (m)
- **axis.chance**: Chance de marquer  
  _EN:_ Chance of scoring
- **axis.chanceShort**: Chance  
  _EN:_ Chance
- **axis.angle**: Angle par rapport à l'axe (°)  
  _EN:_ Angle off centre (°)
- **lbl.goal**: BUT  
  _EN:_ GOAL
- **lbl.miss**: RATÉ  
  _EN:_ MISS
- **lbl.impossible**: IMPOSSIBLE : SOUS 0 %  
  _EN:_ IMPOSSIBLE: BELOW 0%
- **lbl.predictGoal**: BUT PRÉDIT  
  _EN:_ PREDICT GOAL
- **lbl.goalHud**: ● BUT  
  _EN:_ ● GOAL
- **lbl.missHud**: ● RATÉ  
  _EN:_ ● MISS
- **hud.logloss**: LOG LOSS  
  _EN:_ LOG LOSS
- **hud.odds**: COTE × PAR MÈTRE  
  _EN:_ ODDS × PER METRE
- **eq.distance**: distance  
  _EN:_ distance
- **eq.slope**: −0,19  
  _EN:_ -0.19
- **eq.intercept**:  + 2,15  
  _EN:_  + 2.15
- **card.xg.title**: Football  
  _EN:_ Football
- **card.xg.tag**: BUTS ATTENDUS (xG)  
  _EN:_ EXPECTED GOALS
- **card.xg.body**: La chance que chaque tir soit marqué, selon l'endroit d'où il part.  
  _EN:_ The chance each shot scores, from where it was taken.
- **card.credit.title**: Banque  
  _EN:_ Banking
- **card.credit.tag**: SCORING DE CRÉDIT  
  _EN:_ CREDIT SCORING
- **card.credit.body**: La chance qu'un prêt soit remboursé. Chaque poids s'explique facilement.  
  _EN:_ The chance a loan is repaid. Each weight is easy to explain.
- **s2.label**: Une droite  
  _EN:_ Straight line
- **s2.title**: La droite ne tient pas  
  _EN:_ A straight line breaks
- **s2.highlight**: ne tient pas  
  _EN:_ breaks
- **s3.label**: La sigmoïde  
  _EN:_ The sigmoid
- **s3.title**: Courbez-la en S  
  _EN:_ Bend it into an S
- **s3.highlight**: en S  
  _EN:_ an S
- **s4.label**: La lecture  
  _EN:_ Reading it
- **s4.title**: Lisez une probabilité  
  _EN:_ Read off a probability
- **s4.highlight**: probabilité  
  _EN:_ probability
- **s5.label**: Log loss  
  _EN:_ Log loss
- **s5.title**: Punir les erreurs sûres d'elles  
  _EN:_ Punish confident mistakes
  
  **Note:** "Punish self-assured mistakes."
- **s5.highlight**: erreurs sûres d'elles  
  _EN:_ confident mistakes
- **s6.label**: À l'intérieur  
  _EN:_ Inside
- **s6.title**: Une droite à l'intérieur  
  _EN:_ A straight line inside
- **s6.highlight**: à l'intérieur  
  _EN:_ inside
- **s7.label**: Seuil  
  _EN:_ Cut-off
- **s7.title**: De la chance à la décision  
  _EN:_ From chance to decision
- **s7.highlight**: décision  
  _EN:_ decision
- **s8.label**: Deux variables  
  _EN:_ Two inputs
- **s8.title**: Une frontière droite  
  _EN:_ A straight boundary
- **s8.highlight**: droite  
  _EN:_ straight
- **s9.label**: En pratique  
  _EN:_ In practice
- **s9.title**: Où l'utilise-t-on ?  
  _EN:_ Where it's used
- **s9.highlight**: l'utilise-t-on  
  _EN:_ used
- **s10.label**: Récapitulatif  
  _EN:_ Recap
- **s10.title**: La régression logistique en bref  
  _EN:_ Logistic regression in short
- **s10.highlight**: en bref  
  _EN:_ in short
- **s10.i1**: Une droite à l'intérieur  
  _EN:_ A straight line inside
- **s10.i2**: Une sigmoïde la transforme en probabilité  
  _EN:_ A sigmoid squeezes it into a probability
- **s10.i3**: Entraînée en minimisant la log loss  
  _EN:_ Trained by minimising log loss
- **s10.i4**: Un seuil transforme les chances en décisions  
  _EN:_ A cut-off turns chances into decisions
- **s1.c1**: Voici {n} tirs au but, et pour chacun, s'il est entré.  
  _EN:_ Here are {n} shots at goal, and whether each one went in.
- **s1.c2**: Peut-on prédire la chance qu'un tir soit marqué, d'après la distance d'où il part ?  
  _EN:_ Can we predict the chance a shot scores, from how far out it was taken?
- **s2.c3**: Une droite ne fonctionne pas. De loin, elle prédit une chance inférieure à zéro, ce qui est impossible.  
  _EN:_ A straight line doesn't work. Far out, it predicts a chance below zero, which is impossible.
- **s3.c4**: La régression logistique courbe la droite en forme de S, et la courbe reste toujours entre zéro et un.  
  _EN:_ Logistic regression bends the line into an S-shaped curve that always stays between zero and one.
- **s3.c5**: Cette courbe s'appelle la sigmoïde.  
  _EN:_ The curve is called the sigmoid.
- **s4.c6**: Lisez-la ainsi : un tir à {d} mètres est marqué environ {p} du temps.  
  _EN:_ Read it like this: a shot from {d} metres scores about {p} of the time.
- **s5.c7**: L'entraînement ajuste la courbe pour donner de fortes chances aux tirs marqués, et de faibles chances aux tirs ratés.  
  _EN:_ Training adjusts the curve to give high chances to the shots that scored, and low chances to the misses.
- **s5.c8**: Les mauvaises réponses données avec assurance sont les plus punies. Cette pénalité s'appelle la log loss.  
  _EN:_ Confident wrong answers are punished hardest. This penalty is called log loss.
- **s6.c9**: À l'intérieur, c'est toujours une droite, une somme pondérée des variables. La sigmoïde la transforme en probabilité.  
  _EN:_ Inside, it's still a straight line, a weighted sum of the inputs. The sigmoid squeezes it into a probability.
- **s6.c10**: Chaque mètre de plus multiplie la cote de marquer par {oddsRatio}.  
  _EN:_ Each extra metre multiplies the odds of scoring by {oddsRatio}.
- **s7.c11**: Pour répondre par oui ou non, choisissez un seuil. À cinquante pour cent, les tirs à moins de {boundary} mètres sont prédits comme buts.  
  _EN:_ To make a yes-or-no call, pick a cut-off. At fifty percent, shots from inside {boundary} metres are predicted goals.
- **s7.c12**: Choisissez le seuil selon le coût de chaque erreur.  
  _EN:_ Choose the cut-off the way we did for precision and recall: by the cost of each mistake.
  
  **Note:** "Choose the cut-off by the cost of each mistake."
- **s8.c13**: Avec deux variables, comme la distance et l'angle, la frontière entre buts et tirs ratés devient une droite.  
  _EN:_ With two inputs, like distance and angle, the boundary between goals and misses becomes a straight line.
- **s8.c14**: C'est pourquoi on dit que la régression logistique est un classifieur linéaire.  
  _EN:_ That's why logistic regression is called a linear classifier.
- **s9.c15**: C'est l'idée derrière les buts attendus au football, et on l'utilise pour noter les demandes de prêt, car ses poids s'expliquent facilement.  
  _EN:_ It's the idea behind expected goals in football, and it's used to score loan applications, because its weights are easy to explain.
- **s10.c16**: En résumé : une droite à l'intérieur, une sigmoïde à l'extérieur, un entraînement avec la log loss, et un seuil pour décider.  
  _EN:_ Recap: a straight line inside, a sigmoid outside, trained with log loss, and a cut-off to decide.
- **s10.c17**: Abonnez-vous pour plus de machine learning, visualisé.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

French:

> D'une droite à une probabilité.
>
> Prédire un résultat oui/non, par exemple si un tir au but est marqué, avec une droite ne marche pas : assez loin, elle prédit une chance inférieure à zéro.
>
> La régression logistique garde la droite à l'intérieur (une somme pondérée des variables) et la fait passer dans une courbe en S, la sigmoïde : chaque prédiction devient une probabilité entre 0 et 1. On l'entraîne en minimisant la log loss, qui punit le plus les mauvaises réponses données avec assurance.
>
> Sur l'échantillon de 100 tirs de la vidéo, chaque mètre de plus multiplie la cote de marquer par 0,83, et avec un seuil de 50 %, les tirs à moins de 11,2 mètres sont prédits comme buts. La même idée est derrière les buts attendus (xG) au football et le scoring de crédit en banque.
>
> Les tirs sont simulés à des fins pédagogiques ; chaque chiffre est calculé et vérifié avec scikit-learn.
>
> #MachineLearning #DataScience #RégressionLogistique #Classification #IntelligenceArtificielle

English:

> From a straight line to a probability.
>
> Predicting a yes/no outcome, like whether a shot at goal scores, with a straight line fails: far enough out, it predicts a chance below zero.
>
> Logistic regression keeps the straight line inside (a weighted sum of the inputs) and squeezes it through an S-shaped curve, the sigmoid, so every prediction is a probability between 0 and 1. It's trained by minimising log loss, which punishes confident wrong answers hardest.
>
> In the video's sample of 100 shots, each extra metre multiplies the odds of scoring by 0.83, and at a 50% cut-off shots from inside 11.2 metres are predicted goals. The same idea powers expected goals in football and credit scoring in banking.
>
> The shots are simulated for teaching; every number is computed and cross-checked against scikit-learn.
>
> #MachineLearning #DataScience #LogisticRegression #Classification #Apprenticeships
