# Back-translation: Random forests (12g, German)

Each line: the German text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "du". "Random Forest", "Bootstrapping", "Split" and "Out-of-Bag" stay in English (usual in German ML).

Pointers to other videos in the series are dropped in the translation (no references to other videos). s2.c4 says "That's high variance: the tree overfits" in place of "the same problem we saw in overfitting".

- **lesson.title**: Random Forests  
  _EN:_ Random forests
- **lesson.titleHighlight**: Forests  
  _EN:_ forests
- **category**: Überwachtes Lernen  
  _EN:_ Supervised learning
- **thumb.title**: Warum viele Bäume einen schlagen  
  _EN:_ Why many trees beat one
- **thumb.highlight**: viele Bäume  
  _EN:_ many trees
- **thumb.tagline**: Machine Learning, visualisiert  
  _EN:_ Machine learning, visualised
- **obj.1**: Erklären, warum ein einzelner Entscheidungsbaum eine hohe Varianz hat.  
  _EN:_ Explain why a single decision tree has high variance.
- **obj.2**: Die zwei Zufallsquellen eines Random Forest beschreiben: per Bootstrapping gezogene Zeilen und zufällige Merkmale bei jedem Split.  
  _EN:_ Describe the two sources of randomness in a random forest: bootstrapped rows and random features at each split.
- **obj.3**: Die Abstimmung eines Forest lesen und den Out-of-Bag-Score als kostenlose Prüfung nutzen.  
  _EN:_ Read a forest's vote, and use the out-of-bag score as a free check.
- **stage.hook**: Die Frage  
  _EN:_ The question
- **stage.definition**: Ein Baum  
  _EN:_ One tree
- **stage.principle**: Bootstrapping  
  _EN:_ Bootstrapping
- **stage.mechanism**: Zufällige Merkmale  
  _EN:_ Random features
- **stage.configuration**: Der Forest  
  _EN:_ The forest
- **stage.limitations**: Der Kompromiss  
  _EN:_ The trade-off
- **stage.summary**: Zusammenfassung  
  _EN:_ Recap
- **unit.wind**: km/h  
  _EN:_ km/h
- **board.time**: ABFLUG  
  _EN:_ DEPARTS
- **board.wind**: WIND  
  _EN:_ WIND
- **board.busy**: FLÜGE/STD.  
  _EN:_ FLIGHTS/HR
- **board.status**: STATUS  
  _EN:_ STATUS
- **cls.ontime**: Pünktlich  
  _EN:_ On time
- **cls.delayed**: Verspätet  
  _EN:_ Delayed
- **tree.yes**: ja  
  _EN:_ yes
- **tree.no**: nein  
  _EN:_ no
- **feat.hour**: Uhrzeit  
  _EN:_ Hour
- **feat.wind**: Wind  
  _EN:_ Wind
- **feat.busy**: Abflüge  
  _EN:_ Departures
- **hud.sample**: BOOTSTRAP-STICHPROBE  
  _EN:_ BOOTSTRAP SAMPLE
- **hud.tree**: EIN BAUM  
  _EN:_ ONE TREE
- **hud.forest**: FOREST  
  _EN:_ FOREST
- **hud.oob**: OUT-OF-BAG  
  _EN:_ OUT-OF-BAG
- **hud.test**: TEST  
  _EN:_ TEST
- **bags.all**: FLÜGE  
  _EN:_ FLIGHTS
- **bags.bag**: BEUTEL  
  _EN:_ BAG
- **bags.out**: AUSGELASSEN  
  _EN:_ LEFT OUT
- **bags.test**: → TESTZEILEN  
  _EN:_ → TEST ROWS
- **eq.bag**: 12 Ziehungen, mit Zurücklegen  
  _EN:_ 12 draws, with replacement
- **eq.picks**: Jeder Split darf nur 2 der 3 Merkmale probieren  
  _EN:_ Each split may try only 2 of the 3 features
- **eq.average**: Eine Zahl vorhersagen? Bäume mitteln  
  _EN:_ Predicting a number? Average the trees
- **picks.split**: SPLIT  
  _EN:_ SPLIT
- **vote.flight**: NEUER FLUG · 20:00 · WIND 16 km/h · 36 ABFLÜGE/STD.  
  _EN:_ NEW FLIGHT · 20:00 · WIND 16 km/h · 36 DEPARTURES/HR
- **line.tree**: Ein Baum  
  _EN:_ One tree
- **line.forest**: Forest  
  _EN:_ Forest
- **axis.trees**: Anzahl der Bäume  
  _EN:_ Number of trees
- **axis.acc**: Genauigkeit bei neuen Flügen  
  _EN:_ Accuracy on new flights
- **card.tree.title**: Ein Baum  
  _EN:_ One tree
- **card.tree.tag**: LESBAR  
  _EN:_ READABLE
- **card.tree.body**: Fragen von Hand
nachverfolgen
Schnell in der Ausführung  
  _EN:_ Follow the questions
by hand
Fast to run
- **card.forest.title**: Ein Forest  
  _EN:_ A forest
- **card.forest.tag**: GENAU  
  _EN:_ ACCURATE
- **card.forest.body**: 100 Bäume zu erklären
Langsamer
Mehr Speicher  
  _EN:_ 100 trees to explain
Slower to run
More memory
- **s2.label**: Ein Baum  
  _EN:_ One tree
- **s2.title**: Andere Daten, anderer Baum  
  _EN:_ Change the data, change the tree
- **s2.highlight**: anderer Baum  
  _EN:_ change the tree
- **s3.label**: Bootstrapping  
  _EN:_ Bootstrapping
- **s3.title**: Viele leicht verschiedene Datensätze  
  _EN:_ Many slightly different datasets
- **s3.highlight**: verschiedene  
  _EN:_ different
- **s4.label**: Zufällige Merkmale  
  _EN:_ Random features
- **s4.title**: Eine zweite Dosis Zufall  
  _EN:_ A second dose of randomness
- **s4.highlight**: Zufall  
  _EN:_ randomness
- **s5.label**: Die Abstimmung  
  _EN:_ The vote
- **s5.title**: Jeder Baum stimmt ab  
  _EN:_ Every tree votes
- **s5.highlight**: stimmt ab  
  _EN:_ votes
- **s6.label**: Warum es klappt  
  _EN:_ Why it works
- **s6.title**: Fehler heben sich auf  
  _EN:_ Mistakes cancel out
- **s6.highlight**: heben sich auf  
  _EN:_ cancel out
- **s7.label**: Gratis-Prüfung  
  _EN:_ A free check
- **s7.title**: Teste an den ausgelassenen Zeilen  
  _EN:_ Test on the rows left out
- **s7.highlight**: ausgelassenen  
  _EN:_ left out
- **s8.label**: Der Kompromiss  
  _EN:_ The trade-off
- **s8.title**: Genauigkeit oder Erklärbarkeit  
  _EN:_ Accuracy vs explanation
- **s8.highlight**: Erklärbarkeit  
  _EN:_ explanation
- **s9.label**: Zusammenfassung  
  _EN:_ Recap
- **s9.title**: Random Forests kurz gefasst  
  _EN:_ Random forests in short
- **s9.highlight**: kurz gefasst  
  _EN:_ in short
- **s9.i1**: Ein tiefer Baum ist fragil: hohe Varianz  
  _EN:_ One deep tree is fragile: high variance
- **s9.i2**: Jeder Baum bekommt eine Bootstrap-Stichprobe der Zeilen  
  _EN:_ Each tree gets a bootstrap sample of the rows
- **s9.i3**: Jeder Split probiert ein paar zufällige Merkmale  
  _EN:_ Each split tries a random few features
- **s9.i4**: Viele Bäume stimmen ab; der Out-of-Bag-Score prüft sie  
  _EN:_ Many trees vote; the out-of-bag score checks them
- **s1.c1**: Hier sind {n} Flüge, mit Abflugzeit, Windgeschwindigkeit und Betrieb am Flughafen, und ob jeder davon verspätet war.  
  _EN:_ Here are {n} flights, with the hour they left, the wind speed and how busy the airport was, and whether each one was delayed.
- **s1.c2**: Können wir vorhersagen, welche Flüge sich verspäten?  
  _EN:_ Can we predict which flights will be late?
- **s2.c3**: Ein Entscheidungsbaum ist ein guter Anfang, aber er ist fragil. Ändere die Daten ein wenig, und du bekommst womöglich einen ganz anderen Baum.  
  _EN:_ A decision tree is a good start, but it's fragile. Change the data a little, and you can get a very different tree.
- **s2.c4**: Das ist hohe Varianz: Der Baum overfittet.  
  _EN:_ That's high variance, the same problem we saw in overfitting.
  
  **Note:** "That's high variance: the tree overfits."
- **s3.c5**: Ein Random Forest lässt viele Bäume wachsen, jeden auf einer anderen Zufallsstichprobe der Zeilen, gezogen mit Zurücklegen.  
  _EN:_ A random forest grows many trees, each on a different random sample of the rows, drawn with replacement.
- **s3.c6**: Das nennt man Bootstrapping. Jede Stichprobe lässt etwa ein Drittel der Zeilen aus.  
  _EN:_ This is called bootstrapping. Each sample leaves out about a third of the rows.
- **s4.c7**: Es gibt eine zweite Dosis Zufall. Bei jedem Split darf ein Baum nur aus ein paar zufälligen Merkmalen wählen.  
  _EN:_ There's a second dose of randomness. At each split, a tree may only choose from a random few of the features.
- **s4.c8**: So verlässt sich nicht jeder Baum auf dasselbe starke Merkmal, und die Bäume sind sich auf nützliche Weise uneinig.  
  _EN:_ That stops every tree from relying on the same strong feature, so the trees disagree in useful ways.
- **s5.c9**: Zur Vorhersage stimmt jeder Baum ab. {votesDelayed} von {nTrees} Bäumen sagen, dieser Flug wird verspätet sein, also sagt der Forest: verspätet.  
  _EN:_ To predict, every tree votes. {votesDelayed} of {nTrees} trees say this flight will be delayed, so the forest says delayed.
- **s5.c10**: Für Zahlen bildet er stattdessen den Mittelwert der Bäume.  
  _EN:_ For numbers, it averages the trees instead.
- **s6.c11**: Jeder Baum macht seine eigenen Fehler, und das Mitteln hebt viele davon auf. Ein Baum liegt bei {accTree} der neuen Flüge richtig. Der Forest bei {accForest}.  
  _EN:_ Each tree makes its own mistakes, and averaging cancels many of them out. One tree gets {accTree} of new flights right. The forest gets {accForest}.
- **s6.c12**: Mehr Bäume führen nicht zu Overfitting. Die Genauigkeit pendelt sich einfach ein.  
  _EN:_ Adding more trees doesn't cause overfitting. The accuracy just levels off.
- **s7.c13**: Die Zeilen, die ein Baum nie gesehen hat, liefern einen kostenlosen Testwert, die Out-of-Bag-Schätzung. Hier sind es {oobAcc}, nah am echten Testwert.  
  _EN:_ The rows each tree never saw give a free test score, called the out-of-bag estimate. Here it's {oobAcc}, close to the real test score.
- **s8.c14**: Der Preis: Du verlierst den einzelnen, lesbaren Baum. Ein Forest ist schwerer zu erklären und langsamer.  
  _EN:_ The cost: you lose the single readable tree. A forest is harder to explain, and slower to run.
- **s9.c15**: Kurz gesagt: zufällige Zeilen, zufällige Merkmale, viele Bäume, eine Abstimmung.  
  _EN:_ Recap: random rows, random features, many trees, one vote.
- **s9.c16**: Folge mir für mehr Machine Learning, visualisiert.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

German:

> Warum viele Bäume einen schlagen.
>
> Ein einzelner Entscheidungsbaum ist fragil: Zieh dieselben Flüge leicht neu, und du bekommst womöglich einen völlig anderen Baum. Im Video ergeben drei Bootstrap-Stichproben derselben 300 Flüge drei Bäume, die jeweils eine andere erste Frage stellen (Wind, Uhrzeit, Betrieb am Flughafen). Das ist hohe Varianz.
>
> Ein Random Forest macht aus dieser Schwäche eine Stärke:
> • jeder Baum wächst auf einer Bootstrap-Stichprobe der Zeilen (gezogen mit Zurücklegen, also bleibt etwa ein Drittel außen vor);
> • bei jedem Split darf ein Baum nur ein paar zufällige Merkmale probieren;
> • jeder Baum stimmt ab, und die Mehrheit gewinnt (bei Zahlen werden die Antworten der Bäume gemittelt).
>
> Bei 3.000 neuen Flügen liegt ein voll ausgewachsener Baum zu 76 % richtig, ein Forest aus 100 Bäumen zu 82 %. Mehr Bäume führen nicht zu Overfitting: Die Genauigkeit pendelt sich ein. Und die Zeilen, die ein Baum nie gesehen hat, liefern eine kostenlose Prüfung, den Out-of-Bag-Score: hier 80 %.
>
> Der Preis: kein einzelner lesbarer Baum mehr, und langsamere Vorhersagen.
>
> Die Flüge sind für den Unterricht simuliert; jede Zahl ist mit scikit-learn berechnet.
>
> #MachineLearning #DataScience #RandomForest #ÜberwachtesLernen #KünstlicheIntelligenz

English:

> Why many trees beat one.
>
> A single decision tree is fragile: resample the same flights a little and you can get a completely different tree. In the video, three bootstrap samples of the same 300 flights give three trees that each ask a different first question (wind, hour of day, how busy the airport is). That's high variance.
>
> A random forest turns that weakness into a strength:
> • each tree is grown on a bootstrap sample of the rows (drawn with replacement, so about a third are left out);
> • at each split, a tree may only try a random few of the features;
> • every tree votes, and the majority wins (or the trees' answers are averaged for numbers).
>
> On 3,000 new flights, one fully grown tree gets 76% right; a forest of 100 trees gets 82%. Adding trees doesn't overfit: accuracy just levels off. And the rows each tree never saw give a free check, the out-of-bag score: 80% here.
>
> The cost: no single readable tree, and slower predictions.
>
> The flights are simulated for teaching; every number is computed with scikit-learn.
>
> #MachineLearning #DataScience #RandomForest #SupervisedLearning #Apprenticeships
