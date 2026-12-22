# Back-translation: Feature scaling (9g, German)

Each line: the German text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Setting: kilometres. The French, German and Russian videos use their own copy of the car data with every distance ×1.609344 (same cars and ages, rounded to 100 km). The nearest car is still A in raw units and B after standardising; unscaled gradient descent takes 224 steps instead of 88 (5 when standardised, as in English), and the taxi has 500,000 km. The mileage axis title says "thousands of km", so its ticks show the number only.

Address form: "du". "Feature Scaling" and "Scaler" stay in English (usual in German ML). The table in the last scene shows spend in euros, as in the data-leakage video.

- **lesson.title**: Feature Scaling  
  _EN:_ Feature scaling
- **lesson.titleHighlight**: Scaling  
  _EN:_ scaling
- **category**: Daten vorbereiten  
  _EN:_ Preparing data
- **thumb.title**: Warum Kilometer die Jahre übertönen  
  _EN:_ Why miles drown out years
- **thumb.highlight**: übertönen  
  _EN:_ drown out
- **thumb.tagline**: Machine Learning, visualisiert  
  _EN:_ Machine learning, visualised
- **obj.1**: Erklären, warum Merkmale in verschiedenen Einheiten Abstände verzerren.  
  _EN:_ Explain why features in different units distort distances.
- **obj.2**: Merkmale standardisieren und mit Min-Max-Skalierung vergleichen.  
  _EN:_ Standardise features, and compare min-max scaling.
- **obj.3**: Wissen, welche Modelle Skalierung brauchen, und den Scaler nur auf Trainingsdaten anpassen.  
  _EN:_ Know which models need scaling, and fit scalers on training data only.
- **stage.hook**: Die Frage  
  _EN:_ The question
- **stage.definition**: Rohe Einheiten  
  _EN:_ Raw units
- **stage.principle**: Standardisieren  
  _EN:_ Standardising
- **stage.mechanism**: Ein neuer Nachbar  
  _EN:_ A new neighbour
- **stage.configuration**: Training  
  _EN:_ Training
- **stage.limitations**: Min-Max  
  _EN:_ Min-max
- **stage.application**: In der Praxis  
  _EN:_ In practice
- **stage.summary**: Zusammenfassung  
  _EN:_ Recap
- **view.x**: Kilometerstand (Tsd. km)  
  _EN:_ Mileage
- **view.y**: Alter (Jahre)  
  _EN:_ Age (years)
- **view.yShort**: Alter  
  _EN:_ Age
- **view.zx**: Kilometerstand (standardisiert)  
  _EN:_ Mileage (standardised)
- **view.zy**: Alter (standardisiert)  
  _EN:_ Age (standardised)
- **view.a**: A  
  _EN:_ A
- **view.b**: B  
  _EN:_ B
- **view.nearest**: AM NÄCHSTEN  
  _EN:_ NEAREST
- **view.trueScale**: ECHTER MASSSTAB: 1 KM = 1 JAHR  
  _EN:_ TRUE SCALE: 1 MILE = 1 YEAR
- **view.thousand**:   
  _EN:_ k
- **hud.distA**: ABSTAND ZU A  
  _EN:_ DISTANCE TO A
- **hud.distB**: ZU B  
  _EN:_ TO B
- **hud.sdMiles**: STANDARDABW. KM  
  _EN:_ SD MILEAGE
- **hud.sdAge**: STANDARDABW. ALTER  
  _EN:_ SD AGE
- **hud.stepsU**: UNSKAL. · SCHRITTE  
  _EN:_ UNSCALED · STEPS
- **hud.stepsS**: SKAL. · SCHRITTE  
  _EN:_ SCALED · STEPS
- **hud.minmax**: KM-STAND, MIN-MAX  
  _EN:_ MIN-MAX SCALED MILEAGE
- **eq.value**: Wert  
  _EN:_ value
- **eq.mean**: Mittelwert  
  _EN:_ mean
- **eq.sd**: Standardabweichung  
  _EN:_ standard deviation
- **eq.fitOn**: Mittelwert und Standardabw.: nur aus dem Trainingsstapel  
  _EN:_ Mean and SD: from the training pile only
- **eq.carA**: A: 68.200 km, 11 Jahre  
  _EN:_ A: 42,400 mi, 11 yrs
- **eq.carB**: B: 72.700 km, 5,2 Jahre  
  _EN:_ B: 45,200 mi, 5.2 yrs
- **gd.unscaled**: Unskaliert  
  _EN:_ Unscaled
- **gd.scaled**: Standardisiert  
  _EN:_ Standardised
- **axis.wMiles**: Gewicht: Kilometerstand  
  _EN:_ Weight: mileage
- **axis.wAge**: Gewicht: Alter  
  _EN:_ Weight: age
- **mm.without**: 40 Autos  
  _EN:_ 40 cars
- **mm.with**: Dieselben 40 Autos …  
  _EN:_ The same 40 cars…
- **mm.taxi**: … plus ein Taxi  
  _EN:_ …plus one taxi
- **card.needs.title**: Braucht Skalierung  
  _EN:_ Needs scaling
- **card.needs.tag**: ABSTÄNDE  
  _EN:_ DISTANCES
- **card.needs.body**: K-Means / Nächste Nachbarn / PCA / Neuronale Netze  
  _EN:_ K-means
Nearest neighbours
PCA
Neural networks
- **card.not.title**: Braucht keine  
  _EN:_ Doesn't
- **card.not.tag**: SPLITS  
  _EN:_ SPLITS
- **card.not.body**: Entscheidungsbäume / Random Forests  
  _EN:_ Decision trees
Random forests
- **col.signup**: SEIT  
  _EN:_ JOINED
- **col.plan**: TARIF  
  _EN:_ PLAN
- **col.spend**: UMSATZ  
  _EN:_ SPEND
- **col.closed**: GEKÜNDIGT  
  _EN:_ CLOSED ON
- **col.left**: WEG?  
  _EN:_ LEFT?
- **pile.train**: TRAINING  
  _EN:_ TRAIN
- **pile.test**: TEST  
  _EN:_ TEST
- **s2.label**: Rohe Einheiten  
  _EN:_ Raw units
- **s2.title**: Kilometer übertönen Jahre  
  _EN:_ Miles drown out years
- **s2.highlight**: übertönen  
  _EN:_ drown out
- **s3.label**: Standardisieren  
  _EN:_ Standardising
- **s3.title**: Alle Spalten auf eine Skala  
  _EN:_ Put every column on one scale
- **s3.highlight**: eine Skala  
  _EN:_ one scale
- **s4.label**: Ein neuer Nachbar  
  _EN:_ A new neighbour
- **s4.title**: Jetzt zählt das Alter  
  _EN:_ Now age counts
- **s4.highlight**: zählt das Alter  
  _EN:_ age counts
- **s5.label**: Training  
  _EN:_ Training
- **s5.title**: Ein runderes Tal  
  _EN:_ A rounder valley
- **s5.highlight**: runderes  
  _EN:_ rounder
- **s6.label**: Min-Max  
  _EN:_ Min-max
- **s6.title**: Ein einziger Extremwert  
  _EN:_ One extreme value
- **s6.highlight**: Extremwert  
  _EN:_ extreme
- **s7.label**: Wer braucht es  
  _EN:_ Who needs it
- **s7.title**: Welche Modelle brauchen Skalierung?  
  _EN:_ Which models need scaling?
- **s7.highlight**: brauchen Skalierung  
  _EN:_ need scaling
- **s8.label**: Kein Leck  
  _EN:_ Don't leak
- **s8.title**: Scaler nur auf Trainingsdaten  
  _EN:_ Fit the scaler on training data
- **s8.highlight**: Trainingsdaten  
  _EN:_ training data
- **s9.label**: Zusammenfassung  
  _EN:_ Recap
- **s9.title**: Feature Scaling kurz gefasst  
  _EN:_ Feature scaling in short
- **s9.highlight**: kurz gefasst  
  _EN:_ in short
- **s9.i1**: In rohen Einheiten dominieren große Zahlen  
  _EN:_ Raw units let big numbers dominate
- **s9.i2**: Standardisieren: Mittelwert abziehen, durch Standardabw. teilen  
  _EN:_ Standardise: subtract the mean, divide by the SD
- **s9.i3**: Abstands- und Gradientenmodelle brauchen es, Bäume nicht  
  _EN:_ Distance and gradient models need it; trees don't
- **s9.i4**: Scaler nur auf Trainingsdaten anpassen  
  _EN:_ Fit the scaler on training data only
- **s1.c1**: Hier sind {n} Gebrauchtwagen, nach Kilometerstand und Alter.  
  _EN:_ Here are {n} used cars, by mileage and age.
- **s1.c2**: Welches Auto ist diesem am ähnlichsten: A oder B?  
  _EN:_ Which car is most like this one: A, or B?
- **s2.c3**: Viele Modelle messen Ähnlichkeit als Abstand.  
  _EN:_ Many models measure similarity as distance.
- **s2.c4**: Aber in rohen Einheiten zählen tausend Kilometer tausendmal so viel wie ein Jahr Alter.  
  _EN:_ But in raw units, a thousand miles counts a thousand times more than one year of age.
  
  **Note:** "…a thousand kilometres count a thousand times as much as one year of age."
- **s2.c5**: Also entscheidet der Kilometerstand alles, und das Alter wird ignoriert.  
  _EN:_ So mileage decides everything, and age is ignored.
- **s3.c6**: Standardisieren behebt das: Zieh von jeder Spalte ihren Mittelwert ab und teile durch ihre Standardabweichung.  
  _EN:_ Standardising fixes this: subtract each column's mean, then divide by its standard deviation.
- **s3.c7**: Jetzt bedeutet eine Einheit eine Standardabweichung, in jeder Spalte.  
  _EN:_ Now one unit means one standard deviation, in every column.
- **s4.c8**: Und das nächste Auto ändert sich, weil das Alter endlich zählt.  
  _EN:_ And the nearest car changes, because age finally counts.
- **s5.c9**: Skalierung hilft auch beim Training. Unskaliert läuft der Gradientenabstieg im Zickzack durch ein enges Tal.  
  _EN:_ Scaling helps training too. Unscaled, gradient descent zig-zags down a narrow valley.
- **s5.c10**: Skaliert ist das Tal viel runder, und er ist in {scaledSteps} Schritten am Ziel statt in {unscaledSteps}.  
  _EN:_ Scaled, the valley is much rounder, and it gets there in {scaledSteps} steps instead of {unscaledSteps}.
- **s6.c11**: Eine andere Möglichkeit, die Min-Max-Skalierung, drückt jede Spalte zwischen null und eins.  
  _EN:_ Another option, min-max scaling, squeezes each column between zero and one.
- **s6.c12**: Aber ein einziger Extremwert, etwa ein Taxi mit {taxi} Kilometern, quetscht alles andere zusammen.  
  _EN:_ But one extreme value, like a taxi with {taxi} miles, squashes everything else.
- **s7.c13**: Modelle, die auf Abständen oder Gradienten beruhen, brauchen Skalierung: K-Means, nächste Nachbarn, PCA und neuronale Netze.  
  _EN:_ Models built on distances or gradients need scaling: K-means, nearest neighbours, PCA and neural networks.
- **s7.c14**: Baumbasierte Modelle nicht. Ein Split funktioniert in jeder Einheit gleich.  
  _EN:_ Tree-based models don't. A split works the same in any units.
- **s8.c15**: Und pass den Scaler nur auf den Trainingsdaten an, sonst sickert das Testset durch.  
  _EN:_ And fit the scaler on training data only, or the test set leaks in.
- **s9.c16**: Kurz gesagt: Standardisiere für Abstands- und Gradientenmodelle, achte auf Extremwerte und passe nur auf Trainingsdaten an.  
  _EN:_ Recap: standardise for distance and gradient models, watch for extreme values, and fit on training data only.
- **s9.c17**: Folge mir für mehr Machine Learning, visualisiert.  
  _EN:_ Follow for more machine learning, visualised.
- **cur.prefix**:   
  _EN:_ £
- **cur.suffix**:  €  
  _EN:_ 

**linkedin.post**

German:

> Warum Kilometer die Jahre übertönen.
>
> Frag, welcher Gebrauchtwagen einem anderen am ähnlichsten ist, nach Kilometerstand und Alter, und in rohen Einheiten gewinnt jedes Mal der Kilometerstand: Tausend Kilometer Unterschied zählen tausendmal so viel wie ein Jahr. Im Video hat das „nächste“ Auto fast denselben Kilometerstand, ist aber sechs Jahre älter.
>
> Standardisiere jede Spalte (Mittelwert abziehen, durch die Standardabweichung teilen), und das Alter zählt endlich: Das nächste Auto ändert sich. Auch das Training profitiert: Auf denselben Daten braucht der Gradientenabstieg 5 Schritte statt 224.
>
> Die Min-Max-Skalierung ist die andere gängige Option, aber ein einziger Extremwert, etwa ein Taxi mit 500.000 km, quetscht alles andere zusammen.
>
> K-Means, nächste Nachbarn, PCA und neuronale Netze brauchen Skalierung; Entscheidungsbäume und Random Forests nicht. Und pass den Scaler nur auf den Trainingsdaten an.
>
> Die Autos sind für den Unterricht simuliert; jede Zahl ist berechnet und mit scikit-learn gegengeprüft.
>
> #MachineLearning #DataScience #FeatureEngineering #Datenvorbereitung #KünstlicheIntelligenz

English:

> Why miles drown out years.
>
> Ask which used car is most like another, by mileage and age, and in raw units mileage wins every time: a gap of a thousand miles counts a thousand times more than a year. In the video, the 'nearest' car has almost the same mileage, but is six years older.
>
> Standardise each column (subtract its mean, divide by its standard deviation) and age finally counts: the nearest car changes. It helps training too: on the same data, gradient descent needs 5 steps instead of 88.
>
> Min-max scaling is the other common option, but one extreme value, like a 310,000-mile taxi, squashes everything else.
>
> K-means, nearest neighbours, PCA and neural networks need scaling; decision trees and random forests don't. And fit the scaler on training data only.
>
> The cars are simulated for teaching; every number is computed and cross-checked against scikit-learn.
>
> #MachineLearning #DataScience #FeatureEngineering #DataPreparation #Apprenticeships

**Note:** Figures in kilometres: 5 steps instead of 224; a 500,000 km taxi.
