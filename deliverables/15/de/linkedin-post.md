Jeder Baum korrigiert die Fehler des letzten.

Das ist Gradient Boosting in einem Satz. Hier sagt es den täglichen Stromverbrauch eines Haushalts aus der Außentemperatur vorher:

→ Mit dem Mittelwert anfangen, 11,0 kWh, jeden Tag
→ Einen kleinen Entscheidungsbaum an die Fehler anpassen, nicht an den Verbrauch
→ Einen kleinen Teil der Antwort dieses Baums addieren (die Lernrate, hier 0,1)
→ Wiederholen: Jeder neue Baum lernt die verbleibenden Fehler
→ Den Fehler auf Validierungsdaten beobachten und aufhören, wenn er sich nicht mehr verbessert (Early Stopping)

Nach 28 Bäumen sinkt der mittlere Trainingsfehler von 2,2 auf 0,7 kWh. Machst du bis 300 weiter, sinkt der Trainingsfehler weiter, aber der Fehler an neuen Tagen steigt wieder. Das ist Overfitting.

Ein Random Forest lässt seine Bäume nebeneinander wachsen und mittelt sie. Boosting lässt sie in einer Kette wachsen, und jeder korrigiert den letzten. Bibliotheken wie XGBoost, LightGBM und CatBoost machen es schnell, und bei Tabellendaten ist es oft das stärkste Modell.

Illustrative Daten. Gebaut mit dem GradientBoostingRegressor von scikit-learn.

#MachineLearning #DataScience #GradientBoosting #XGBoost #KünstlicheIntelligenz
