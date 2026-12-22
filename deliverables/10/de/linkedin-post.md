Zu einfach, zu schlau, genau richtig.

Der Eisverkauf eines Cafés steigt mit der Temperatur, an heißen Tagen schneller. Pass eine Gerade an, und sie verfehlt die Krümmung: Der Fehler bleibt hoch, an den Trainingstagen und an neuen Tagen (Underfitting, hoher Bias). Pass eine sehr flexible Kurve an, und sie schmiegt sich an alle 15 Trainingstage an, schneidet an neuen Tagen aber schlechter ab (Overfitting, hohe Varianz).

Trag den Fehler über der Modellkomplexität ab: Der Trainingsfehler sinkt immer weiter, der Fehler an neuen Tagen sinkt erst und steigt dann wieder. Das beste Modell liegt am Boden dieses U. Hier gewinnt eine sanfte Kurve (Grad 2).

Gegenmittel: bei Overfitting mehr Daten, ein einfacheres Modell oder Regularisierung; bei Underfitting ein flexibleres Modell oder bessere Merkmale. Mit 150 Tagen statt 15 beruhigt sich sogar die flexible Kurve.

Die Café-Daten sind für den Unterricht simuliert; jeder Fehler ist berechnet und mit scikit-learn gegengeprüft.

#MachineLearning #DataScience #Overfitting #BiasVarianz #KünstlicheIntelligenz
