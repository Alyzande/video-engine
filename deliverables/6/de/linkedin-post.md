Warum dein Modell 99 % hatte und trotzdem scheiterte.

Ein Testergebnis sagt nur etwas, wenn das Modell die Testdaten nie gesehen hat. Data Leakage heißt: Informationen aus dem Testset, oder aus der Zukunft, schleichen sich ins Training, und das Ergebnis sieht viel besser aus als die Realität.

Drei Lecks, auf die du achten solltest:
• Vorverarbeitung: Skalieren oder Lücken füllen mit Statistiken aus allen Daten. Pass diese Schritte nur auf den Trainingsdaten an.
• Zeit: Ein zufälliger Split lässt das Modell aus der Zukunft lernen. Teil nach Datum.
• Undichte Merkmale: eine Spalte, die es nur wegen des Ergebnisses gibt, etwa das Kündigungsdatum, wenn du vorhersagst, wer kündigt.

Tune auf einem Validierungsset, und fass das Testset nur einmal an, ganz am Ende.

#MachineLearning #DataScience #DataLeakage #MLOps #Weiterbildung
