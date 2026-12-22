PCA: weniger Spalten, gleiche Geschichte.

Viele Spalten sagen fast dasselbe, zum Beispiel Körpergröße und Armspannweite. Die Hauptkomponentenanalyse (PCA) findet die Richtung, in der die Daten am stärksten streuen, und projiziert jeden Punkt darauf: eine Zahl statt zwei, die 96 % der Streuung behält.

Bei 1.797 handgeschriebenen Ziffern (8 × 8 Pixel, also 64 Spalten) behalten 10 Komponenten 74 % der Streuung, und schon 2 reichen, um die Ziffern Gruppen bilden zu sehen.

Zwei Warnungen: Standardisiere zuerst, sonst übernimmt die Spalte mit den größten Einheiten. Und jede Komponente ist eine Mischung der ursprünglichen Spalten, also schwerer zu erklären.

Die Ziffern sind der echte Datensatz aus scikit-learn; jede Zahl ist berechnet und mit scikit-learn gegengeprüft.

#MachineLearning #DataScience #PCA #Dimensionsreduktion #Weiterbildung
