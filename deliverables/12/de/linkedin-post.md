Warum viele Bäume einen schlagen.

Ein einzelner Entscheidungsbaum ist fragil: Zieh dieselben Flüge leicht neu, und du bekommst womöglich einen völlig anderen Baum. Im Video ergeben drei Bootstrap-Stichproben derselben 300 Flüge drei Bäume, die jeweils eine andere erste Frage stellen (Wind, Uhrzeit, Betrieb am Flughafen). Das ist hohe Varianz.

Ein Random Forest macht aus dieser Schwäche eine Stärke:
• jeder Baum wächst auf einer Bootstrap-Stichprobe der Zeilen (gezogen mit Zurücklegen, also bleibt etwa ein Drittel außen vor);
• bei jedem Split darf ein Baum nur ein paar zufällige Merkmale probieren;
• jeder Baum stimmt ab, und die Mehrheit gewinnt (bei Zahlen werden die Antworten der Bäume gemittelt).

Bei 3.000 neuen Flügen liegt ein voll ausgewachsener Baum zu 76 % richtig, ein Forest aus 100 Bäumen zu 82 %. Mehr Bäume führen nicht zu Overfitting: Die Genauigkeit pendelt sich ein. Und die Zeilen, die ein Baum nie gesehen hat, liefern eine kostenlose Prüfung, den Out-of-Bag-Score: hier 80 %.

Der Preis: kein einzelner lesbarer Baum mehr, und langsamere Vorhersagen.

Die Flüge sind für den Unterricht simuliert; jede Zahl ist mit scikit-learn berechnet.

#MachineLearning #DataScience #RandomForest #ÜberwachtesLernen #KünstlicheIntelligenz
