# Back-translation: Linear Regression (2f, French)

Each line: the French text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Setting: euros (€) with the same figures as the English pounds; rents of about €15 per m² a month are realistic in large French and German cities.

Address form: "vous". "R squared" is said "R carré".

- **lesson.title**: Régression linéaire  
  _EN:_ Linear Regression
- **lesson.titleHighlight**: Régression  
  _EN:_ Regression
- **category**: Apprentissage supervisé  
  _EN:_ Supervised learning
- **thumb.title**: Comment une droite apprend des données  
  _EN:_ How a line learns from data
- **thumb.highlight**: droite  
  _EN:_ line
- **thumb.tagline**: Machine learning, visualisé  
  _EN:_ Machine learning, visualised
- **obj.1**: Expliquer ce que signifient la pente et l'ordonnée à l'origine d'une droite ajustée.  
  _EN:_ Explain what the slope and intercept of a fitted line mean.
- **obj.2**: Décrire les moindres carrés : la droite qui minimise la somme des résidus au carré.  
  _EN:_ Describe least squares: the line that minimises the sum of squared residuals.
- **obj.3**: Prédire avec une droite ajustée, lire le R², et repérer valeurs aberrantes, courbure et extrapolation.  
  _EN:_ Use a fitted line to predict, read R², and recognise outliers, curvature and extrapolation.
- **stage.hook**: La question  
  _EN:_ The question
- **stage.definition**: L'idée  
  _EN:_ The idea
- **stage.principle**: Moindres carrés  
  _EN:_ Least squares
- **stage.mechanism**: Comment ça marche  
  _EN:_ How it works
- **stage.configuration**: Qualité de l'ajustement  
  _EN:_ Fit quality
- **stage.application**: Prédire  
  _EN:_ Predicting
- **stage.limitations**: Limites  
  _EN:_ Limitations
- **stage.summary**: Récapitulatif  
  _EN:_ Recap
- **hud.flats**: APPARTEMENTS  
  _EN:_ FLATS
- **hud.total**: Σe²  
  _EN:_ Σe²
- **hud.slope**: PENTE €/m²  
  _EN:_ SLOPE £/m²
- **hud.intercept**: ORIGINE €  
  _EN:_ INTERCEPT £
  
  **Note:** "ORIGINE" is short for "ordonnée à l'origine" (intercept), to fit the panel.
- **axis.area**: Surface (m²)  
  _EN:_ Floor area (m²)
- **axis.rent**: Loyer (€ par mois)  
  _EN:_ Rent (£ per month)
- **tick.yPrefix**:   
  _EN:_ £
- **tick.ySuffix**:  €  
  _EN:_ 
- **unit.area**:  m²  
  _EN:_  m²
- **eq.rent**: loyer  
  _EN:_ rent
- **eq.intercept**: origine  
  _EN:_ intercept
- **eq.slope**: pente  
  _EN:_ slope
- **eq.area**: surface  
  _EN:_ area
- **eq.explained**: expliquée  
  _EN:_ explained
- **eq.total**: totale  
  _EN:_ total
- **bar.total**: Variation totale du loyer  
  _EN:_ Total variation in rent
- **bar.explained**: Expliquée par la droite  
  _EN:_ Explained by the line
- **s2.label**: L'idée  
  _EN:_ The idea
- **s2.title**: Ajuster une droite  
  _EN:_ Fit a straight line
- **s2.highlight**: droite  
  _EN:_ straight line
- **s3.label**: Erreurs  
  _EN:_ Errors
- **s3.title**: Chaque point rate un peu  
  _EN:_ Every point misses a little
- **s3.highlight**: rate  
  _EN:_ misses
- **s4.label**: Moindres carrés  
  _EN:_ Least squares
- **s4.title**: Élevez au carré, additionnez  
  _EN:_ Square the errors, add them up
- **s4.highlight**: au carré  
  _EN:_ Square
- **s5.label**: Recherche  
  _EN:_ Searching
- **s5.title**: Trouvez le plus petit total  
  _EN:_ Find the smallest total
- **s5.highlight**: plus petit  
  _EN:_ smallest
- **s6.label**: La réponse  
  _EN:_ The answer
- **s6.title**: Pente et ordonnée à l'origine  
  _EN:_ Slope and intercept
- **s6.highlight**: Pente  
  _EN:_ Slope
- **s7.label**: Prédire  
  _EN:_ Predicting
- **s7.title**: Lisez la droite  
  _EN:_ Read the line
- **s7.highlight**: Lisez  
  _EN:_ Read
- **s8.label**: Qualité de l'ajustement  
  _EN:_ Fit quality
- **s8.title**: L'ajustement est-il bon ?  
  _EN:_ How good is the fit?
- **s8.highlight**: bon  
  _EN:_ How good
- **s9.label**: Limites  
  _EN:_ Limitations
- **s9.title**: Quand la droite se trompe  
  _EN:_ Where lines go wrong
- **s9.highlight**: se trompe  
  _EN:_ go wrong
- **s9.outlier**: ABERRANT  
  _EN:_ OUTLIER
- **s9.curve**: COURBE  
  _EN:_ CURVE
- **s9.far**: TROP LOIN  
  _EN:_ TOO FAR
- **s10.label**: Récapitulatif  
  _EN:_ Recap
- **s10.title**: La régression linéaire en bref  
  _EN:_ Linear regression in short
- **s10.highlight**: en bref  
  _EN:_ in short
- **s10.i1**: Ajustez la droite qui minimise les erreurs au carré  
  _EN:_ Fit the line that minimises the squared errors
- **s10.i2**: Pente : variation de y par unité de x  
  _EN:_ Slope: change in y for each unit of x
- **s10.i3**: Prédisez en lisant la droite  
  _EN:_ Predict by reading the line
- **s10.i4**: Vérifiez le R², les valeurs aberrantes, les courbes et le domaine  
  _EN:_ Check R², outliers, curves and range
- **s1.c1**: Voici {n} appartements. Plus ils sont grands, plus le loyer est élevé.  
  _EN:_ Here are {n} flats. Bigger flats cost more to rent.
- **s1.c2**: Mais de combien, pour chaque mètre carré en plus ?  
  _EN:_ But how much more, for every extra square metre?
- **s2.c3**: La régression linéaire trace la droite qui suit le mieux les données.  
  _EN:_ Linear regression draws the straight line that best follows the data.
- **s2.c4**: La droite a deux nombres : son point de départ, l'ordonnée à l'origine, et sa raideur, la pente.  
  _EN:_ The line has two numbers: where it starts, the intercept, and how steeply it climbs, the slope.
- **s3.c5**: Aucune droite ne passe par tous les points.  
  _EN:_ No line passes through every point.
- **s3.c6**: L'écart entre un point et la droite est son erreur, appelée résidu.  
  _EN:_ The gap between a point and the line is its error, called a residual.
- **s4.c7**: Élevez chaque erreur au carré, pour que les grands écarts comptent bien plus que les petits, puis additionnez-les.  
  _EN:_ Square each error, so big misses count much more than small ones, and add them up.
- **s4.c8**: La meilleure droite est celle qui a le plus petit total. Ce sont les moindres carrés.  
  _EN:_ The best line is the one with the smallest total. That's least squares.
- **s5.c9**: Inclinez trop la droite, dans un sens ou dans l'autre, et le total grandit.  
  _EN:_ Tilt the line too far either way, and the total grows.
- **s5.c10**: Avec la meilleure droite, le total est le plus petit possible.  
  _EN:_ At the best line, the total is as small as it can be.
- **s6.c11**: Ici, la pente est de {slope} € par mètre carré.  
  _Spoken:_ Ici, la pente est de {slope} euros par mètre carré.  
  _EN:_ Here, the slope is £{slope} per square metre.  
  _Spoken:_ Here, the slope is {slope} pounds per square metre.
- **s6.c12**: Chaque mètre carré en plus ajoute donc environ {slope_int} € par mois.  
  _Spoken:_ Chaque mètre carré en plus ajoute donc environ {slope_int} euros par mois.  
  _EN:_ So each extra square metre adds about £{slope_int} a month.  
  _Spoken:_ So each extra square metre adds about {slope_int} pounds a month.
- **s7.c13**: Pour prédire, lisez la droite : un appartement de {x_new} m² devrait se louer environ {y_new} €.  
  _Spoken:_ Pour prédire, lisez la droite : un appartement de {x_new} mètres carrés devrait se louer environ {y_new} euros.  
  _EN:_ To predict, read the line: a {x_new} m² flat should rent for about £{y_new}.  
  _Spoken:_ To predict, read the line: a {x_new} square metre flat should rent for about {y_new} pounds.
- **s8.c14**: Le R² indique quelle part de la variation la droite explique.  
  _Spoken:_ Le R carré indique quelle part de la variation la droite explique.  
  _EN:_ R² tells you how much of the variation the line explains.  
  _Spoken:_ R squared tells you how much of the variation the line explains.
- **s8.c15**: Ici, {r2_percent} : la surface explique l'essentiel des écarts de loyer, mais pas tout.  
  _EN:_ Here it's {r2_percent}: size explains most of the difference in rent, but not all of it.
- **s9.c16**: Attention : un seul point extrême peut tirer la droite.  
  _EN:_ Watch out: one extreme point can drag the line.
- **s9.c17**: Une droite ne peut pas suivre une courbe.  
  _EN:_ A straight line can't follow a curve.
- **s9.c18**: Et les prédictions loin de vos données sont des paris.  
  _EN:_ And predictions far outside your data are guesses.
  
  **Note:** "Paris" means "bets" (guesses).
- **s10.c19**: En résumé : ajustez la droite qui minimise les erreurs au carré, lisez la pente, vérifiez le R².  
  _Spoken:_ En résumé : ajustez la droite qui minimise les erreurs au carré, lisez la pente, vérifiez le R carré.  
  _EN:_ Recap: fit the line that minimises the squared errors, read the slope, check R².  
  _Spoken:_ Recap: fit the line that minimises the squared errors, read the slope, check R squared.
- **s10.c20**: Abonnez-vous pour plus de machine learning, visualisé.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

French:

> La régression linéaire, visualisée.
>
> L'idée est simple : tracer la droite qui suit le mieux les données. « Le mieux » a un sens précis : élever chaque erreur au carré, les additionner, et choisir la droite au plus petit total. Ce sont les moindres carrés.
>
> Dans cet exemple, 40 appartements : chaque mètre carré en plus ajoute environ 15 € de loyer par mois, et la surface explique 87 % de la variation. Chaque chiffre de la vidéo vient d'un vrai ajustement, vérifié avec scikit-learn.
>
> Trois pièges à surveiller : les valeurs aberrantes qui tirent la droite, les relations courbes, et les prédictions loin de vos données.
>
> #MachineLearning #DataScience #RegressionLineaire #Statistiques #Formation

English:

> Linear regression, visualised.
>
> The idea is simple: draw the straight line that best follows the data. "Best" has a precise meaning: square every error, add them up, and pick the line with the smallest total. That's least squares.
>
> In this example, 40 flats: each extra square metre adds about £15 a month in rent, and size explains 87% of the variation. Every number in the video comes from a real fit, cross-checked against scikit-learn.
>
> Three things to watch for: outliers that drag the line, curved patterns, and predictions far outside your data.
>
> #MachineLearning #DataScience #LinearRegression #Statistics #Apprenticeships
