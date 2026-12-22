# Back-translation: Train/test splits and data leakage (6g, German)

Each line: the German text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Setting: euros (€), same figures as the English pounds (monthly spend €15–80).

Address form: "du". "Data Leakage", "Overfitting", "Split" and "Accuracy" stay in English (usual in German ML).

- **lesson.title**: Train/Test-Split und Data Leakage  
  _EN:_ Train/test splits and data leakage
- **lesson.titleHighlight**: Data Leakage  
  _EN:_ data leakage
- **category**: Daten vorbereiten  
  _EN:_ Preparing data
- **thumb.title**: Warum dein Modell 99 % hatte und trotzdem scheiterte  
  _EN:_ Why your model scored 99% and failed
- **thumb.highlight**: 99 %  
  _EN:_ 99%
- **thumb.tagline**: Machine Learning, visualisiert  
  _EN:_ Machine learning, visualised
- **obj.1**: Erklären, warum ein Modell auf Daten getestet werden muss, die es nie gesehen hat.  
  _EN:_ Explain why a model must be tested on data it has never seen.
- **obj.2**: Drei häufige Lecks erkennen: Vorverarbeitung, Zeit und aus dem Ziel abgeleitete Merkmale.  
  _EN:_ Recognise three common leaks: preprocessing, time and target-derived features.
- **obj.3**: Ein Validierungsset zum Tunen nutzen und das Testset für eine einzige Schlussprüfung aufheben.  
  _EN:_ Use a validation set for tuning and keep the test set for one final check.
- **stage.hook**: Die Frage  
  _EN:_ The question
- **stage.definition**: Die Idee  
  _EN:_ The idea
- **stage.principle**: Overfitting  
  _EN:_ Overfitting
- **stage.mechanism**: Leck eins  
  _EN:_ Leak one
- **stage.configuration**: Leck zwei  
  _EN:_ Leak two
- **stage.limitations**: Leck drei  
  _EN:_ Leak three
- **stage.application**: In der Praxis  
  _EN:_ In practice
- **stage.summary**: Zusammenfassung  
  _EN:_ Recap
- **card.test.title**: Im Test  
  _EN:_ In testing
- **card.test.tag**: ACCURACY  
  _EN:_ ACCURACY
- **card.test.body**: Sieht bereit für den Einsatz aus.  
  _EN:_ Looks ready to ship.
- **card.prod.title**: Im Einsatz  
  _EN:_ In production
- **card.prod.tag**: ACCURACY  
  _EN:_ ACCURACY
- **card.prod.body**: Bei echten Kunden, einen Monat später.  
  _EN:_ On real customers, a month later.
- **col.signup**: SEIT  
  _EN:_ JOINED
  
  **Note:** "SINCE" (signup month).
- **col.plan**: TARIF  
  _EN:_ PLAN
- **col.spend**: UMSATZ  
  _EN:_ SPEND
  
  **Note:** "UMSATZ" = revenue/spend per customer.
- **col.closed**: GEKÜNDIGT  
  _EN:_ CLOSED ON
  
  **Note:** "CANCELLED" (date of cancellation).
- **col.left**: WEG?  
  _EN:_ LEFT?
  
  **Note:** "GONE?"
- **plan.basic**: Basic  
  _EN:_ Basic
- **plan.plus**: Plus  
  _EN:_ Plus
- **yes**: Ja  
  _EN:_ Yes
- **no**: Nein  
  _EN:_ No
- **pile.train**: TRAINING  
  _EN:_ TRAIN
- **pile.val**: VALIDIERUNG  
  _EN:_ VALIDATION
- **pile.test**: TEST  
  _EN:_ TEST
- **axis.input**: Eingabe  
  _EN:_ Input
- **axis.output**: Ausgabe  
  _EN:_ Output
- **axis.spend**: MONATLICHER UMSATZ  
  _EN:_ MONTHLY SPEND
- **hud.trainErr**: TRAININGSFEHLER  
  _EN:_ TRAIN ERROR
- **hud.testErr**: TESTFEHLER  
  _EN:_ TEST ERROR
- **dots.train**: Trainingszeilen  
  _EN:_ Training rows
- **dots.test**: Testzeilen  
  _EN:_ Test rows
- **mean.all**: MITTEL GESAMT  
  _EN:_ MEAN, ALL ROWS
  
  **Note:** "MEAN, OVERALL" (shorter, to fit the chart).
- **mean.train**: MITTEL TRAINING  
  _EN:_ MEAN, TRAIN ONLY
  
  **Note:** "MEAN, TRAINING" (shorter, to fit the chart).
- **s2.label**: Warum wir teilen  
  _EN:_ Why we split
- **s2.title**: Schließ das Testset weg  
  _EN:_ Lock the test set away
- **s2.highlight**: weg  
  _EN:_ Lock
- **s3.label**: Overfitting  
  _EN:_ Overfitting
- **s3.title**: Perfekt im Training, falsch bei neuen Daten  
  _EN:_ Perfect on training, wrong on new data
- **s3.highlight**: falsch  
  _EN:_ wrong
- **s4.label**: Leakage  
  _EN:_ Leakage
- **s4.title**: Wenn das Testset durchsickert  
  _EN:_ When the test set leaks
- **s4.highlight**: durchsickert  
  _EN:_ leaks
- **s5.label**: Vorverarbeitung  
  _EN:_ Preprocessing
- **s5.title**: Vorverarbeitung nur auf Trainingsdaten  
  _EN:_ Fit preprocessing on training data
- **s5.highlight**: Trainingsdaten  
  _EN:_ training data
- **s6.label**: Zeit  
  _EN:_ Time
- **s6.title**: Lern nicht aus der Zukunft  
  _EN:_ Don't learn from the future
- **s6.highlight**: Zukunft  
  _EN:_ future
- **s7.label**: Undichte Merkmale  
  _EN:_ Leaky features
- **s7.title**: Die Antwort, gut getarnt  
  _EN:_ The answer in disguise
- **s7.highlight**: getarnt  
  _EN:_ in disguise
- **s8.label**: Validierung  
  _EN:_ Validation
- **s8.title**: Drei Stapel, nicht zwei  
  _EN:_ Three piles, not two
- **s8.highlight**: Drei Stapel  
  _EN:_ Three piles
- **s9.label**: Zusammenfassung  
  _EN:_ Recap
- **s9.title**: Leakage vermeiden, kurz gefasst  
  _EN:_ Avoiding leakage in short
- **s9.highlight**: kurz gefasst  
  _EN:_ in short
- **s9.i1**: Zuerst teilen, Testset wegschließen  
  _EN:_ Split first, and lock the test set away
- **s9.i2**: Vorverarbeitung nur auf Trainingsdaten anpassen  
  _EN:_ Fit preprocessing on training data only
- **s9.i3**: Zeitreihen nach Datum teilen  
  _EN:_ Split time series by date
- **s9.i4**: Wüsstest du jedes Merkmal rechtzeitig?  
  _EN:_ Ask if you'd really know each feature in time
- **s1.c1**: Ein Modell erreicht im Test 99 % und scheitert dann in der echten Welt.  
  _Spoken:_ Ein Modell erreicht im Test 99 Prozent und scheitert dann in der echten Welt.  
  _EN:_ A model scores 99 percent in testing, then fails in the real world.
- **s1.c2**: Was ist schiefgelaufen?  
  _EN:_ What went wrong?
- **s2.c3**: Ein Modell muss an Daten gemessen werden, die es nie gesehen hat.  
  _EN:_ A model must be judged on data it has never seen.
- **s2.c4**: Leg also vor dem Training ein Testset beiseite, und rühre es nicht an.  
  _EN:_ So before training, set aside a test set, and don't touch it.
- **s3.c5**: Ein Modell kann seine Trainingsdaten perfekt treffen und bei neuen Daten trotzdem scheitern.  
  _EN:_ A model can fit its training data perfectly, and still fail on new data.
- **s3.c6**: Das Testset zeigt dir, ob das passiert.  
  _EN:_ The test set is how you find out.
- **s4.c7**: Data Leakage heißt: Informationen aus dem Testset, oder aus der Zukunft, schleichen sich ins Training.  
  _EN:_ Data leakage is when information from the test set, or from the future, sneaks into training.
- **s4.c8**: Das Modell wirkt brillant, weil es die Antworten schon gesehen hat.  
  _EN:_ The model looks brilliant, because it has seen the answers.
- **s5.c9**: Ein häufiges Leck: Skalieren oder Lücken füllen mit Statistiken aus allen Daten, das Testset eingeschlossen.  
  _EN:_ A common leak: scaling, or filling gaps, using statistics from all the data, test set included.
- **s5.c10**: Pass diese Schritte nur auf den Trainingsdaten an. Dann wende sie auf die Testdaten an.  
  _EN:_ Fit those steps on the training data only, then apply them to the test data.
- **s6.c11**: Bei Zeitreihen lässt ein zufälliger Split das Modell aus der Zukunft lernen.  
  _EN:_ With time series, a random split lets the model learn from the future.
- **s6.c12**: Teil lieber nach Datum: Trainier auf der Vergangenheit, teste auf dem, was danach kam.  
  _EN:_ Split by date instead: train on the past, test on what came after.
- **s7.c13**: Manchmal gibt es ein Merkmal nur wegen des Ergebnisses, etwa das Kündigungsdatum, wenn du vorhersagen willst, wer kündigt.  
  _EN:_ Sometimes a feature only exists because of the outcome, like the date an account closed, when you're predicting who leaves.
- **s7.c14**: Frag bei jedem Merkmal: Wüsste ich das wirklich im Moment der Vorhersage?  
  _EN:_ Ask of every feature: would I really know this at the moment of prediction?
- **s8.c15**: Tune dein Modell auf einem eigenen Validierungsset, und fass das Testset nur einmal an, ganz am Ende.  
  _EN:_ Tune your model on a separate validation set, and touch the test set once, at the end.
- **s9.c16**: Kurz gesagt: zuerst teilen, Vorverarbeitung nur auf Trainingsdaten anpassen, Zeitreihen nach Datum teilen, und jedes Merkmal hinterfragen.  
  _EN:_ Recap: split first, fit preprocessing on training data only, split time by date, and question every feature.
- **s9.c17**: Folge mir für mehr Machine Learning, visualisiert.  
  _EN:_ Follow for more machine learning, visualised.
- **card.test.big**: 99 %  
  _EN:_ 99%
- **card.prod.big**: 61 %  
  _EN:_ 61%
- **cur.prefix**:   
  _EN:_ £
- **cur.suffix**:  €  
  _EN:_ 

**linkedin.post**

German:

> Warum dein Modell 99 % hatte und trotzdem scheiterte.
>
> Ein Testergebnis sagt nur etwas, wenn das Modell die Testdaten nie gesehen hat. Data Leakage heißt: Informationen aus dem Testset, oder aus der Zukunft, schleichen sich ins Training, und das Ergebnis sieht viel besser aus als die Realität.
>
> Drei Lecks, auf die du achten solltest:
> • Vorverarbeitung: Skalieren oder Lücken füllen mit Statistiken aus allen Daten. Pass diese Schritte nur auf den Trainingsdaten an.
> • Zeit: Ein zufälliger Split lässt das Modell aus der Zukunft lernen. Teil nach Datum.
> • Undichte Merkmale: eine Spalte, die es nur wegen des Ergebnisses gibt, etwa das Kündigungsdatum, wenn du vorhersagst, wer kündigt.
>
> Tune auf einem Validierungsset, und fass das Testset nur einmal an, ganz am Ende.
>
> #MachineLearning #DataScience #DataLeakage #MLOps #Weiterbildung

English:

> Why your model scored 99% and failed.
>
> A test score only means something if the model has never seen the test data. Data leakage is when information from the test set, or from the future, sneaks into training, and the score looks far better than reality.
>
> Three leaks to watch for:
> • Preprocessing: scaling or filling gaps with statistics from all the data. Fit those steps on the training data only.
> • Time: a random split lets the model learn from the future. Split by date.
> • Leaky features: a column that only exists because of the outcome, like the date an account closed when predicting who leaves.
>
> Tune on a validation set, and touch the test set once, at the end.
>
> #MachineLearning #DataScience #DataLeakage #MLOps #Apprenticeships
