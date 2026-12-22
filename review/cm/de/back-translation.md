# Back-translation: Confusion matrix (14g, German)

Each line: the German text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "du". "Recall" and "Precision" stay in English (usual in German ML); accuracy is "Genauigkeit". Camera traps are "Wildkameras".

Pointers to other videos in the series are dropped in the translation (no references to other videos). s7.c14 drops "as we did in precision and recall".

- **lesson.title**: Konfusionsmatrix  
  _EN:_ Confusion matrix
- **lesson.titleHighlight**: Konfusion  
  _EN:_ Confusion
- **category**: Modellbewertung  
  _EN:_ Evaluating models
- **thumb.title**: Welche Fehler macht dein Modell?  
  _EN:_ Which mistakes is your model making?
- **thumb.highlight**: Fehler  
  _EN:_ mistakes
- **thumb.tagline**: Machine Learning, visualisiert  
  _EN:_ Machine learning, visualised
- **obj.1**: Eine Konfusionsmatrix mit mehreren Klassen lesen: Zeilen sind die Wahrheit, Spalten die Vorhersagen.  
  _EN:_ Read a multi-class confusion matrix: rows are the truth, columns the predictions.
- **obj.2**: Recall entlang einer Zeile und Precision entlang einer Spalte finden.  
  _EN:_ Find recall along a row and precision down a column.
- **obj.3**: Die Genauigkeitsfalle erkennen, wenn eine Klasse dominiert, und Zeilen für seltene Klassen normalisieren.  
  _EN:_ Spot the accuracy trap when one class dominates, and normalise rows for rare classes.
- **stage.hook**: Die Frage  
  _EN:_ The question
- **stage.definition**: Die Matrix  
  _EN:_ The matrix
- **stage.principle**: Ablesen  
  _EN:_ Reading it
- **stage.mechanism**: Die Falle  
  _EN:_ The trap
- **stage.limitations**: Ein faules Modell  
  _EN:_ A lazy model
- **stage.configuration**: Seltene Klassen  
  _EN:_ Rare classes
- **stage.application**: In der Praxis  
  _EN:_ In practice
- **stage.summary**: Zusammenfassung  
  _EN:_ Recap
- **cls.fox**: Fuchs  
  _EN:_ Fox
- **cls.badger**: Dachs  
  _EN:_ Badger
- **cls.hedgehog**: Igel  
  _EN:_ Hedgehog
- **cls.empty**: Leer  
  _EN:_ Empty
- **axis.truth**: WAHR  
  _EN:_ TRUE
- **axis.predicted**: VORHERGESAGT  
  _EN:_ PREDICTED
- **axis.recall**: RECALL  
  _EN:_ RECALL
- **axis.precision**: PRECISION  
  _EN:_ PRECISION
- **hud.photos**: FOTOS  
  _EN:_ PHOTOS
- **hud.accuracy**: GENAUIGKEIT  
  _EN:_ ACCURACY
- **hud.empty**: LEERE BILDER  
  _EN:_ EMPTY FRAMES
- **hud.lazy**: FAULES MODELL  
  _EN:_ LAZY MODEL
- **hud.lazyModel**: IMMER „LEER“  
  _EN:_ ALWAYS "EMPTY"
- **hud.rowPct**: ZEILEN IN %  
  _EN:_ ROWS AS %
- **eq.lazy**: 90 % genau, 0 Tiere gefunden  
  _EN:_ 90% accurate, 0 animals found
- **card.improve.title**: Wo verbessern  
  _EN:_ Where to improve
- **card.improve.tag**: MEHR DATEN  
  _EN:_ MORE DATA
- **card.improve.body**: Mehr Nachtfotos von Dachsen und Igeln  
  _EN:_ More night photos
of badgers and
hedgehogs
- **card.cost.title**: Welche Fehler teuer sind  
  _EN:_ Which errors cost most
- **card.cost.tag**: KOSTEN  
  _EN:_ COSTS
- **card.cost.body**: Ein verpasstes seltenes Tier oder ein Fehlalarm, den man von Hand prüft  
  _EN:_ A missed rare animal
vs a false alarm
to check by hand
- **s2.label**: Die Matrix  
  _EN:_ The matrix
- **s2.title**: Wahrheit in Zeilen, Vorhersagen in Spalten  
  _EN:_ Truth in rows, guesses in columns
- **s2.highlight**: Vorhersagen  
  _EN:_ guesses
- **s3.label**: Ablesen  
  _EN:_ Reading it
- **s3.title**: Genau welche Verwechslungen  
  _EN:_ Exactly which mix-ups
- **s3.highlight**: Verwechslungen  
  _EN:_ mix-ups
- **s4.label**: Die Falle  
  _EN:_ The trap
- **s4.title**: Die meisten Bilder sind leer  
  _EN:_ Most frames are empty
- **s4.highlight**: leer  
  _EN:_ empty
- **s5.label**: Ein faules Modell  
  _EN:_ A lazy model
- **s5.title**: Genau, und nutzlos  
  _EN:_ Accurate, and useless
- **s5.highlight**: nutzlos  
  _EN:_ useless
- **s6.label**: Seltene Klassen  
  _EN:_ Rare classes
- **s6.title**: Zeilen in Prozent zeigen  
  _EN:_ Show rows as percentages
- **s6.highlight**: Prozent  
  _EN:_ percentages
- **s7.label**: In der Praxis  
  _EN:_ In practice
- **s7.title**: Was die Matrix dir sagt  
  _EN:_ What the matrix tells you
- **s7.highlight**: dir sagt  
  _EN:_ tells you
- **s8.label**: Zusammenfassung  
  _EN:_ Recap
- **s8.title**: Konfusionsmatrix kurz gefasst  
  _EN:_ Confusion matrix in short
- **s8.highlight**: kurz gefasst  
  _EN:_ in short
- **s8.i1**: Zeilen sind die Wahrheit, Spalten die Vorhersagen  
  _EN:_ Rows are the truth, columns are the guesses
- **s8.i2**: Die Diagonale ist richtig; der Rest sind Verwechslungen  
  _EN:_ The diagonal is correct; the rest are mix-ups
- **s8.i3**: Recall entlang einer Zeile, Precision entlang einer Spalte  
  _EN:_ Recall along a row, precision down a column
- **s8.i4**: Genauigkeit kann ein nutzloses Modell verbergen  
  _EN:_ Accuracy can hide a useless model
- **s1.c1**: Die Wildkameras eines Naturschutzvereins machen jede Nacht Tausende Fotos. Ein Modell beschriftet jedes davon: Fuchs, Dachs, Igel oder leer.  
  _EN:_ A wildlife charity's camera traps take thousands of photos a night. A model labels each one: fox, badger, hedgehog, or empty.
- **s1.c2**: Es ist zu {accuracy} genau. Klingt gut. Aber welche Fehler macht es?  
  _EN:_ It's {accuracy} accurate. Sounds great. But which mistakes is it making?
- **s2.c3**: Eine Konfusionsmatrix sortiert jede Vorhersage in ein Raster. Jede Zeile ist die wahre Antwort, jede Spalte die Vorhersage des Modells.  
  _EN:_ A confusion matrix sorts every prediction into a grid. Each row is the true answer, each column is the model's guess.
- **s2.c4**: Richtige Antworten landen auf der Diagonale. Alles außerhalb der Diagonale ist ein Fehler.  
  _EN:_ Correct answers land on the diagonal. Everything off the diagonal is a mistake.
- **s3.c5**: Jetzt siehst du genau, welche Verwechslungen passieren. {badgerAsHedgehog} Dachse wurden für Igel gehalten: Beide sind nachts klein, flach und grau.  
  _EN:_ Now you can see exactly which mix-ups happen. {badgerAsHedgehog} badgers were called hedgehogs: both are small, low and grey at night.
- **s3.c6**: Lies entlang einer Zeile für den Recall: Von allen echten Dachsen wurden nur {badgerRecall} gefunden.  
  _EN:_ Read along a row for recall: of all the real badgers, only {badgerRecall} were found.
- **s3.c7**: Lies entlang einer Spalte für die Precision: Von allem, was als Igel erkannt wurde, waren {hedgehogPrecision} wirklich welche.  
  _EN:_ Read down a column for precision: of everything called a hedgehog, {hedgehogPrecision} really were.
- **s4.c8**: Hier ist die Falle. {emptyShare} der Fotos sind leer.  
  _EN:_ Here's the trap. {emptyShare} of the photos are empty.
- **s4.c9**: Ein nutzloses Modell, das immer „leer“ sagt, ist zu {lazyAccuracy} genau und findet nie ein einziges Tier.  
  _EN:_ A useless model that always says "empty" scores {lazyAccuracy} accurate, and never finds a single animal.
- **s5.c10**: Seine Konfusionsmatrix verrät es: eine volle Spalte, und null Recall für jedes Tier.  
  _EN:_ Its confusion matrix gives it away: one full column, and zero recall for every animal.
- **s5.c11**: Wenn also eine Klasse dominiert, schau dir die Matrix an, nicht nur die Genauigkeit.  
  _EN:_ So when one class dominates, look at the matrix, not just the accuracy.
- **s6.c12**: Zeig bei seltenen Klassen jede Zeile in Prozent. Dann sind die Fehler bei einem seltenen Tier so leicht zu sehen wie bei einem häufigen.  
  _EN:_ With rare classes, show each row as percentages. Then a rare animal's mistakes are as easy to see as a common one's.
- **s7.c13**: Die Matrix zeigt dir, wo du verbessern kannst: hier mit mehr Nachtfotos von Dachsen und Igeln.  
  _EN:_ The matrix tells you where to improve: here, more night-time photos of badgers and hedgehogs.
- **s7.c14**: Und sie lässt dich Fehler nach ihren Kosten gewichten.  
  _EN:_ And it lets you weigh mistakes by their cost, as we did in precision and recall.
  
  **Note:** "And it lets you weigh mistakes by their cost."
- **s8.c15**: Kurz gesagt: Zeilen sind die Wahrheit, Spalten die Vorhersagen, die Diagonale ist richtig, und Genauigkeit kann ein nutzloses Modell verbergen.  
  _EN:_ Recap: rows are the truth, columns are the guesses, the diagonal is correct, and accuracy can hide a useless model.
- **s8.c16**: Folge mir für mehr Machine Learning, visualisiert.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

German:

> Welche Fehler macht dein Modell?
>
> Ein Wildkamera-Modell beschriftet Nachtfotos als Fuchs, Dachs, Igel oder leer, und es ist zu 95 % genau. Klingt gut. Die Konfusionsmatrix erzählt die wahre Geschichte.
>
> Zeilen sind das echte Tier, Spalten die Vorhersage des Modells; die Diagonale ist richtig, alles andere ist eine Verwechslung. Im Video:
> • 11 von 30 Dachsen wurden für Igel gehalten (nachts klein, flach und grau);
> • entlang einer Zeile steht der Recall: Nur 60 % der Dachse wurden gefunden;
> • entlang einer Spalte die Precision: Von allem, was als Igel erkannt wurde, waren nur 45 % wirklich welche.
>
> Und die Falle: 90 % der Fotos sind leer. Ein Modell, das immer „leer“ sagt, ist zu 90 % genau und findet nie ein einziges Tier. Seine Matrix verrät es sofort: eine volle Spalte, null Recall für jedes Tier.
>
> Wenn eine Klasse dominiert, schau dir die Matrix an, nicht nur die Genauigkeit, und zeig jede Zeile in Prozent, damit seltene Klassen leicht zu lesen sind.
>
> Die Fotos sind für den Unterricht simuliert; jede Zahl ist berechnet und mit scikit-learn gegengeprüft.
>
> #MachineLearning #DataScience #Modellbewertung #Konfusionsmatrix #KünstlicheIntelligenz

English:

> Which mistakes is your model making?
>
> A camera-trap model labels night photos as fox, badger, hedgehog or empty, and it's 95% accurate. Sounds great. The confusion matrix tells the real story.
>
> Rows are the true animal, columns are the model's guess; the diagonal is correct, everything else is a mix-up. In the video:
> • 11 of 30 badgers were called hedgehogs (small, low and grey at night);
> • read along a row for recall: only 60% of badgers were found;
> • read down a column for precision: of everything called a hedgehog, only 45% really were.
>
> And the trap: 90% of the photos are empty. A model that always says "empty" is 90% accurate and never finds a single animal. Its matrix gives it away at once: one full column, zero recall for every animal.
>
> When one class dominates, look at the matrix, not just the accuracy, and show each row as percentages so rare classes are easy to read.
>
> The photos are simulated for teaching; every number is computed and cross-checked against scikit-learn.
>
> #MachineLearning #DataScience #ModelEvaluation #ConfusionMatrix #Apprenticeships
