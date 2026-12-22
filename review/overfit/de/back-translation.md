# Back-translation: Overfitting and the bias–variance trade-off (10g, German)

Each line: the German text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "du". "Overfitting", "Underfitting" and "Bias" stay in English (usual in German ML); variance is "Varianz".

- **lesson.title**: Overfitting und der Bias-Varianz-Kompromiss  
  _EN:_ Overfitting and the bias–variance trade-off
- **lesson.titleHighlight**: Overfitting  
  _EN:_ Overfitting
- **category**: Modellbewertung  
  _EN:_ Model evaluation
- **thumb.title**: Zu einfach, zu schlau, genau richtig  
  _EN:_ Too simple, too clever, just right
- **thumb.highlight**: zu schlau  
  _EN:_ too clever
- **thumb.tagline**: Machine Learning, visualisiert  
  _EN:_ Machine learning, visualised
- **obj.1**: Underfitting (hoher Bias) und Overfitting (hohe Varianz) erkennen.  
  _EN:_ Recognise underfitting (high bias) and overfitting (high variance).
- **obj.2**: Den Validierungsfehler über der Modellkomplexität nutzen, um ein Modell zu wählen.  
  _EN:_ Use validation error against model complexity to choose a model.
- **obj.3**: Die üblichen Gegenmittel kennen, auch mehr Daten.  
  _EN:_ Know the usual fixes for each, including more data.
- **stage.hook**: Die Frage  
  _EN:_ The question
- **stage.definition**: Zu einfach  
  _EN:_ Too simple
- **stage.principle**: Zu schlau  
  _EN:_ Too clever
- **stage.mechanism**: Genau richtig  
  _EN:_ Just right
- **stage.configuration**: Die U-Kurve  
  _EN:_ The U-curve
- **stage.limitations**: Bias und Varianz  
  _EN:_ Bias and variance
- **stage.application**: Gegenmittel  
  _EN:_ Fixes
- **stage.summary**: Zusammenfassung  
  _EN:_ Recap
- **axis.temp**: Temperatur (°C)  
  _EN:_ Temperature (°C)
- **axis.tempShort**: °C  
  _EN:_ °C
- **axis.sales**: Eisverkauf (Portionen)  
  _EN:_ Ice creams sold
  
  **Note:** "Ice cream sales (portions)".
- **axis.salesShort**: Verkauft  
  _EN:_ Sold
- **axis.degree**: Modellkomplexität (Grad des Polynoms)  
  _EN:_ Model complexity (polynomial degree)
- **axis.error**: Fehler (Portionen)  
  _EN:_ Error (cones)
  
  **Note:** "Error (portions)".
- **lbl.train**: Trainingstage  
  _EN:_ Training days
- **lbl.new**: Neue Tage  
  _EN:_ New days
- **lbl.big**: 150 Trainingstage  
  _EN:_ 150 training days
- **line.train**: Training  
  _EN:_ Training
- **line.new**: Neue Tage  
  _EN:_ New days
- **hud.train**: TRAININGSFEHLER  
  _EN:_ TRAIN ERROR
- **hud.new**: FEHLER NEUE TAGE  
  _EN:_ NEW-DAY ERROR
- **hud.best**: BESTER GRAD  
  _EN:_ BEST DEGREE
- **hud.simple**: GERADE ×5  
  _EN:_ STRAIGHT LINE ×5
- **hud.flex**: FLEXIBEL ×5  
  _EN:_ FLEXIBLE ×5
- **hud.degree**: GRAD  
  _EN:_ DEGREE
- **card.over.title**: Overfitting  
  _EN:_ Overfitting
- **card.over.tag**: HOHE VARIANZ  
  _EN:_ HIGH VARIANCE
- **card.over.body**: Mehr Daten / Ein einfacheres Modell / Regularisierung  
  _EN:_ More data
A simpler model
Regularisation
- **card.under.title**: Underfitting  
  _EN:_ Underfitting
- **card.under.tag**: HOHER BIAS  
  _EN:_ HIGH BIAS
- **card.under.body**: Ein flexibleres Modell / Bessere Merkmale  
  _EN:_ A more flexible model
Better features
- **s2.label**: Zu einfach  
  _EN:_ Too simple
- **s2.title**: Zu einfach: Underfitting  
  _EN:_ Too simple: underfitting
- **s2.highlight**: Underfitting  
  _EN:_ underfitting
- **s3.label**: Zu schlau  
  _EN:_ Too clever
- **s3.title**: Zu schlau: Overfitting  
  _EN:_ Too clever: overfitting
- **s3.highlight**: Overfitting  
  _EN:_ overfitting
- **s4.label**: Genau richtig  
  _EN:_ Just right
- **s4.title**: Genau richtig  
  _EN:_ Just right
- **s4.highlight**: richtig  
  _EN:_ right
- **s5.label**: Die U-Kurve  
  _EN:_ The U-curve
- **s5.title**: Finde den Boden des U  
  _EN:_ Find the bottom of the U
- **s5.highlight**: Boden des U  
  _EN:_ bottom of the U
- **s6.label**: Bias und Varianz  
  _EN:_ Bias and variance
- **s6.title**: Wackelig oder falsch?  
  _EN:_ Wobbly or wrong?
- **s6.highlight**: Wackelig  
  _EN:_ Wobbly
- **s7.label**: Gegenmittel  
  _EN:_ Fixes
- **s7.title**: Was jeweils hilft  
  _EN:_ How to fix each
- **s7.highlight**: hilft  
  _EN:_ fix
- **s8.label**: Mehr Daten  
  _EN:_ More data
- **s8.title**: Mehr Daten beruhigen  
  _EN:_ More data calms it down
- **s8.highlight**: Mehr Daten  
  _EN:_ More data
- **s9.label**: Zusammenfassung  
  _EN:_ Recap
- **s9.title**: Der Kompromiss kurz gefasst  
  _EN:_ The trade-off in short
- **s9.highlight**: kurz gefasst  
  _EN:_ in short
- **s9.i1**: Zu einfach: hoher Bias, verfehlt das Muster  
  _EN:_ Too simple: high bias, misses the pattern
- **s9.i2**: Zu flexibel: hohe Varianz, jagt dem Rauschen nach  
  _EN:_ Too flexible: high variance, chases the noise
- **s9.i3**: Komplexität nach dem Validierungsfehler wählen  
  _EN:_ Choose complexity by validation error
- **s9.i4**: Mehr Daten zähmen flexible Modelle  
  _EN:_ More data tames flexible models
- **s1.c1**: Ein Café notiert jeden Tag seinen Eisverkauf und die Temperatur.  
  _EN:_ A café records its ice-cream sales and the temperature each day.
- **s1.c2**: Wie komplex sollte ein Modell dafür sein?  
  _EN:_ How complex should a model of this be?
- **s2.c3**: Eine Gerade ist zu einfach. Sie verfehlt die Krümmung, an den Trainingstagen genauso wie an neuen Tagen.  
  _EN:_ A straight line is too simple. It misses the bend, on the training days and on new days alike.
- **s2.c4**: Das ist Underfitting, auch hoher Bias genannt.  
  _EN:_ That's underfitting, also called high bias.
- **s3.c5**: Eine sehr flexible Kurve kommt jedem Trainingspunkt nahe. Sie jagt dem Rauschen nach.  
  _EN:_ A very flexible curve gets close to every training point. It's chasing the noise.
- **s3.c6**: An neuen Tagen schneidet sie schlechter ab. Das ist Overfitting, auch hohe Varianz genannt.  
  _EN:_ On new days it does worse. That's overfitting, also called high variance.
- **s4.c7**: Dazwischen erfasst ein Modell das Muster und ignoriert das Rauschen.  
  _EN:_ In between, a model captures the pattern and ignores the noise.
- **s5.c8**: Je komplexer ein Modell wird, desto weiter sinkt sein Trainingsfehler.  
  _EN:_ As a model gets more complex, its training error keeps falling.
- **s5.c9**: Aber der Fehler an neuen Tagen sinkt erst und steigt dann wieder. Das beste Modell liegt am Boden des U.  
  _EN:_ But error on new days falls, then rises again. The best model sits at the bottom of the U.
- **s6.c10**: Varianz heißt: Das Modell ändert sich stark mit der Stichprobe. Pass die flexible Kurve an neuen Tagen neu an, und sie schwankt hin und her.  
  _EN:_ Variance means the model changes a lot with the sample. Refit the flexible curve on new days, and it swings about.
- **s6.c11**: Die Gerade bewegt sich kaum, liegt aber jedes Mal auf die gleiche Weise falsch. Das ist Bias.  
  _EN:_ The straight line barely moves, but it's wrong in the same way every time. That's bias.
- **s7.c12**: Gegen Overfitting: mehr Daten, ein einfacheres Modell oder Regularisierung, die extreme Kurven bestraft.  
  _EN:_ To fix overfitting: get more data, use a simpler model, or add regularisation, which penalises extreme curves.
- **s7.c13**: Gegen Underfitting: ein flexibleres Modell oder bessere Merkmale.  
  _EN:_ To fix underfitting: use a more flexible model, or give it better features.
- **s8.c14**: Mit {nBig} Tagen statt {nSmall} beruhigt sich sogar die flexible Kurve.  
  _EN:_ With {nBig} days instead of {nSmall}, even the flexible curve calms down.
- **s9.c15**: Kurz gesagt: Zu einfach heißt Bias, zu flexibel heißt Varianz, und der Fehler auf neuen Daten zeigt dir, wo die Balance liegt.  
  _EN:_ Recap: too simple means bias, too flexible means variance, and error on new data shows you where the balance lies.
- **s9.c16**: Folge mir für mehr Machine Learning, visualisiert.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

German:

> Zu einfach, zu schlau, genau richtig.
>
> Der Eisverkauf eines Cafés steigt mit der Temperatur, an heißen Tagen schneller. Pass eine Gerade an, und sie verfehlt die Krümmung: Der Fehler bleibt hoch, an den Trainingstagen und an neuen Tagen (Underfitting, hoher Bias). Pass eine sehr flexible Kurve an, und sie schmiegt sich an alle 15 Trainingstage an, schneidet an neuen Tagen aber schlechter ab (Overfitting, hohe Varianz).
>
> Trag den Fehler über der Modellkomplexität ab: Der Trainingsfehler sinkt immer weiter, der Fehler an neuen Tagen sinkt erst und steigt dann wieder. Das beste Modell liegt am Boden dieses U. Hier gewinnt eine sanfte Kurve (Grad 2).
>
> Gegenmittel: bei Overfitting mehr Daten, ein einfacheres Modell oder Regularisierung; bei Underfitting ein flexibleres Modell oder bessere Merkmale. Mit 150 Tagen statt 15 beruhigt sich sogar die flexible Kurve.
>
> Die Café-Daten sind für den Unterricht simuliert; jeder Fehler ist berechnet und mit scikit-learn gegengeprüft.
>
> #MachineLearning #DataScience #Overfitting #BiasVarianz #KünstlicheIntelligenz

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
