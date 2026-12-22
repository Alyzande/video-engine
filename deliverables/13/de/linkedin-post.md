Trau keinem glücklichen Split.

Ein Fitnessstudio will vorhersagen, welche Mitglieder verlängern. Halte ein zufälliges Fünftel zum Testen zurück, und du bekommst einen Wert, aber welches Fünftel du zurückhältst, zählt mehr, als man denkt. Im Video ergeben fünf zufällige Splits derselben 200 Mitglieder Werte zwischen 73 % und 93 %.

k-fache Kreuzvalidierung löst das:
• teile die Daten in 5 Folds;
• trainiere auf vier, teste auf dem fünften, und rotiere, bis jeder Fold einmal das Testset war;
• berichte den Mittelwert (hier 85 %) und die Streuung (± 3 %).

So wählst du auch Einstellungen: Validiere jedes k für k-nächste Nachbarn kreuzweise und behalte das beste (hier k = 25).

Drei Faustregeln:
• schließ vor all dem ein finales Testset weg und nutze es nur einmal, ganz am Ende;
• ist eine Klasse selten, nutze stratifizierte Folds, damit jeder Fold dieselbe Mischung behält;
• bei Daten über die Zeit niemals mischen: auf der Vergangenheit trainieren, auf der Zukunft testen.

Der Preis: 5 Folds heißt 5 Modelle trainieren.

Die Mitglieder sind für den Unterricht simuliert; jede Zahl ist berechnet und mit scikit-learn gegengeprüft.

#MachineLearning #DataScience #Modellbewertung #Kreuzvalidierung #KünstlicheIntelligenz
