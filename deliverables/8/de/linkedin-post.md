Von einer Geraden zu einer Wahrscheinlichkeit.

Ein Ja-Nein-Ergebnis, zum Beispiel ob ein Torschuss reingeht, mit einer Geraden vorherzusagen, klappt nicht: Aus großer Entfernung sagt sie eine Chance unter null vorher.

Die logistische Regression behält die Gerade im Inneren (eine gewichtete Summe der Merkmale) und schickt sie durch eine S-förmige Kurve, die Sigmoidfunktion. So wird jede Vorhersage eine Wahrscheinlichkeit zwischen 0 und 1. Trainiert wird sie durch Minimieren des Log Loss, der selbstsichere falsche Antworten am härtesten bestraft.

In der Stichprobe von 100 Schüssen im Video multipliziert jeder zusätzliche Meter die Odds für ein Tor mit 0,83, und bei einem Schwellenwert von 50 % gelten Schüsse aus weniger als 11,2 Metern als Tore. Dieselbe Idee steckt hinter Expected Goals (xG) im Fußball und hinter dem Kredit-Scoring der Banken.

Die Schüsse sind für den Unterricht simuliert; jede Zahl ist berechnet und mit scikit-learn gegengeprüft.

#MachineLearning #DataScience #LogistischeRegression #Klassifikation #KünstlicheIntelligenz
