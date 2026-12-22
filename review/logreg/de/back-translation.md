# Back-translation: Logistic regression (8g, German)

Each line: the German text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "du". "Log Loss", "Odds" and "Expected Goals" stay in English (usual in German ML and football); the sigmoid is "Sigmoidfunktion", the cut-off "Schwellenwert".

The English line "Choose the cut-off the way we did for precision and recall: by the cost of each mistake" is translated as "Choose the cut-off by the cost of each mistake" (no references to other videos).

- **lesson.title**: Logistische Regression  
  _EN:_ Logistic regression
- **lesson.titleHighlight**: Logistische  
  _EN:_ Logistic
- **category**: Überwachtes Lernen  
  _EN:_ Supervised learning
- **thumb.title**: Von einer Geraden zu einer Wahrscheinlichkeit  
  _EN:_ From a straight line to a probability
- **thumb.highlight**: Wahrscheinlichkeit  
  _EN:_ probability
- **thumb.tagline**: Machine Learning, visualisiert  
  _EN:_ Machine learning, visualised
- **obj.1**: Erklären, warum eine Gerade keine Wahrscheinlichkeit modellieren kann und wie die Sigmoidfunktion das löst.  
  _EN:_ Explain why a straight line can't model a probability, and how the sigmoid fixes it.
- **obj.2**: Eine Wahrscheinlichkeit an einer angepassten Kurve ablesen und ein Odds Ratio interpretieren.  
  _EN:_ Read a probability off a fitted curve and interpret an odds ratio.
- **obj.3**: Log Loss, Schwellenwert und lineare Entscheidungsgrenze beschreiben.  
  _EN:_ Describe log loss, the cut-off and the linear decision boundary.
- **stage.hook**: Die Frage  
  _EN:_ The question
- **stage.definition**: Die Idee  
  _EN:_ The idea
- **stage.principle**: Ablesen  
  _EN:_ Reading it
- **stage.mechanism**: Wie es lernt  
  _EN:_ How it learns
- **stage.configuration**: Entscheiden  
  _EN:_ Deciding
- **stage.application**: In der Praxis  
  _EN:_ In practice
- **stage.summary**: Zusammenfassung  
  _EN:_ Recap
- **axis.distance**: Entfernung zum Tor (m)  
  _EN:_ Distance from goal (m)
- **axis.chance**: Torchance  
  _EN:_ Chance of scoring
- **axis.chanceShort**: Chance  
  _EN:_ Chance
- **axis.angle**: Winkel zur Mitte (°)  
  _EN:_ Angle off centre (°)
- **lbl.goal**: TOR  
  _EN:_ GOAL
- **lbl.miss**: DANEBEN  
  _EN:_ MISS
- **lbl.impossible**: UNMÖGLICH: UNTER 0 %  
  _EN:_ IMPOSSIBLE: BELOW 0%
- **lbl.predictGoal**: TOR VORHERGESAGT  
  _EN:_ PREDICT GOAL
- **lbl.goalHud**: ● TOR  
  _EN:_ ● GOAL
- **lbl.missHud**: ● DANEBEN  
  _EN:_ ● MISS
- **hud.logloss**: LOG LOSS  
  _EN:_ LOG LOSS
- **hud.odds**: ODDS × PRO METER  
  _EN:_ ODDS × PER METRE
- **eq.distance**: Entfernung  
  _EN:_ distance
- **eq.slope**: −0,19  
  _EN:_ -0.19
- **eq.intercept**:  + 2,15  
  _EN:_  + 2.15
- **card.xg.title**: Fußball  
  _EN:_ Football
- **card.xg.tag**: EXPECTED GOALS  
  _EN:_ EXPECTED GOALS
- **card.xg.body**: Die Chance, dass ein Schuss ein Tor wird, je nachdem, wo er abgegeben wurde.  
  _EN:_ The chance each shot scores, from where it was taken.
- **card.credit.title**: Banken  
  _EN:_ Banking
- **card.credit.tag**: KREDIT-SCORING  
  _EN:_ CREDIT SCORING
- **card.credit.body**: Die Chance, dass ein Kredit zurückgezahlt wird. Jedes Gewicht ist leicht zu erklären.  
  _EN:_ The chance a loan is repaid. Each weight is easy to explain.
- **s2.label**: Gerade  
  _EN:_ Straight line
- **s2.title**: Eine Gerade versagt  
  _EN:_ A straight line breaks
- **s2.highlight**: versagt  
  _EN:_ breaks
- **s3.label**: Die Sigmoidfunktion  
  _EN:_ The sigmoid
- **s3.title**: Bieg sie zu einem S  
  _EN:_ Bend it into an S
- **s3.highlight**: S  
  _EN:_ an S
- **s4.label**: Ablesen  
  _EN:_ Reading it
- **s4.title**: Lies eine Wahrscheinlichkeit ab  
  _EN:_ Read off a probability
- **s4.highlight**: Wahrscheinlichkeit  
  _EN:_ probability
- **s5.label**: Log Loss  
  _EN:_ Log loss
- **s5.title**: Bestrafe selbstsichere Fehler  
  _EN:_ Punish confident mistakes
- **s5.highlight**: selbstsichere Fehler  
  _EN:_ confident mistakes
- **s6.label**: Im Inneren  
  _EN:_ Inside
- **s6.title**: Innen eine Gerade  
  _EN:_ A straight line inside
- **s6.highlight**: Innen  
  _EN:_ inside
- **s7.label**: Schwellenwert  
  _EN:_ Cut-off
- **s7.title**: Von der Chance zur Entscheidung  
  _EN:_ From chance to decision
- **s7.highlight**: Entscheidung  
  _EN:_ decision
- **s8.label**: Zwei Merkmale  
  _EN:_ Two inputs
- **s8.title**: Eine gerade Grenze  
  _EN:_ A straight boundary
- **s8.highlight**: gerade  
  _EN:_ straight
- **s9.label**: In der Praxis  
  _EN:_ In practice
- **s9.title**: Wo man sie einsetzt  
  _EN:_ Where it's used
- **s9.highlight**: einsetzt  
  _EN:_ used
- **s10.label**: Zusammenfassung  
  _EN:_ Recap
- **s10.title**: Logistische Regression kurz gefasst  
  _EN:_ Logistic regression in short
- **s10.highlight**: kurz gefasst  
  _EN:_ in short
- **s10.i1**: Innen eine Gerade  
  _EN:_ A straight line inside
- **s10.i2**: Eine Sigmoidfunktion macht daraus eine Wahrscheinlichkeit  
  _EN:_ A sigmoid squeezes it into a probability
- **s10.i3**: Trainiert durch Minimieren des Log Loss  
  _EN:_ Trained by minimising log loss
- **s10.i4**: Ein Schwellenwert macht aus Chancen Entscheidungen  
  _EN:_ A cut-off turns chances into decisions
- **s1.c1**: Hier sind {n} Torschüsse, und ob jeder davon reinging.  
  _EN:_ Here are {n} shots at goal, and whether each one went in.
- **s1.c2**: Können wir die Chance vorhersagen, dass ein Schuss ein Tor wird, je nachdem, aus welcher Entfernung er kam?  
  _EN:_ Can we predict the chance a shot scores, from how far out it was taken?
- **s2.c3**: Eine Gerade funktioniert nicht. Aus großer Entfernung sagt sie eine Chance unter null vorher, und das ist unmöglich.  
  _EN:_ A straight line doesn't work. Far out, it predicts a chance below zero, which is impossible.
- **s3.c4**: Die logistische Regression biegt die Gerade zu einer S-förmigen Kurve, die immer zwischen null und eins bleibt.  
  _EN:_ Logistic regression bends the line into an S-shaped curve that always stays between zero and one.
- **s3.c5**: Diese Kurve heißt Sigmoidfunktion.  
  _EN:_ The curve is called the sigmoid.
- **s4.c6**: Lies sie so: Ein Schuss aus {d} Metern wird in etwa {p} der Fälle ein Tor.  
  _EN:_ Read it like this: a shot from {d} metres scores about {p} of the time.
- **s5.c7**: Beim Training wird die Kurve so angepasst, dass Treffer hohe Chancen bekommen und Fehlschüsse niedrige.  
  _EN:_ Training adjusts the curve to give high chances to the shots that scored, and low chances to the misses.
- **s5.c8**: Selbstsichere falsche Antworten werden am härtesten bestraft. Diese Strafe heißt Log Loss.  
  _EN:_ Confident wrong answers are punished hardest. This penalty is called log loss.
- **s6.c9**: Innen ist es immer noch eine Gerade, eine gewichtete Summe der Merkmale. Die Sigmoidfunktion macht daraus eine Wahrscheinlichkeit.  
  _EN:_ Inside, it's still a straight line, a weighted sum of the inputs. The sigmoid squeezes it into a probability.
- **s6.c10**: Jeder zusätzliche Meter multipliziert die Odds für ein Tor mit {oddsRatio}.  
  _EN:_ Each extra metre multiplies the odds of scoring by {oddsRatio}.
  
  **Note:** "Each extra metre multiplies the odds of a goal by 0.83."
- **s7.c11**: Für eine Ja-Nein-Entscheidung wählst du einen Schwellenwert. Bei fünfzig Prozent gelten Schüsse aus weniger als {boundary} Metern als Tore.  
  _EN:_ To make a yes-or-no call, pick a cut-off. At fifty percent, shots from inside {boundary} metres are predicted goals.
- **s7.c12**: Wähle den Schwellenwert nach den Kosten jedes Fehlers.  
  _EN:_ Choose the cut-off the way we did for precision and recall: by the cost of each mistake.
  
  **Note:** "Choose the cut-off by the cost of each mistake."
- **s8.c13**: Mit zwei Merkmalen, etwa Entfernung und Winkel, wird die Grenze zwischen Toren und Fehlschüssen eine Gerade.  
  _EN:_ With two inputs, like distance and angle, the boundary between goals and misses becomes a straight line.
- **s8.c14**: Darum nennt man die logistische Regression einen linearen Klassifikator.  
  _EN:_ That's why logistic regression is called a linear classifier.
- **s9.c15**: Das ist die Idee hinter Expected Goals im Fußball, und Banken bewerten damit Kreditanträge, weil die Gewichte leicht zu erklären sind.  
  _EN:_ It's the idea behind expected goals in football, and it's used to score loan applications, because its weights are easy to explain.
- **s10.c16**: Kurz gesagt: innen eine Gerade, außen eine Sigmoidfunktion, trainiert mit Log Loss, und ein Schwellenwert für die Entscheidung.  
  _EN:_ Recap: a straight line inside, a sigmoid outside, trained with log loss, and a cut-off to decide.
- **s10.c17**: Folge mir für mehr Machine Learning, visualisiert.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

German:

> Von einer Geraden zu einer Wahrscheinlichkeit.
>
> Ein Ja-Nein-Ergebnis, zum Beispiel ob ein Torschuss reingeht, mit einer Geraden vorherzusagen, klappt nicht: Aus großer Entfernung sagt sie eine Chance unter null vorher.
>
> Die logistische Regression behält die Gerade im Inneren (eine gewichtete Summe der Merkmale) und schickt sie durch eine S-förmige Kurve, die Sigmoidfunktion. So wird jede Vorhersage eine Wahrscheinlichkeit zwischen 0 und 1. Trainiert wird sie durch Minimieren des Log Loss, der selbstsichere falsche Antworten am härtesten bestraft.
>
> In der Stichprobe von 100 Schüssen im Video multipliziert jeder zusätzliche Meter die Odds für ein Tor mit 0,83, und bei einem Schwellenwert von 50 % gelten Schüsse aus weniger als 11,2 Metern als Tore. Dieselbe Idee steckt hinter Expected Goals (xG) im Fußball und hinter dem Kredit-Scoring der Banken.
>
> Die Schüsse sind für den Unterricht simuliert; jede Zahl ist berechnet und mit scikit-learn gegengeprüft.
>
> #MachineLearning #DataScience #LogistischeRegression #Klassifikation #KünstlicheIntelligenz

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
