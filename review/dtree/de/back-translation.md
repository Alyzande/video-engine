# Back-translation: Decision Trees (5g, German)

Each line: the German text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "du". "Overfitting" stays in English (usual in German ML); Gini impurity is "Gini-Unreinheit".

The English line "Forests fix that, in another video" is translated without "in another video" (no references to other videos).

- **lesson.title**: Entscheidungsbäume  
  _EN:_ Decision Trees
- **lesson.titleHighlight**: bäume  
  _EN:_ Trees
- **category**: Überwachtes Lernen  
  _EN:_ Supervised learning
- **thumb.title**: Wie ein Entscheidungsbaum entscheidet  
  _EN:_ How a decision tree decides
- **thumb.highlight**: Entscheidungsbaum  
  _EN:_ decision tree
- **thumb.tagline**: Machine Learning, visualisiert  
  _EN:_ Machine learning, visualised
- **obj.1**: Erklären, wie ein Baum eine Teilung wählt, indem er die Gini-Unreinheit senkt.  
  _EN:_ Explain how a tree chooses a split by reducing Gini impurity.
- **obj.2**: Die Regeln eines Baums lesen und die Bereiche, die sie abgrenzen.  
  _EN:_ Read a tree's rules and the regions they carve out.
- **obj.3**: Overfitting bei tiefen Bäumen erkennen und es mit Tiefe oder Blattgröße begrenzen.  
  _EN:_ Recognise overfitting in deep trees and control it with depth or leaf size.
- **stage.hook**: Die Frage  
  _EN:_ The question
- **stage.definition**: Die Idee  
  _EN:_ The idea
- **stage.principle**: Reinheit messen  
  _EN:_ Measuring purity
- **stage.mechanism**: So funktioniert's  
  _EN:_ How it works
- **stage.configuration**: Einstellungen  
  _EN:_ Tuning
- **stage.application**: Vorhersagen  
  _EN:_ Predicting
- **stage.limitations**: Grenzen  
  _EN:_ Limitations
- **stage.summary**: Zusammenfassung  
  _EN:_ Recap
- **hud.deliveries**: LIEFERUNGEN  
  _EN:_ DELIVERIES
- **hud.late**: VERSPÄTET  
  _EN:_ LATE
- **hud.gini**: GINI  
  _EN:_ GINI
- **hud.before**: GINI VORHER  
  _EN:_ GINI BEFORE
- **hud.train**: TRAINING  
  _EN:_ TRAINING
- **hud.test**: NEUE DATEN  
  _EN:_ NEW DATA
- **hud.bestDepth**: BESTE TIEFE  
  _EN:_ BEST DEPTH
- **axis.km**: Routenlänge (km)  
  _EN:_ Route distance (km)
- **axis.stops**: Stopps auf der Route  
  _EN:_ Stops on the route
- **axis.depth**: Baumtiefe  
  _EN:_ Tree depth
- **axis.accuracy**: Accuracy  
  _EN:_ Accuracy
- **feat.km**: Strecke  
  _EN:_ Distance
- **feat.stops**: Stopps  
  _EN:_ Stops
- **cls.ontime**: Pünktlich  
  _EN:_ On time
- **cls.late**: Verspätet  
  _EN:_ Late
- **tree.yes**: ja  
  _EN:_ yes
- **tree.no**: nein  
  _EN:_ no
- **line.train**: Trainingsdaten  
  _EN:_ Training data
- **line.test**: Neue Lieferungen  
  _EN:_ New deliveries
- **card.good.title**: Stärken  
  _EN:_ Strengths
- **card.good.tag**: LEICHT ZU ERKLÄREN  
  _EN:_ EASY TO EXPLAIN
- **card.good.body**: Regeln, die jeder lesen kann.
Keine Skalierung der Merkmale nötig.  
  _EN:_ Rules anyone can read.
No feature scaling needed.
- **card.bad.title**: Grenzen  
  _EN:_ Limits
- **card.bad.tag**: INSTABIL  
  _EN:_ UNSTABLE
- **card.bad.body**: Kleine Änderungen an den Daten können den Baum stark verändern.
Random Forests lösen das.  
  _EN:_ Small changes in the data can change the tree a lot.
Forests fix that.
- **s2.label**: Die erste Frage  
  _EN:_ The first question
- **s2.title**: Probier jede Teilung  
  _EN:_ Try every cut
- **s2.highlight**: jede Teilung  
  _EN:_ every cut
- **s3.label**: Das Beste messen  
  _EN:_ Measuring best
- **s3.title**: Mach jede Seite rein  
  _EN:_ Make each side pure
- **s3.highlight**: rein  
  _EN:_ pure
- **s4.label**: Weiter teilen  
  _EN:_ Splitting again
- **s4.title**: Wiederhol es auf jeder Seite  
  _EN:_ Repeat on each side
- **s4.highlight**: Wiederhol  
  _EN:_ Repeat
- **s5.label**: Den Baum lesen  
  _EN:_ Reading the tree
- **s5.title**: Folge den Fragen  
  _EN:_ Follow the questions
- **s5.highlight**: Fragen  
  _EN:_ questions
- **s6.label**: Zu weit gewachsen  
  _EN:_ Growing too far
- **s6.title**: Ein Kästchen pro Punkt  
  _EN:_ A box for every point
- **s6.highlight**: pro Punkt  
  _EN:_ every point
- **s7.label**: Im Zaum halten  
  _EN:_ Keeping it in check
- **s7.title**: Begrenz die Tiefe  
  _EN:_ Limit the depth
- **s7.highlight**: Tiefe  
  _EN:_ depth
- **s8.label**: Stärken und Grenzen  
  _EN:_ Strengths and limits
- **s8.title**: Einfach, aber instabil  
  _EN:_ Simple, but unstable
- **s8.highlight**: instabil  
  _EN:_ unstable
- **s9.label**: Zusammenfassung  
  _EN:_ Recap
- **s9.title**: Entscheidungsbäume kurz gefasst  
  _EN:_ Decision trees in short
- **s9.highlight**: kurz gefasst  
  _EN:_ in short
- **s9.i1**: Stell die Frage, die die Gruppen am besten trennt  
  _EN:_ Ask the question that best separates the groups
- **s9.i2**: Am besten = niedrigste Gini-Unreinheit auf jeder Seite  
  _EN:_ Best = lowest Gini impurity on each side
- **s9.i3**: Wiederhol das auf jeder Seite, damit der Baum wächst  
  _EN:_ Repeat on each side to grow the tree
- **s9.i4**: Früh stoppen: Tiefe oder Blattgröße begrenzen  
  _EN:_ Stop early: limit depth or leaf size
- **s1.c1**: Hier sind {n} Paketlieferungen. Manche kamen pünktlich, manche verspätet.  
  _EN:_ Here are {n} parcel deliveries. Some arrived on time, some were late.
- **s1.c2**: Finden wir einfache Regeln, die sie unterscheiden?  
  _EN:_ Can we find simple rules that tell them apart?
- **s2.c3**: Ein Entscheidungsbaum stellt immer nur eine Ja-oder-Nein-Frage.  
  _EN:_ A decision tree asks one yes-or-no question at a time.
- **s2.c4**: Er probiert jede mögliche Teilung und behält die, die die Gruppen am besten trennt.  
  _EN:_ It tries every possible cut, and keeps the one that best separates the groups.
- **s3.c5**: „Am besten“ heißt: Die Gruppen auf beiden Seiten sind so rein wie möglich.  
  _EN:_ "Best" means the groups on each side are as pure as possible.
- **s3.c6**: Ein gängiges Maß ist die Gini-Unreinheit: Null heißt nur eine Farbe.  
  _EN:_ A common measure is Gini impurity: zero means one colour only.
- **s4.c7**: Dann wiederholt er das auf jeder Seite mit einer neuen Frage.  
  _EN:_ Then it repeats on each side, asking a new question.
- **s4.c8**: Jede Antwort fügt einen Ast hinzu, und das Diagramm wird zu lauter Rechtecken.  
  _EN:_ Each answer adds a branch, and the plot becomes a set of rectangles.
- **s5.c9**: Für eine Vorhersage folgst du den Fragen von oben.  
  _EN:_ To predict, follow the questions from the top.
- **s5.c10**: Mehr als {km} km und mehr als {stops} Stopps? Wahrscheinlich verspätet.  
  _Spoken:_ Mehr als {km} Kilometer und mehr als {stops} Stopps? Wahrscheinlich verspätet.  
  _EN:_ More than {km} km, and more than {stops} stops? Likely to be late.  
  _Spoken:_ More than {km} kilometres, and more than {stops} stops? Likely to be late.
- **s6.c11**: Teilst du immer weiter, kann der Baum für jede einzelne Lieferung ein eigenes Kästchen schneiden.  
  _EN:_ Keep splitting, and the tree can carve a box for every single delivery.
- **s6.c12**: Auf seinen Trainingsdaten erreicht er 100 %, auf neuen Lieferungen nur {test_acc}.  
  _Spoken:_ Auf seinen Trainingsdaten erreicht er 100 Prozent, auf neuen Lieferungen nur {test_acc}.  
  _EN:_ It scores 100% on the data it learned from, and only {test_acc} on new deliveries.  
  _Spoken:_ It scores 100 percent on the data it learned from, and only {test_acc} on new deliveries.
- **s6.c13**: Das ist Overfitting: Er hat das Rauschen auswendig gelernt.  
  _EN:_ That's overfitting: it memorised the noise.
- **s7.c14**: Begrenz die Tiefe, oder verlang eine Mindestzahl an Lieferungen pro Blatt.  
  _EN:_ Limit the depth, or require a minimum number of deliveries per leaf.
- **s7.c15**: Hier funktioniert eine Tiefe von {best_depth} auf neuen Daten am besten.  
  _EN:_ Here, a depth of {best_depth} works best on new data.
- **s8.c16**: Bäume sind leicht zu erklären und brauchen keine Skalierung der Merkmale.  
  _EN:_ Trees are easy to explain, and need no feature scaling.
- **s8.c17**: Aber ein einzelner Baum ist instabil: Kleine Änderungen an den Daten können ihn stark verändern. Random Forests lösen das.  
  _EN:_ But a single tree is unstable: small changes in the data can change it a lot. Forests fix that, in another video.
- **s9.c18**: Kurz gesagt: Stell die Frage, die die Gruppen am besten trennt, wiederhol das, und hör auf, bevor er auswendig lernt.  
  _EN:_ Recap: ask the question that best separates the groups, repeat, and stop before it memorises.
- **s9.c19**: Folge mir für mehr Machine Learning, visualisiert.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

German:

> Wie ein Entscheidungsbaum entscheidet, visualisiert.
>
> Ein Baum stellt immer nur eine Ja-oder-Nein-Frage. Er wählt die Teilung, nach der jede Seite so rein wie möglich ist (niedrigste Gini-Unreinheit), und wiederholt das dann auf jeder Seite.
>
> Im Video: 120 Paketlieferungen. Lange Routen mit vielen Stopps kommen eher zu spät. Ohne Grenzen erreicht der Baum 100 % auf seinen Trainingsdaten, auf neuen Lieferungen aber nur 78 %. Auf Tiefe 2 begrenzt, sind es 87 %.
>
> Jeder Baum im Video ist mit scikit-learn gebaut, du kannst ihn also nachbauen.
>
> #MachineLearning #DataScience #Entscheidungsbaum #Overfitting #Weiterbildung

English:

> How a decision tree decides, visualised.
>
> A tree asks one yes-or-no question at a time, choosing the cut that leaves each side as pure as possible (lowest Gini impurity), then repeats on each side.
>
> In the video, 120 parcel deliveries: long routes with many stops are likely to be late. Grow the tree without limits and it scores 100% on its training data but only 78% on new deliveries. Limited to depth 2, it scores 87%.
>
> Every tree in the video is grown with scikit-learn, so you can reproduce it.
>
> #MachineLearning #DataScience #DecisionTrees #Overfitting #Apprenticeships
