# Back-translation: Gradient boosting (15g, German)

Each line: the German text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "du". "Gradient Boosting", "Overfitting" and "Early Stopping" stay in English (usual in German ML); learning rate is "Lernrate". Already metric (kWh, °C).

No references to other videos in this lesson. The learning rate in the equation is shown as 0,1.

- **lesson.title**: Gradient Boosting  
  _EN:_ Gradient boosting
- **lesson.titleHighlight**: Boosting  
  _EN:_ boosting
- **category**: Überwachtes Lernen  
  _EN:_ Supervised learning
- **thumb.title**: Jeder Baum korrigiert die Fehler des letzten  
  _EN:_ Each tree fixes the last one's mistakes
- **thumb.highlight**: Fehler  
  _EN:_ mistakes
- **thumb.tagline**: Machine Learning, visualisiert  
  _EN:_ Machine learning, visualised
- **obj.1**: Boosting als Folge kleiner Bäume beschreiben, von denen jeder an die Fehler der vorherigen angepasst wird.  
  _EN:_ Describe boosting as a sequence of small trees, each fitted to the errors left by the ones before.
- **obj.2**: Die Lernrate erklären und warum kleine Schritte helfen.  
  _EN:_ Explain the learning rate and why small steps help.
- **obj.3**: Validierungsfehler und Early Stopping nutzen, um die Anzahl der Bäume zu wählen.  
  _EN:_ Use validation error and early stopping to choose the number of trees.
- **stage.hook**: Die Frage  
  _EN:_ The question
- **stage.definition**: Einfach anfangen  
  _EN:_ Start simple
- **stage.principle**: Ein Baum für die Fehler  
  _EN:_ A tree for the errors
- **stage.mechanism**: Ein bisschen addieren  
  _EN:_ Add a little
- **stage.limitations**: Wann aufhören  
  _EN:_ When to stop
- **stage.application**: Boosting oder Forest  
  _EN:_ Boosting vs a forest
- **stage.configuration**: In der Praxis  
  _EN:_ In practice
- **stage.summary**: Zusammenfassung  
  _EN:_ Recap
- **axis.temp**: AUSSENTEMPERATUR (°C)  
  _EN:_ OUTSIDE TEMPERATURE (°C)
- **axis.kwh**: kWh / TAG  
  _EN:_ kWh / DAY
- **axis.errors**: FEHLER  
  _EN:_ ERRORS
- **axis.tree**: NÄCHSTER BAUM  
  _EN:_ NEXT TREE
- **axis.ghost**: GANZER BAUM ADDIERT  
  _EN:_ WHOLE TREE ADDED
- **axis.trees**: ANZAHL DER BÄUME  
  _EN:_ NUMBER OF TREES
- **axis.err**: MITTLERER FEHLER (kWh)  
  _EN:_ AVERAGE ERROR (kWh)
- **hud.days**: TAGE  
  _EN:_ DAYS
- **hud.average**: MITTEL kWh  
  _EN:_ AVERAGE kWh
- **hud.trainErr**: MITTL. FEHLER kWh  
  _EN:_ AVG ERROR kWh
- **hud.lr**: LERNRATE  
  _EN:_ LEARNING RATE
- **hud.trees**: BÄUME  
  _EN:_ TREES
- **hud.best**: BESTE ANZAHL BÄUME  
  _EN:_ BEST NO. OF TREES
- **eq.new**: neue Vorhersage  
  _EN:_ new prediction
- **eq.old**: alte  
  _EN:_ old
- **eq.tree**: Baum  
  _EN:_ tree
- **eq.lr**: 0,1  
  _EN:_ 0.1
- **line.train**: Trainingstage  
  _EN:_ Training days
- **line.val**: Neue Tage (Validierung)  
  _EN:_ New days (validation)
- **line.best**: Hier stoppen  
  _EN:_ Stop here
- **ens.forest**: RANDOM FOREST  
  _EN:_ RANDOM FOREST
- **ens.forestNote**: Unabhängige Bäume, nebeneinander  
  _EN:_ Independent trees, side by side
- **ens.boost**: GRADIENT BOOSTING  
  _EN:_ GRADIENT BOOSTING
- **ens.boostNote**: Kleine Bäume in einer Kette  
  _EN:_ Small trees in a chain
- **ens.average**: MITTEL  
  _EN:_ AVERAGE
- **ens.plus**: korrigiert  
  _EN:_ fixes
- **card.tools.title**: Beliebte Bibliotheken  
  _EN:_ Popular libraries
- **card.tools.tag**: TOOLS  
  _EN:_ TOOLS
- **card.tools.body**: XGBoost
LightGBM
CatBoost  
  _EN:_ XGBoost
LightGBM
CatBoost
- **card.use.title**: Wo es glänzt  
  _EN:_ Where it shines
- **card.use.tag**: TABELLENDATEN  
  _EN:_ TABLES OF DATA
- **card.use.body**: Preise, Risiko,
Nachfrage, Kündigungen  
  _EN:_ Prices, risk,
demand, churn
- **s1.label**: Die Frage  
  _EN:_ The question
- **s1.title**: Gradient Boosting  
  _EN:_ Gradient boosting
- **s1.highlight**: Boosting  
  _EN:_ boosting
- **s1.c1**: Hier ist der tägliche Stromverbrauch eines Haushalts über {n} Tage, aufgetragen gegen die Außentemperatur.  
  _EN:_ Here's a household's daily electricity use over {n} days, against the outside temperature.
- **s1.c2**: Können wir den Verbrauch von morgen aus der Wettervorhersage vorhersagen?  
  _EN:_ Can we predict tomorrow's use from the weather forecast?
- **s2.label**: Einfach anfangen  
  _EN:_ Start simple
- **s2.title**: Mit dem Mittelwert anfangen  
  _EN:_ Start with the average
- **s2.highlight**: Mittelwert  
  _EN:_ average
- **s2.c3**: Gradient Boosting beginnt mit der einfachsten Schätzung: dem Mittelwert, {mean} Kilowattstunden, jeden Tag.  
  _EN:_ Gradient boosting starts with the simplest guess: the average, {mean} kilowatt-hours, every day.
- **s2.c4**: Dann schaut es sich die Fehler an: wie weit jeder Tag von dieser Schätzung entfernt ist.  
  _EN:_ Then it looks at the errors: how far each day is from that guess.
- **s3.label**: Ein Baum für die Fehler  
  _EN:_ A tree for the errors
- **s3.title**: Ein Baum für die Fehler  
  _EN:_ Fit a tree to the errors
- **s3.highlight**: Fehler  
  _EN:_ errors
- **s3.c5**: Das nächste Modell ist ein kleiner Entscheidungsbaum, trainiert darauf, diese Fehler vorherzusagen.  
  _EN:_ The next model is a small decision tree, trained to predict those errors.
- **s3.c6**: Er lernt zum Beispiel, dass an kalten Tagen mehr als der Durchschnitt verbraucht wird.  
  _EN:_ It learns, for example, that cold days use more than the average.
- **s4.label**: Ein bisschen addieren  
  _EN:_ Add a little
- **s4.title**: Addiere ein bisschen davon  
  _EN:_ Add a little of it
- **s4.highlight**: ein bisschen  
  _EN:_ a little
- **s4.c7**: Wir addieren einen kleinen Teil der Antwort dieses Baums zur Vorhersage. Hier sind es {learningRate}. Dieser Anteil heißt Lernrate.  
  _EN:_ We add a small part of that tree's answer to the prediction. Here it's {learningRate}. This fraction is called the learning rate.
- **s4.c8**: Kleine Schritte sind sicherer: Kein einzelner Baum kann dominieren.  
  _EN:_ Small steps are safer: no single tree gets to dominate.
- **s5.label**: Wiederholen  
  _EN:_ Repeat
- **s5.title**: Dann wiederholen  
  _EN:_ Then repeat
- **s5.highlight**: wiederholen  
  _EN:_ repeat
- **s5.c9**: Dann wiederholen. Jeder neue Baum lernt die verbleibenden Fehler, und die Kurve passt immer besser.  
  _EN:_ Then repeat. Each new tree learns the errors that are left, and the curve fits better and better.
- **s5.c10**: Nach {nTrees} Bäumen sinkt der mittlere Fehler von {errStart} auf {errEnd} Kilowattstunden.  
  _EN:_ After {nTrees} trees, the average error falls from {errStart} to {errEnd} kilowatt-hours.
- **s6.label**: Wann aufhören  
  _EN:_ When to stop
- **s6.title**: Wissen, wann Schluss ist  
  _EN:_ Know when to stop
- **s6.highlight**: Schluss  
  _EN:_ stop
- **s6.c11**: Machst du zu lange weiter, passt es sich an das Rauschen an. Das ist Overfitting.  
  _EN:_ Keep going too long and it starts fitting noise. That's overfitting.
- **s6.c12**: Also beobachten wir den Fehler auf Validierungsdaten und hören auf, wenn er sich nicht mehr verbessert. Das nennt man Early Stopping.  
  _EN:_ So we watch the error on validation data, and stop when it stops improving. This is called early stopping.
- **s7.label**: Boosting oder Forest  
  _EN:_ Boosting vs a forest
- **s7.title**: Nebeneinander oder in einer Kette  
  _EN:_ Side by side, or in a chain
- **s7.highlight**: in einer Kette  
  _EN:_ in a chain
- **s7.c13**: Ein Random Forest lässt seine Bäume unabhängig wachsen und mittelt sie. Boosting lässt sie nacheinander wachsen, und jeder korrigiert die Fehler des letzten.  
  _EN:_ A random forest grows its trees independently and averages them. Boosting grows them one after another, each fixing the last one's mistakes.
- **s8.label**: In der Praxis  
  _EN:_ In practice
- **s8.title**: Gradient Boosting in der Praxis  
  _EN:_ Gradient boosting in practice
- **s8.highlight**: in der Praxis  
  _EN:_ in practice
- **s8.c14**: Bibliotheken wie XGBoost und LightGBM machen es schnell, und bei Tabellendaten ist es oft das stärkste Modell.  
  _EN:_ Libraries like XGBoost and LightGBM make it fast, and it's often the strongest model for tables of data.
- **s9.label**: Zusammenfassung  
  _EN:_ Recap
- **s9.title**: Gradient Boosting kurz gefasst  
  _EN:_ Gradient boosting in short
- **s9.highlight**: kurz gefasst  
  _EN:_ in short
- **s9.i1**: Mit dem Mittelwert anfangen  
  _EN:_ Start with the average
- **s9.i2**: Einen kleinen Baum an die Fehler anpassen  
  _EN:_ Fit a small tree to the errors
- **s9.i3**: Ein bisschen davon addieren (Lernrate)  
  _EN:_ Add a little of it (learning rate)
- **s9.i4**: Wiederholen  
  _EN:_ Repeat
- **s9.i5**: Aufhören, bevor es overfittet  
  _EN:_ Stop before it overfits
- **s9.c15**: Kurz gesagt: Fang mit dem Mittelwert an, pass einen kleinen Baum an die Fehler an, addiere ein bisschen davon, wiederhole, und hör auf, bevor es overfittet.  
  _EN:_ Recap: start with the average, fit a small tree to the errors, add a little of it, repeat, and stop before it overfits.
- **s9.c16**: Folge mir für mehr Machine Learning, visualisiert.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

German:

> Jeder Baum korrigiert die Fehler des letzten.
>
> Das ist Gradient Boosting in einem Satz. Hier sagt es den täglichen Stromverbrauch eines Haushalts aus der Außentemperatur vorher:
>
> → Mit dem Mittelwert anfangen, 11,0 kWh, jeden Tag
> → Einen kleinen Entscheidungsbaum an die Fehler anpassen, nicht an den Verbrauch
> → Einen kleinen Teil der Antwort dieses Baums addieren (die Lernrate, hier 0,1)
> → Wiederholen: Jeder neue Baum lernt die verbleibenden Fehler
> → Den Fehler auf Validierungsdaten beobachten und aufhören, wenn er sich nicht mehr verbessert (Early Stopping)
>
> Nach 28 Bäumen sinkt der mittlere Trainingsfehler von 2,2 auf 0,7 kWh. Machst du bis 300 weiter, sinkt der Trainingsfehler weiter, aber der Fehler an neuen Tagen steigt wieder. Das ist Overfitting.
>
> Ein Random Forest lässt seine Bäume nebeneinander wachsen und mittelt sie. Boosting lässt sie in einer Kette wachsen, und jeder korrigiert den letzten. Bibliotheken wie XGBoost, LightGBM und CatBoost machen es schnell, und bei Tabellendaten ist es oft das stärkste Modell.
>
> Illustrative Daten. Gebaut mit dem GradientBoostingRegressor von scikit-learn.
>
> #MachineLearning #DataScience #GradientBoosting #XGBoost #KünstlicheIntelligenz

English:

> Each tree fixes the last one's mistakes.
>
> That's gradient boosting in one line. Here it predicts a household's daily electricity use from the outside temperature:
>
> → Start with the average, 11.0 kWh, every day
> → Fit a small decision tree to the errors, not to the usage
> → Add a little of that tree's answer (the learning rate, here 0.1)
> → Repeat: each new tree learns the errors that are left
> → Watch the error on validation data and stop when it stops improving (early stopping)
>
> After 28 trees the average training error falls from 2.2 to 0.7 kWh. Keep going to 300 and the training error keeps falling, but the error on new days rises again. That's overfitting.
>
> A random forest grows its trees side by side and averages them. Boosting grows them in a chain, each one correcting the last. Libraries like XGBoost, LightGBM and CatBoost make it fast, and it's often the strongest model for tables of data.
>
> Illustrative data. Built with scikit-learn's GradientBoostingRegressor.
>
> #MachineLearning #DataScience #GradientBoosting #XGBoost #MLEngineering #Apprenticeship
