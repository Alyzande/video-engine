# Back-translation: Cross-validation (13g, German)

Each line: the German text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "du". Cross-validation is "Kreuzvalidierung"; "Fold" and "Split" stay in English (usual in German ML). The SD marks on the dot plot are shown as σ.

Pointers to other videos in the series are dropped in the translation (no references to other videos). s7.c13 drops "as we saw in data leakage" (says "or information seeps through").

- **lesson.title**: Kreuzvalidierung  
  _EN:_ Cross-validation
- **lesson.titleHighlight**: Kreuz  
  _EN:_ Cross
- **category**: Modellbewertung  
  _EN:_ Evaluating models
- **thumb.title**: Trau keinem glücklichen Split  
  _EN:_ Don't trust one lucky split
- **thumb.highlight**: glücklichen Split  
  _EN:_ lucky split
- **thumb.tagline**: Machine Learning, visualisiert  
  _EN:_ Machine learning, visualised
- **obj.1**: Erklären, warum ein einzelner zufälliger Train/Test-Split einen verrauschten Wert liefert.  
  _EN:_ Explain why one random train/test split gives a noisy score.
- **obj.2**: Eine k-fache Kreuzvalidierung durchführen, Mittelwert und Streuung lesen und damit eine Einstellung abstimmen.  
  _EN:_ Run k-fold cross-validation and read its mean and spread; use it to tune a setting.
- **obj.3**: Ein finales Testset zurückhalten; stratifizierte Folds für seltene Klassen und zeitlich geordnete Folds für Zeitreihen nutzen.  
  _EN:_ Keep a final test set; use stratified folds for rare classes and forward-in-time folds for time series.
- **stage.hook**: Die Frage  
  _EN:_ The question
- **stage.definition**: Ein Split  
  _EN:_ One split
- **stage.principle**: k-fach  
  _EN:_ k-fold
- **stage.mechanism**: Das Ergebnis  
  _EN:_ The result
- **stage.configuration**: Abstimmen  
  _EN:_ Tuning
- **stage.application**: Sonderfälle  
  _EN:_ Special cases
- **stage.limitations**: Die Kosten  
  _EN:_ The cost
- **stage.summary**: Zusammenfassung  
  _EN:_ Recap
- **axis.visits**: Besuche pro Monat  
  _EN:_ Visits per month
- **axis.months**: Monate als Mitglied  
  _EN:_ Months as a member
- **axis.k**: k (Nachbarn)  
  _EN:_ k (neighbours)
- **axis.cvAcc**: Kreuzvalidierte Genauigkeit  
  _EN:_ Cross-validated accuracy
- **hud.renewed**: VERLÄNGERT  
  _EN:_ RENEWED
- **hud.cancelled**: GEKÜNDIGT  
  _EN:_ CANCELLED
- **hud.lowest**: NIEDRIGSTER  
  _EN:_ LOWEST
- **hud.highest**: HÖCHSTER  
  _EN:_ HIGHEST
- **hud.mean**: MITTELWERT  
  _EN:_ MEAN
- **hud.sd**: STREUUNG (σ)  
  _EN:_ SPREAD (SD)
- **hud.bestK**: BESTES k  
  _EN:_ BEST k
- **hud.cvAcc**: CV-GENAUIGKEIT  
  _EN:_ CV ACCURACY
- **hud.final**: FINALER TEST  
  _EN:_ FINAL TEST
- **hud.models**: TRAINIERTE MODELLE  
  _EN:_ MODELS TRAINED
- **row.split**: SPLIT  
  _EN:_ SPLIT
- **row.round**: RUNDE  
  _EN:_ ROUND
- **row.fold**: FOLD  
  _EN:_ FOLD
- **legend.train**: TRAINING  
  _EN:_ TRAIN
- **legend.test**: TEST  
  _EN:_ TEST
- **legend.locked**: FINALER TEST  
  _EN:_ FINAL TEST
- **legend.fold**: TEST-FOLD  
  _EN:_ TEST FOLD
- **legend.cancelled**: GEKÜNDIGT  
  _EN:_ CANCELLED
- **legend.renewed**: VERLÄNGERT  
  _EN:_ RENEWED
- **legend.past**: BISHER: TRAINING  
  _EN:_ PAST: TRAIN
- **legend.next**: DANACH: TEST  
  _EN:_ NEXT: TEST
- **lock.label**: GESPERRT  
  _EN:_ LOCKED
- **dp.folds**: 5 FOLDS  
  _EN:_ 5 FOLDS
- **dp.splits**: 5 EINZELNE SPLITS  
  _EN:_ 5 SINGLE SPLITS
- **dp.axis**: GENAUIGKEIT (%)  
  _EN:_ ACCURACY (%)
- **dp.mean**: MITTEL  
  _EN:_ MEAN
- **dp.lo**: −σ  
  _EN:_ −SD
  
  **Note:** σ (standard deviation) in place of SD.
- **dp.hi**: +σ  
  _EN:_ +SD
- **line.best**: bestes  
  _EN:_ best
- **grid.strat**: STRATIFIZIERTE FOLDS  
  _EN:_ STRATIFIED FOLDS
- **grid.time**: ÜBER DIE ZEIT  
  _EN:_ OVER TIME
- **s2.label**: Ein Split  
  _EN:_ One split
- **s2.title**: Ein Split ist Glückssache  
  _EN:_ One split is luck
- **s2.highlight**: Glückssache  
  _EN:_ luck
- **s3.label**: k-fach  
  _EN:_ k-fold
- **s3.title**: Jeder Fold ist mal dran  
  _EN:_ Every fold takes a turn
- **s3.highlight**: mal dran  
  _EN:_ takes a turn
- **s4.label**: Das Ergebnis  
  _EN:_ The result
- **s4.title**: Fünf Werte statt einem  
  _EN:_ Five scores, not one
- **s4.highlight**: statt einem  
  _EN:_ not one
- **s5.label**: Abstimmen  
  _EN:_ Tuning
- **s5.title**: Einstellungen auf Folds wählen  
  _EN:_ Choose settings on folds
- **s5.highlight**: auf Folds  
  _EN:_ on folds
- **s6.label**: Finaler Test  
  _EN:_ Final test
- **s6.title**: Schließ das Testset weg  
  _EN:_ Lock the test set away
- **s6.highlight**: Schließ  
  _EN:_ Lock
- **s7.label**: Sonderfälle  
  _EN:_ Special cases
- **s7.title**: Seltene Klassen und Zeit  
  _EN:_ Rare classes and time
- **s7.highlight**: Zeit  
  _EN:_ time
- **s8.label**: Die Kosten  
  _EN:_ The cost
- **s8.title**: Fünf Folds, fünf Modelle  
  _EN:_ Five folds, five models
- **s8.highlight**: fünf Modelle  
  _EN:_ five models
- **s9.label**: Zusammenfassung  
  _EN:_ Recap
- **s9.title**: Kreuzvalidierung kurz gefasst  
  _EN:_ Cross-validation in short
- **s9.highlight**: kurz gefasst  
  _EN:_ in short
- **s9.i1**: Der Wert eines einzelnen Splits hängt vom Glück ab  
  _EN:_ One split's score depends on luck
- **s9.i2**: k Folds: Jeder ist einmal das Testset  
  _EN:_ k folds: each takes a turn as the test set
- **s9.i3**: Werte mitteln; die Streuung zeigt, wie sehr du ihnen trauen kannst  
  _EN:_ Average the scores; the spread shows how much to trust them
- **s9.i4**: Auf Folds abstimmen; ein finales Testset wegschließen  
  _EN:_ Tune on folds; keep a final test set locked away
- **s1.c1**: Ein Fitnessstudio will vorhersagen, welche seiner {n} Mitglieder ihre Mitgliedschaft verlängern.  
  _EN:_ A gym wants to predict which of its {n} members will renew their membership.
- **s1.c2**: Wir halten einige Mitglieder zurück, um das Modell zu testen. Aber welche?  
  _EN:_ We hold back some members to test the model. But which ones?
- **s2.c3**: Teile die Daten zufällig auf, und der Wert hängt davon ab, welche Mitglieder im Testset gelandet sind.  
  _EN:_ Split the data at random, and the score depends on which members landed in the test set.
- **s2.c4**: Fünf verschiedene Splits ergeben irgendetwas zwischen {accMin} und {accMax}. Ein Split kann Glück haben, oder Pech.  
  _EN:_ Five different splits give anywhere from {accMin} to {accMax}. One split can be lucky, or unlucky.
- **s3.c5**: Kreuzvalidierung löst das. Teile die Daten in {folds} gleich große Teile, sogenannte Folds.  
  _EN:_ Cross-validation fixes this. Divide the data into {folds} equal parts, called folds.
- **s3.c6**: Trainiere auf vier, teste auf dem fünften. Dann rotiere, bis jeder Fold einmal das Testset war.  
  _EN:_ Train on four, test on the fifth. Then rotate, until every fold has been the test set once.
- **s4.c7**: Du bekommst {folds} Werte statt einem. Ihr Mittelwert, {cvMean}, ist eine stabilere Schätzung.  
  _EN:_ You get {folds} scores instead of one. Their average, {cvMean}, is a steadier estimate.
- **s4.c8**: Und ihre Streuung, plus minus {cvSd}, zeigt dir, wie weit du ihr trauen kannst.  
  _EN:_ And their spread, plus or minus {cvSd}, tells you how far to trust it.
- **s5.c9**: So wählt man auch Einstellungen, etwa das k bei den k-nächsten Nachbarn.  
  _EN:_ It's also how we choose settings, like the k in k-nearest neighbours.
- **s5.c10**: Probiere jeden Wert, validiere jeden kreuzweise und behalte den besten. Hier ist k gleich {kBest}.  
  _EN:_ Try each value, cross-validate each one, and keep the best. Here, k equals {kBest}.
- **s6.c11**: Schließ vor all dem ein finales Testset weg. Nutze es nur einmal, ganz am Ende.  
  _EN:_ Before any of this, lock away a final test set. Use it only once, at the very end.
- **s7.c12**: Wenn eine Klasse selten ist, nutze stratifizierte Folds, damit jeder Fold dieselbe Mischung behält.  
  _EN:_ If one class is rare, use stratified folds, so each fold keeps the same mix.
- **s7.c13**: Bei Daten über die Zeit: niemals mischen. Trainiere auf der Vergangenheit und teste auf der Zukunft, sonst sickern Informationen durch.  
  _EN:_ For data over time, never shuffle. Train on the past and test on the future, or you'll leak, as we saw in data leakage.
  
  **Note:** "For data over time: never shuffle. Train on the past and test on the future, or information seeps through."
- **s8.c14**: Der Preis ist Zeit: {folds} Folds heißt {folds} Modelle trainieren.  
  _EN:_ The cost is time: {folds} folds means training {folds} models.
- **s9.c15**: Kurz gesagt: Testset rotieren, Werte mitteln, auf Folds abstimmen und ein finales Testset wegschließen.  
  _EN:_ Recap: rotate the test set, average the scores, tune on folds, and keep a final test set locked away.
- **s9.c16**: Folge mir für mehr Machine Learning, visualisiert.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

German:

> Trau keinem glücklichen Split.
>
> Ein Fitnessstudio will vorhersagen, welche Mitglieder verlängern. Halte ein zufälliges Fünftel zum Testen zurück, und du bekommst einen Wert, aber welches Fünftel du zurückhältst, zählt mehr, als man denkt. Im Video ergeben fünf zufällige Splits derselben 200 Mitglieder Werte zwischen 73 % und 93 %.
>
> k-fache Kreuzvalidierung löst das:
> • teile die Daten in 5 Folds;
> • trainiere auf vier, teste auf dem fünften, und rotiere, bis jeder Fold einmal das Testset war;
> • berichte den Mittelwert (hier 85 %) und die Streuung (± 3 %).
>
> So wählst du auch Einstellungen: Validiere jedes k für k-nächste Nachbarn kreuzweise und behalte das beste (hier k = 25).
>
> Drei Faustregeln:
> • schließ vor all dem ein finales Testset weg und nutze es nur einmal, ganz am Ende;
> • ist eine Klasse selten, nutze stratifizierte Folds, damit jeder Fold dieselbe Mischung behält;
> • bei Daten über die Zeit niemals mischen: auf der Vergangenheit trainieren, auf der Zukunft testen.
>
> Der Preis: 5 Folds heißt 5 Modelle trainieren.
>
> Die Mitglieder sind für den Unterricht simuliert; jede Zahl ist berechnet und mit scikit-learn gegengeprüft.
>
> #MachineLearning #DataScience #Modellbewertung #Kreuzvalidierung #KünstlicheIntelligenz

English:

> Don't trust one lucky split.
>
> A gym wants to predict which members will renew. Hold back a random fifth of them to test the model and you get a score, but which fifth you hold back matters more than you'd think. In the video, five random splits of the same 200 members score anywhere from 73% to 93%.
>
> k-fold cross-validation fixes this:
> • divide the data into 5 folds;
> • train on four, test on the fifth, and rotate until every fold has been the test set once;
> • report the average (85% here) and the spread (± 3%).
>
> It's also how you choose settings: cross-validate every k for k-nearest neighbours and keep the best (k = 25 here).
>
> Three rules of thumb:
> • lock away a final test set before any of this, and use it once, at the very end;
> • if one class is rare, use stratified folds so each fold keeps the same mix;
> • for data over time, never shuffle: train on the past, test on the future.
>
> The cost: 5 folds means training 5 models.
>
> The members are simulated for teaching; every number is computed and cross-checked against scikit-learn.
>
> #MachineLearning #DataScience #ModelEvaluation #CrossValidation #Apprenticeships
