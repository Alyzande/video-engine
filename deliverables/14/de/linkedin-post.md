Welche Fehler macht dein Modell?

Ein Wildkamera-Modell beschriftet Nachtfotos als Fuchs, Dachs, Igel oder leer, und es ist zu 95 % genau. Klingt gut. Die Konfusionsmatrix erzählt die wahre Geschichte.

Zeilen sind das echte Tier, Spalten die Vorhersage des Modells; die Diagonale ist richtig, alles andere ist eine Verwechslung. Im Video:
• 11 von 30 Dachsen wurden für Igel gehalten (nachts klein, flach und grau);
• entlang einer Zeile steht der Recall: Nur 60 % der Dachse wurden gefunden;
• entlang einer Spalte die Precision: Von allem, was als Igel erkannt wurde, waren nur 45 % wirklich welche.

Und die Falle: 90 % der Fotos sind leer. Ein Modell, das immer „leer“ sagt, ist zu 90 % genau und findet nie ein einziges Tier. Seine Matrix verrät es sofort: eine volle Spalte, null Recall für jedes Tier.

Wenn eine Klasse dominiert, schau dir die Matrix an, nicht nur die Genauigkeit, und zeig jede Zeile in Prozent, damit seltene Klassen leicht zu lesen sind.

Die Fotos sind für den Unterricht simuliert; jede Zahl ist berechnet und mit scikit-learn gegengeprüft.

#MachineLearning #DataScience #Modellbewertung #Konfusionsmatrix #KünstlicheIntelligenz
