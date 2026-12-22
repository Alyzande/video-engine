Sag mir, wer deine Nachbarn sind, und ich sage dir, in welche Playlist du gehörst.

k-nächste Nachbarn ist der einfachste Klassifikator überhaupt. Um einen neuen Song in eine „Workout“- oder „Chill“-Playlist einzuordnen, finde die 5 Songs, die ihm nach Tempo und Energie am ähnlichsten sind, und lass sie abstimmen. Im Video sind 4 der 5 Workout-Songs. Es gibt keinen Trainingsschritt: Das Modell merkt sich einfach jedes Beispiel.

Drei Dinge, auf die es ankommt:
• Merkmale skalieren. In rohen Einheiten übertönt das Tempo (60 bis 180 BPM) die Energie (0 bis 1), die Nachbarn sind die falschen Songs, und die Abstimmung kippt zu „Chill“.
• k wählen. Mit k = 1 ist die Grenze zackig und umschließt einzelne Ausreißer (Overfitting); mit einem sehr großen k ist sie zu glatt (Underfitting). Wähle k per Kreuzvalidierung.
• Die Kosten im Blick behalten. Jede Vorhersage misst den Abstand zu jedem gespeicherten Beispiel.

Es sagt auch Zahlen vorher: Mittle die Sterne-Bewertungen der Nachbarn.

Die Songs sind für den Unterricht simuliert; jede Zahl ist berechnet und mit scikit-learn gegengeprüft.

#MachineLearning #DataScience #KNN #ÜberwachtesLernen #KünstlicheIntelligenz
