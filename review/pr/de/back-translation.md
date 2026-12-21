# Back-translation: Precision and Recall (4g, German)

Each line: the German text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "du". Accuracy is "Genauigkeit"; "Precision" and "Recall" stay in English, as is usual in German ML (they are easily confused in translation).

- **lesson.title**: Precision und Recall  
  _EN:_ Precision and Recall
- **lesson.titleHighlight**: Recall  
  _EN:_ Recall
- **category**: Modellbewertung  
  _EN:_ Model evaluation
- **thumb.title**: Warum 99 % Genauigkeit nutzlos sein kann  
  _EN:_ Why 99% accuracy can be useless
- **thumb.highlight**: 99 % Genauigkeit  
  _EN:_ 99% accuracy
- **thumb.tagline**: Machine Learning, visualisiert  
  _EN:_ Machine learning, visualised
- **obj.1**: Erklären, warum die Genauigkeit täuscht, wenn eine Klasse selten ist.  
  _EN:_ Explain why accuracy misleads when one class is rare.
- **obj.2**: Precision und Recall aus einer Konfusionsmatrix berechnen.  
  _EN:_ Compute precision and recall from a confusion matrix.
- **obj.3**: Einen Schwellenwert nach den Kosten von Fehlalarmen und übersehenen Fällen wählen; mit dem F1-Score zusammenfassen.  
  _EN:_ Choose a cut-off from the costs of false positives and false negatives; summarise with F1.
- **stage.hook**: Die Frage  
  _EN:_ The question
- **stage.definition**: Die Idee  
  _EN:_ The idea
- **stage.principle**: Die Kennzahlen  
  _EN:_ The metrics
- **stage.mechanism**: Der Schwellenwert  
  _EN:_ The cut-off
- **stage.configuration**: Zielkonflikt  
  _EN:_ Trade-off
- **stage.application**: In der Praxis  
  _EN:_ In practice
- **stage.limitations**: Grenzen  
  _EN:_ Limitations
- **stage.summary**: Zusammenfassung  
  _EN:_ Recap
- **hud.never**: GENAUIGKEIT  
  _EN:_ ACCURACY
- **hud.precision**: PRECISION  
  _EN:_ PRECISION
- **hud.recall**: RECALL  
  _EN:_ RECALL
- **hud.precisionWord**: Precision  
  _EN:_ Precision
- **hud.recallWord**: Recall  
  _EN:_ Recall
- **grid.tp**: TP  
  _EN:_ TP
- **grid.fp**: FP  
  _EN:_ FP
- **grid.fn**: FN  
  _EN:_ FN
- **grid.tn**: TN  
  _EN:_ TN
- **grid.fraud**: BETRUG  
  _EN:_ FRAUD
- **grid.good**: ECHT  
  _EN:_ GOOD
- **grid.flagged**: MARKIERT  
  _EN:_ FLAGGED
- **grid.notFlagged**: NICHT MARKIERT  
  _EN:_ NOT FLAGGED
- **eq.precision**: Precision  
  _EN:_ precision
- **eq.recall**: Recall  
  _EN:_ recall
- **curve.good**: Echte Zahlungen  
  _EN:_ Good payments
- **curve.fraud**: Betrug  
  _EN:_ Fraud
- **curve.cutoff**: SCHWELLE  
  _EN:_ CUT-OFF
- **axis.score**: Risikoscore  
  _EN:_ Risk score
- **axis.recall**: Recall  
  _EN:_ Recall
- **axis.precision**: Precision  
  _EN:_ Precision
- **card.spam.title**: Spamfilter  
  _EN:_ Spam filter
- **card.spam.tag**: PRECISION  
  _EN:_ PRECISION
- **card.spam.body**: Ein Fehlalarm löscht eine echte E-Mail.  
  _EN:_ A false alarm bins a real email.
- **card.screen.title**: Diabetes-Screening  
  _EN:_ Diabetes screening
- **card.screen.tag**: RECALL  
  _EN:_ RECALL
- **card.screen.body**: Ein Fehlalarm bedeutet einen zweiten Test. Ein übersehener Fall bleibt unbehandelt.  
  _EN:_ A false alarm means a second test. A missed case goes untreated.
- **s2.label**: Vier Ergebnisse  
  _EN:_ Four outcomes
- **s2.title**: Teile die Vorhersagen in vier  
  _EN:_ Split the predictions four ways
- **s2.highlight**: in vier  
  _EN:_ four ways
- **s3.label**: Precision  
  _EN:_ Precision
- **s3.title**: Von den Markierten: wie viele?  
  _EN:_ Of those flagged, how many?
- **s3.highlight**: Markierten  
  _EN:_ flagged
- **s4.label**: Recall  
  _EN:_ Recall
- **s4.title**: Wie viel Betrug erwischt?  
  _EN:_ Of all fraud, how much caught?
- **s4.highlight**: erwischt  
  _EN:_ caught
- **s5.label**: Der Schwellenwert  
  _EN:_ The cut-off
- **s5.title**: Wähle die Schwelle  
  _EN:_ Choose the cut-off
- **s5.highlight**: Schwelle  
  _EN:_ cut-off
- **s6.label**: Zielkonflikt  
  _EN:_ Trade-off
- **s6.title**: Beides maximal geht nicht  
  _EN:_ You can't max out both
- **s6.highlight**: Beides  
  _EN:_ both
- **s7.label**: In der Praxis  
  _EN:_ In practice
- **s7.title**: Welcher Fehler kostet mehr?  
  _EN:_ Which mistake costs more?
- **s7.highlight**: kostet mehr  
  _EN:_ costs more
- **s8.label**: Eine Zahl  
  _EN:_ One number
- **s8.title**: Der F1-Score  
  _EN:_ The F1 score
- **s8.highlight**: F1  
  _EN:_ F1
- **s9.label**: Zusammenfassung  
  _EN:_ Recap
- **s9.title**: Precision und Recall kurz gefasst  
  _EN:_ Precision and recall in short
- **s9.highlight**: kurz gefasst  
  _EN:_ in short
- **s9.i1**: Genauigkeit täuscht, wenn eine Klasse selten ist  
  _EN:_ Accuracy misleads when one class is rare
- **s9.i2**: Precision: Wie viele Markierte waren richtig?  
  _EN:_ Precision: of those flagged, how many were right
- **s9.i3**: Recall: Wie viele Positive wurden erkannt?  
  _EN:_ Recall: of all positives, how many were caught
- **s9.i4**: Setze die Schwelle nach den Kosten jedes Fehlers  
  _EN:_ Set the cut-off by the cost of each mistake
- **s1.c1**: Stell dir {n} Kartenzahlungen vor, und {fraud} davon sind Betrug.  
  _EN:_ Imagine {n} card payments, and {fraud} of them are fraud.
- **s1.c2**: Ein Modell, das „nie Betrug“ sagt, ist zu {baseline} genau, und völlig nutzlos.  
  _EN:_ A model that says "never fraud" is {baseline} accurate, and completely useless.
- **s2.c3**: Teile die Vorhersagen also in vier Gruppen.  
  _EN:_ So split the predictions four ways.
- **s2.c4**: Erkannter Betrug: richtig positiv. Markierte echte Zahlungen: falsch positiv.  
  _EN:_ Fraud caught: true positives. Good payments flagged: false positives.
- **s2.c5**: Übersehener Betrug: falsch negativ. Und unbehelligte echte Zahlungen: richtig negativ.  
  _EN:_ Fraud missed: false negatives. And good payments left alone: true negatives.
- **s3.c6**: Die Precision fragt: Von den markierten Zahlungen, wie viele waren wirklich Betrug?  
  _EN:_ Precision asks: of the payments we flagged, how many really were fraud?
- **s3.c7**: Hier {tp} von {flagged}: {precision}.  
  _EN:_ Here, {tp} of {flagged}: {precision}.
- **s4.c8**: Der Recall fragt: Wie viel vom gesamten Betrug haben wir erwischt?  
  _EN:_ Recall asks: of all the fraud, how much did we catch?
- **s4.c9**: Hier {tp} von {positives}: {recall}.  
  _EN:_ Here, {tp} of {positives}: {recall}.
- **s5.c10**: Das Modell gibt jeder Zahlung einen Risikoscore, und wir wählen die Schwelle.  
  _EN:_ The model gives each payment a risk score, and we choose the cut-off.
- **s5.c11**: Senkst du sie, erwischst du mehr Betrug, markierst aber mehr gute Kunden.  
  _EN:_ Lower it, and we catch more fraud, but flag more good customers.
- **s5.c12**: Hebst du sie, markierst du weniger gute Kunden, übersiehst aber mehr Betrug.  
  _EN:_ Raise it, and we flag fewer good customers, but miss more fraud.
- **s6.c13**: Beides zu maximieren geht meist nicht. Diese Kurve zeigt den Zielkonflikt.  
  _EN:_ You can't usually max out both. This curve shows the trade-off.
- **s7.c14**: Ein Spamfilter braucht eine hohe Precision, damit keine echten E-Mails im Papierkorb landen.  
  _EN:_ A spam filter needs high precision, so real emails aren't binned.
- **s7.c15**: Ein Screening auf eine häufige Krankheit wie Diabetes braucht einen hohen Recall: Ein Fehlalarm bedeutet einen zweiten Test, ein übersehener Fall bleibt unbehandelt.  
  _EN:_ Screening for a common condition, like diabetes, needs high recall: a false alarm means a second test, but a missed case goes untreated.
- **s8.c16**: Um beides in einer Zahl zusammenzufassen, nimm den F1-Score, eine Balance aus beiden.  
  _EN:_ To sum up both in one number, use the F1 score, a balance of the two.
- **s8.c17**: Hier liegt der F1-Score bei {f1}.  
  _EN:_ Here, F1 is {f1}.
- **s9.c18**: Zusammengefasst: Die Genauigkeit kann täuschen, wenn eine Klasse selten ist.  
  _EN:_ Recap: accuracy can mislead when one class is rare.
- **s9.c19**: Prüfe Precision und Recall, und wähle die Schwelle nach den Kosten jedes Fehlers.  
  _EN:_ Check precision and recall, and choose the cut-off for the cost of each mistake.
- **s9.c20**: Folge mir für mehr Machine Learning, visualisiert.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

German:

> Warum 99 % Genauigkeit nutzlos sein kann.
>
> Bei 1.000 Kartenzahlungen mit 10 Betrugsfällen ist ein Modell, das nie etwas markiert, zu 99 % genau, und erkennt nichts.
>
> Die Precision fragt: Von den markierten Zahlungen, wie viele waren wirklich Betrug? Der Recall fragt: Wie viel vom gesamten Betrug haben wir erwischt? Wer die Schwelle verschiebt, tauscht das eine gegen das andere, also wähle sie nach den Kosten jedes Fehlers: Ein Spamfilter braucht Precision, ein Screening auf eine Krankheit wie Diabetes braucht Recall.
>
> Jede Zahl im Video stammt aus einem echten Durchlauf, gegengeprüft mit scikit-learn.
>
> #MachineLearning #DataScience #Modellbewertung #Klassifikation #Weiterbildung

English:

> Why 99% accuracy can be useless.
>
> In 1,000 card payments with 10 frauds, a model that never flags anything is 99% accurate, and catches nothing.
>
> Precision asks: of the payments we flagged, how many were really fraud? Recall asks: of all the fraud, how much did we catch? Moving the cut-off trades one for the other, so choose it by the cost of each mistake: a spam filter needs precision, screening for a condition like diabetes needs recall.
>
> Every count in the video comes from a real run, cross-checked against scikit-learn.
>
> #MachineLearning #DataScience #ModelEvaluation #Classification #Apprenticeships
