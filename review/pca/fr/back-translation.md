# Back-translation: Principal component analysis (7f, French)

Each line: the French text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Setting: the spend example is relabelled in euros (€). Only the PC1 weights are shown, so no figures change.

Address form: "vous". PCA is "ACP" (analyse en composantes principales); PC1/PC2 are "CP1/CP2".

- **lesson.title**: Analyse en composantes principales  
  _EN:_ Principal component analysis
- **lesson.titleHighlight**: composantes  
  _EN:_ component
- **category**: Apprentissage non supervisé  
  _EN:_ Unsupervised learning
- **thumb.title**: L'ACP : moins de colonnes, même histoire  
  _EN:_ PCA: fewer columns, same story
- **thumb.highlight**: moins de colonnes  
  _EN:_ fewer columns
- **thumb.tagline**: Machine learning, visualisé  
  _EN:_ Machine learning, visualised
- **obj.1**: Décrire une composante principale comme la direction de plus grande dispersion.  
  _EN:_ Describe a principal component as the direction of most spread.
- **obj.2**: Lire la variance expliquée pour choisir combien de composantes garder.  
  _EN:_ Read variance explained to choose how many components to keep.
- **obj.3**: Standardiser les variables avant l'ACP, et connaître ses limites.  
  _EN:_ Standardise features before PCA, and know its limits.
- **stage.hook**: La question  
  _EN:_ The question
- **stage.definition**: L'idée  
  _EN:_ The idea
- **stage.principle**: Projeter  
  _EN:_ Projecting
- **stage.mechanism**: Deuxième composante  
  _EN:_ Second component
- **stage.application**: Beaucoup de colonnes  
  _EN:_ Many columns
- **stage.configuration**: D'abord l'échelle  
  _EN:_ Scale first
- **stage.limitations**: Compromis  
  _EN:_ Trade-offs
- **stage.summary**: Récapitulatif  
  _EN:_ Recap
- **axis.height**: Taille (cm)  
  _EN:_ Height (cm)
- **axis.span**: Envergure (cm)  
  _EN:_ Arm span (cm)
- **axis.component**: Composante  
  _EN:_ Component
- **axis.variation**: Variation expliquée  
  _EN:_ Variation explained
- **pc1**: CP1  
  _EN:_ PC1
- **pc2**: CP2  
  _EN:_ PC2
- **hud.spread**: DISPERSION (CM)  
  _EN:_ SPREAD (CM)
- **hud.kept**: CONSERVÉ  
  _EN:_ KEPT
- **hud.weights**: POIDS DE CP1  
  _EN:_ PC1 WEIGHTS
- **digit.title**: UN CHIFFRE MANUSCRIT  
  _EN:_ ONE HANDWRITTEN DIGIT
- **digit.caption**: 8 × 8 pixels = 64 colonnes  
  _EN:_ 8 × 8 pixels = 64 columns
- **scree.keep**: composantes :  
  _EN:_ components:
- **digit.n0**: 0  
  _EN:_ 0
- **digit.n1**: 1  
  _EN:_ 1
- **digit.n4**: 4  
  _EN:_ 4
- **digit.n6**: 6  
  _EN:_ 6
- **bar.rawSpend**: Dépenses (€), brutes  
  _EN:_ Spend (£), unscaled
- **bar.rawDisc**: Usage des remises (%), brut  
  _EN:_ Discount use (%), unscaled
- **bar.stdSpend**: Dépenses, standardisées  
  _EN:_ Spend, standardised
- **bar.stdDisc**: Usage des remises, standardisé  
  _EN:_ Discount use, standardised
- **weights.title**: CHIFFRES : CP1 EST UN MÉLANGE  
  _EN:_ DIGITS: PC1 IS A BLEND
- **weights.caption**: poids de chacun des 64 pixels  
  _EN:_ weight of each of the 64 pixels
- **eq.height**: taille  
  _EN:_ height
- **eq.span**: envergure  
  _EN:_ arm span
- **s2.label**: Plus grande dispersion  
  _EN:_ Most spread
- **s2.title**: Trouvez la direction de plus grande dispersion  
  _EN:_ Find the direction of most spread
- **s2.highlight**: plus grande dispersion  
  _EN:_ most spread
- **s3.label**: Projeter  
  _EN:_ Projecting
- **s3.title**: Un nombre au lieu de deux  
  _EN:_ One number instead of two
- **s3.highlight**: Un nombre  
  _EN:_ One number
- **s4.label**: Deuxième composante  
  _EN:_ Second component
- **s4.title**: À angle droit  
  _EN:_ At right angles
- **s4.highlight**: angle droit  
  _EN:_ right angles
- **s5.label**: Beaucoup de colonnes  
  _EN:_ Many columns
- **s5.title**: Quelques composantes portent l'essentiel  
  _EN:_ A few components carry most
- **s5.highlight**: l'essentiel  
  _EN:_ most
- **s6.label**: Voir des groupes  
  _EN:_ Seeing groups
- **s6.title**: 64 colonnes, vues en 2  
  _EN:_ 64 columns, seen in 2
- **s6.highlight**: vues en 2  
  _EN:_ seen in 2
- **s7.label**: D'abord l'échelle  
  _EN:_ Scale first
- **s7.title**: Les euros écrasent les pourcentages  
  _EN:_ Pounds swamp percentages
  
  **Note:** "Euros crush percentages."
- **s7.highlight**: écrasent  
  _EN:_ swamp
- **s8.label**: Compromis  
  _EN:_ Trade-offs
- **s8.title**: Plus difficile à expliquer  
  _EN:_ Harder to explain
- **s8.highlight**: expliquer  
  _EN:_ explain
- **s9.label**: Récapitulatif  
  _EN:_ Recap
- **s9.title**: L'ACP en bref  
  _EN:_ PCA in short
- **s9.highlight**: en bref  
  _EN:_ in short
- **s9.i1**: Trouvez les directions de plus grande dispersion  
  _EN:_ Find the directions of most spread
- **s9.i2**: Chacune est à angle droit de la précédente  
  _EN:_ Each is at right angles to the last
- **s9.i3**: Gardez les quelques premières composantes  
  _EN:_ Keep the top few components
- **s9.i4**: Standardisez d'abord vos variables  
  _EN:_ Standardise your features first
- **s1.c1**: Les vrais jeux de données peuvent avoir des centaines de colonnes, et beaucoup disent presque la même chose, comme la taille et l'envergure d'une personne.  
  _EN:_ Real datasets can have hundreds of columns, and many say almost the same thing, like a person's height and arm span.
- **s1.c2**: Peut-on garder l'histoire, et supprimer la répétition ?  
  _EN:_ Can we keep the story, and drop the repetition?
- **s2.c3**: Cherchez la direction dans laquelle les données s'étalent le plus.  
  _EN:_ Look for the direction where the data spreads out the most.
- **s2.c4**: C'est la première composante principale.  
  _EN:_ That's the first principal component.
- **s3.c5**: Projetez chaque point sur cette droite, et un nombre remplace deux.  
  _EN:_ Project every point onto that line, and one number replaces two.
- **s3.c6**: Ici, elle conserve {pc1} de la variation.  
  _EN:_ Here, it keeps {pc1} of the variation.
- **s4.c7**: La deuxième composante est à angle droit de la première, et capte ce qui reste.  
  _EN:_ The second component is at right angles to the first, and captures what's left.
- **s4.c8**: Ensemble, elles décrivent entièrement les données, simplement sous un meilleur angle.  
  _EN:_ Together, they describe the data fully, just from a better angle.
- **s5.c9**: Prenons maintenant des images de chiffres manuscrits : 8 pixels sur 8, soit {d} colonnes.  
  _EN:_ Now take images of handwritten digits: 8 by 8 pixels, so {d} columns.
- **s5.c10**: Les premières composantes portent l'essentiel de l'information.  
  _EN:_ The first few components carry most of the information.
- **s5.c11**: Ici, {k} composantes en conservent {cum}.  
  _EN:_ Here, {k} components keep {cum} of it.
- **s6.c12**: Réduisez à deux composantes, et vous pouvez enfin les voir, et repérer des groupes.  
  _EN:_ Squash it down to two components, and you can finally see it, and spot groups.
- **s7.c13**: Comme le K-means, l'ACP est sensible aux unités. Les euros écrasent les pourcentages.  
  _EN:_ Like K-means, PCA is sensitive to units. Pounds swamp percentages.
- **s7.c14**: Standardisez d'abord vos variables.  
  _EN:_ Standardise your features first.
- **s8.c15**: Le revers : chaque composante est un mélange des colonnes d'origine, donc plus difficile à expliquer.  
  _EN:_ The catch: each component is a blend of the original columns, so it's harder to explain.
- **s8.c16**: Et l'ACP ne trouve que des tendances en ligne droite.  
  _EN:_ And PCA only finds straight-line patterns.
- **s9.c17**: En résumé : trouvez les directions de plus grande dispersion, gardez les premières, et mettez d'abord à l'échelle.  
  _EN:_ Recap: find the directions of most spread, keep the top few, and scale first.
- **s9.c18**: Abonnez-vous pour plus de machine learning, visualisé.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

French:

> L'ACP : moins de colonnes, même histoire.
>
> Beaucoup de colonnes disent presque la même chose, comme la taille et l'envergure. L'analyse en composantes principales (ACP) trouve la direction dans laquelle les données s'étalent le plus, et y projette chaque point : un nombre au lieu de deux, qui conserve 96 % de la variation.
>
> Sur 1 797 chiffres manuscrits (8 × 8 pixels, soit 64 colonnes), 10 composantes conservent 74 % de la variation, et 2 suffisent pour voir les chiffres former des groupes.
>
> Deux mises en garde : standardisez d'abord, sinon la colonne aux plus grandes unités prend le dessus ; et chaque composante est un mélange des colonnes d'origine, donc plus difficile à expliquer.
>
> Les chiffres sont le vrai jeu de données de scikit-learn ; chaque valeur est calculée et vérifiée avec scikit-learn.
>
> #MachineLearning #DataScience #ACP #ReductionDeDimension #Formation

English:

> PCA: fewer columns, same story.
>
> Many columns say almost the same thing. Height and arm span, for example. Principal component analysis finds the direction where the data spreads out most, and projects each point onto it: one number instead of two, keeping 96% of the variation.
>
> On 1,797 handwritten digits (8×8 pixels, so 64 columns), 10 components keep 74% of the variation, and just 2 are enough to see the digits form groups.
>
> Two cautions: standardise first, or the column with the biggest units takes over, and remember each component is a blend of the original columns, so it's harder to explain.
>
> The digits are scikit-learn's real dataset; every figure is computed and cross-checked against scikit-learn.
>
> #MachineLearning #DataScience #PCA #DimensionalityReduction #Apprenticeships
