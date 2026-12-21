# Back-translation: Gradient Descent (3g, German)

Each line: the German text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Setting: euros (€) with the same figures as the English pounds; rents of about €15 per m² a month are realistic in large French and German cities.

Address form: "du". "Mini-Batch" is kept (usual in German ML), explained once as "kleiner Zufallsstapel".

- **lesson.title**: Gradientenabstieg  
  _EN:_ Gradient Descent
- **lesson.titleHighlight**: Gradientenabstieg  
  _EN:_ Descent
- **category**: Optimierung  
  _EN:_ Optimisation
- **thumb.title**: Wie Modelle lernen: bergab gehen  
  _EN:_ How models learn: walking downhill
- **thumb.highlight**: bergab  
  _EN:_ downhill
- **thumb.tagline**: Machine Learning, visualisiert  
  _EN:_ Machine learning, visualised
- **obj.1**: Die Verlustfläche erklären und den Gradienten als lokale Richtung des steilsten Anstiegs.  
  _EN:_ Explain the loss surface and the gradient as the local direction of steepest increase.
- **obj.2**: Die Schritte des Gradientenabstiegs und den Einfluss der Lernrate nachvollziehen.  
  _EN:_ Trace gradient descent steps and the effect of the learning rate.
- **obj.3**: Erklären, warum Skalierung und Mini-Batches in der Praxis wichtig sind.  
  _EN:_ Explain why feature scaling and mini-batches matter in practice.
- **stage.hook**: Die Frage  
  _EN:_ The question
- **stage.definition**: Die Idee  
  _EN:_ The idea
- **stage.principle**: Der Gradient  
  _EN:_ The gradient
- **stage.mechanism**: So funktioniert's  
  _EN:_ How it works
- **stage.configuration**: Lernrate  
  _EN:_ Learning rate
- **stage.application**: In der Praxis  
  _EN:_ In practice
- **stage.limitations**: Fallstricke  
  _EN:_ Pitfalls
- **stage.summary**: Zusammenfassung  
  _EN:_ Recap
- **hud.flats**: WOHNUNGEN  
  _EN:_ FLATS
- **hud.step**: SCHRITT  
  _EN:_ STEP
- **hud.slope**: STEIGUNG €/m²  
  _EN:_ SLOPE £/m²
- **axis.area**: Wohnfläche (m²)  
  _EN:_ Floor area (m²)
- **axis.rent**: Miete (€ pro Monat)  
  _EN:_ Rent (£ per month)
- **tick.yPrefix**:   
  _EN:_ £
- **tick.ySuffix**:  €  
  _EN:_ 
- **axis.slope**: Steigung (€ pro m²)  
  _EN:_ Slope (£ per m²)
- **axis.error**: Fehler  
  _EN:_ Error
- **axis.w**: Steigung (skalierte Fläche)  
  _EN:_ Slope (scaled area)
- **axis.a**: Achsenabschnitt (€)  
  _EN:_ Intercept (£)
- **axis.wArea**: Gewicht Fläche  
  _EN:_ Area weight
- **axis.wFloor**: Gewicht Stockwerk  
  _EN:_ Floor weight
- **s2.label**: Die Verlustkurve  
  _EN:_ The loss curve
- **s2.title**: Der Fehler bildet ein Tal  
  _EN:_ Error forms a valley
- **s2.highlight**: Tal  
  _EN:_ valley
- **s3.label**: Der Gradient  
  _EN:_ The gradient
- **s3.title**: Spür das Gefälle  
  _EN:_ Feel the slope
- **s3.highlight**: Gefälle  
  _EN:_ slope
- **s4.label**: Ein Schritt  
  _EN:_ Take a step
- **s4.title**: Schritt bergab  
  _EN:_ Step downhill
- **s4.highlight**: bergab  
  _EN:_ downhill
- **s5.label**: Lernrate  
  _EN:_ Learning rate
- **s5.title**: Wie groß ist der Schritt?  
  _EN:_ How big a step?
- **s5.highlight**: Wie groß  
  _EN:_ How big
- **s5.small**: ZU KLEIN  
  _EN:_ TOO SMALL
- **s5.good**: GUT  
  _EN:_ GOOD
- **s5.large**: ZU GROSS  
  _EN:_ TOO LARGE
- **s6.label**: Zwei Parameter  
  _EN:_ Two settings
- **s6.title**: Aus dem Tal wird eine Schüssel  
  _EN:_ The valley becomes a bowl
- **s6.highlight**: Schüssel  
  _EN:_ bowl
- **s7.label**: Fallstricke  
  _EN:_ Pitfalls
- **s7.title**: Skaliere deine Merkmale  
  _EN:_ Scale your features
- **s7.highlight**: Skaliere  
  _EN:_ Scale
- **s7.unscaled**: UNSKALIERT  
  _EN:_ UNSCALED
- **s7.scaled**: SKALIERT  
  _EN:_ SCALED
- **s8.label**: In der Praxis  
  _EN:_ In practice
- **s8.title**: Mini-Batches  
  _EN:_ Mini-batches
- **s8.highlight**: Mini-Batches  
  _EN:_ Mini-batches
- **s9.label**: Zusammenfassung  
  _EN:_ Recap
- **s9.title**: Gradientenabstieg kurz gefasst  
  _EN:_ Gradient descent in short
- **s9.highlight**: kurz gefasst  
  _EN:_ in short
- **s9.i1**: Miss den Gradienten: Wo geht es bergab?  
  _EN:_ Measure the gradient: which way is downhill
- **s9.i2**: Geh entgegen, skaliert mit der Lernrate  
  _EN:_ Step against it, scaled by the learning rate
- **s9.i3**: Wiederhole, bis die Schritte winzig werden  
  _EN:_ Repeat until the steps become tiny
- **s9.i4**: Skaliere Merkmale; Mini-Batches für große Daten  
  _EN:_ Scale features; use mini-batches for big data
- **s1.c1**: Für die lineare Regression gibt es eine Formel für die beste Gerade.  
  _EN:_ Linear regression has a formula for the best line.
- **s1.c2**: Für die meisten Modelle nicht. Wie lernen sie also?  
  _EN:_ Most models don't. So how do they learn?
- **s2.c3**: Trag den Fehler für jede mögliche Steigung auf, und du bekommst ein Tal.  
  _EN:_ Plot the error for every possible slope, and you get a valley.
- **s2.c4**: Die beste Steigung liegt ganz unten.  
  _EN:_ The best slope is at the bottom.
- **s3.c5**: Fang irgendwo an. Du siehst nicht das ganze Tal, aber du spürst, wo es bergab geht.  
  _EN:_ Start anywhere. You can't see the whole valley, but you can feel which way is downhill.
- **s3.c6**: Diese Steilheit ist der Gradient.  
  _EN:_ That steepness is the gradient.
- **s4.c7**: Mach einen Schritt bergab, proportional zum Gradienten. Dann miss erneut.  
  _EN:_ Take a step downhill, in proportion to the gradient. Then measure again.
- **s4.c8**: Nahe dem Grund wird das Gelände flacher, also werden die Schritte von selbst kleiner.  
  _EN:_ Near the bottom the ground flattens, so the steps get smaller on their own.
- **s5.c9**: Die Schrittweite bestimmt die Lernrate.  
  _EN:_ The step size is set by the learning rate.
- **s5.c10**: Zu klein, und es dauert ewig. Zu groß, und es schießt übers Ziel hinaus und kann davonfliegen.  
  _EN:_ Too small, and it takes forever. Too large, and it overshoots and can fly off.
- **s6.c11**: Mit zwei Parametern wird aus dem Tal eine Schüssel, und der Pfad steuert auf den tiefsten Punkt zu.  
  _EN:_ With two settings, the valley becomes a bowl, and the path heads for the lowest point.
- **s6.c12**: Nach {steps} Schritten liegt seine Steigung bis auf {gap} € pro m² an der exakten Antwort der Formel.  
  _Spoken:_ Nach {steps} Schritten liegt seine Steigung bis auf {gap} Euro pro Quadratmeter an der exakten Antwort der Formel.  
  _EN:_ After {steps} steps, its slope is within £{gap} per m² of the exact answer from the formula.  
  _Spoken:_ After {steps} steps, its slope is within {gap} pounds per square metre of the exact answer from the formula.
- **s7.c13**: Wird ein Merkmal in viel größeren Einheiten gemessen als das andere, wird die Schüssel gestreckt, und der Pfad läuft im Zickzack.  
  _EN:_ If one feature is measured in much bigger units than the other, the bowl gets stretched and the path zigzags.
- **s7.c14**: Skaliere deine Merkmale, und er geht direkt nach unten.  
  _EN:_ Scale your features, and it heads straight down.
- **s8.c15**: Bei Millionen von Zeilen schätzen Modelle den Gradienten aus einem kleinen Zufallsstapel, einem Mini-Batch.  
  _EN:_ With millions of rows, models estimate the gradient from a small random batch.
- **s8.c16**: Jeder Schritt ist etwas verrauscht, aber viel günstiger.  
  _EN:_ Each step is a bit noisy, but much cheaper.
- **s9.c17**: Zusammengefasst: Gradienten messen, bergab gehen, wiederholen.  
  _EN:_ Recap: measure the gradient, step downhill, repeat.
- **s9.c18**: Wähle die Lernrate mit Bedacht, und skaliere deine Merkmale.  
  _EN:_ Choose the learning rate with care, and scale your features.
- **s9.c19**: Folge mir für mehr Machine Learning, visualisiert.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

German:

> Gradientenabstieg, visualisiert.
>
> Für die meisten Modelle gibt es keine Formel für die besten Parameter. Sie lernen, indem sie bergab gehen: Gradienten messen, einen Schritt dagegen machen, wiederholen.
>
> Das Video nutzt dieselben 40 Wohnungen wie das Video zur linearen Regression. So siehst du, wie der Gradientenabstieg die Antwort der Formel findet: nach 32 Schritten bis auf einen Cent pro Quadratmeter genau.
>
> Zwei Lehren für die Praxis: Die Lernrate entscheidet, ob du kriechst, ankommst oder davonfliegst, und unskalierte Merkmale strecken die Schüssel, sodass der Pfad im Zickzack läuft.
>
> #MachineLearning #DataScience #Gradientenabstieg #DeepLearning #Weiterbildung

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

**Note:** "bis auf einen Cent pro Quadratmeter genau" = "accurate to a cent per square metre".
