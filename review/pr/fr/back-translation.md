# Back-translation: Precision and Recall (4f, French)

Each line: the French text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "vous". Accuracy is "exactitude", precision "précision", recall "rappel"; the grid uses the French abbreviations VP, FP, FN, VN.

- **lesson.title**: Précision et rappel  
  _EN:_ Precision and Recall
- **lesson.titleHighlight**: rappel  
  _EN:_ Recall
- **category**: Évaluation des modèles  
  _EN:_ Model evaluation
- **thumb.title**: Pourquoi 99 % d'exactitude peut ne servir à rien  
  _EN:_ Why 99% accuracy can be useless
- **thumb.highlight**: 99 % d'exactitude  
  _EN:_ 99% accuracy
- **thumb.tagline**: Machine learning, visualisé  
  _EN:_ Machine learning, visualised
- **obj.1**: Expliquer pourquoi l'exactitude trompe quand une classe est rare.  
  _EN:_ Explain why accuracy misleads when one class is rare.
- **obj.2**: Calculer la précision et le rappel à partir d'une matrice de confusion.  
  _EN:_ Compute precision and recall from a confusion matrix.
- **obj.3**: Choisir un seuil selon le coût des faux positifs et des faux négatifs ; résumer avec le F1.  
  _EN:_ Choose a cut-off from the costs of false positives and false negatives; summarise with F1.
- **stage.hook**: La question  
  _EN:_ The question
- **stage.definition**: L'idée  
  _EN:_ The idea
- **stage.principle**: Les métriques  
  _EN:_ The metrics
- **stage.mechanism**: Le seuil  
  _EN:_ The cut-off
- **stage.configuration**: Compromis  
  _EN:_ Trade-off
- **stage.application**: En pratique  
  _EN:_ In practice
- **stage.limitations**: Limites  
  _EN:_ Limitations
- **stage.summary**: Récapitulatif  
  _EN:_ Recap
- **hud.never**: EXACTITUDE  
  _EN:_ ACCURACY
- **hud.precision**: PRÉCISION  
  _EN:_ PRECISION
- **hud.recall**: RAPPEL  
  _EN:_ RECALL
- **hud.precisionWord**: Précision  
  _EN:_ Precision
- **hud.recallWord**: Rappel  
  _EN:_ Recall
- **grid.tp**: VP  
  _EN:_ TP
- **grid.fp**: FP  
  _EN:_ FP
- **grid.fn**: FN  
  _EN:_ FN
- **grid.tn**: VN  
  _EN:_ TN
- **grid.fraud**: FRAUDE  
  _EN:_ FRAUD
- **grid.good**: LÉGITIME  
  _EN:_ GOOD
- **grid.flagged**: SIGNALÉ  
  _EN:_ FLAGGED
- **grid.notFlagged**: NON SIGNALÉ  
  _EN:_ NOT FLAGGED
- **eq.precision**: précision  
  _EN:_ precision
- **eq.recall**: rappel  
  _EN:_ recall
- **curve.good**: Paiements légitimes  
  _EN:_ Good payments
- **curve.fraud**: Fraude  
  _EN:_ Fraud
- **curve.cutoff**: SEUIL  
  _EN:_ CUT-OFF
- **axis.score**: Score de risque  
  _EN:_ Risk score
- **axis.recall**: Rappel  
  _EN:_ Recall
- **axis.precision**: Précision  
  _EN:_ Precision
- **card.spam.title**: Filtre anti-spam  
  _EN:_ Spam filter
- **card.spam.tag**: PRÉCISION  
  _EN:_ PRECISION
- **card.spam.body**: Une fausse alerte jette un vrai e-mail.  
  _EN:_ A false alarm bins a real email.
- **card.screen.title**: Dépistage du diabète  
  _EN:_ Diabetes screening
- **card.screen.tag**: RAPPEL  
  _EN:_ RECALL
- **card.screen.body**: Une fausse alerte, c'est un second test. Un cas manqué n'est pas soigné.  
  _EN:_ A false alarm means a second test. A missed case goes untreated.
- **s2.label**: Quatre issues  
  _EN:_ Four outcomes
- **s2.title**: Classez les prédictions en quatre  
  _EN:_ Split the predictions four ways
- **s2.highlight**: en quatre  
  _EN:_ four ways
- **s3.label**: Précision  
  _EN:_ Precision
- **s3.title**: Parmi les signalés, combien ?  
  _EN:_ Of those flagged, how many?
- **s3.highlight**: signalés  
  _EN:_ flagged
- **s4.label**: Rappel  
  _EN:_ Recall
- **s4.title**: Quelle part de la fraude ?  
  _EN:_ Of all fraud, how much caught?
- **s4.highlight**: fraude  
  _EN:_ caught
- **s5.label**: Le seuil  
  _EN:_ The cut-off
- **s5.title**: Choisissez le seuil  
  _EN:_ Choose the cut-off
- **s5.highlight**: seuil  
  _EN:_ cut-off
- **s6.label**: Compromis  
  _EN:_ Trade-off
- **s6.title**: Impossible de maximiser les deux  
  _EN:_ You can't max out both
- **s6.highlight**: les deux  
  _EN:_ both
- **s7.label**: En pratique  
  _EN:_ In practice
- **s7.title**: Quelle erreur coûte le plus ?  
  _EN:_ Which mistake costs more?
- **s7.highlight**: coûte le plus  
  _EN:_ costs more
- **s8.label**: Un seul nombre  
  _EN:_ One number
- **s8.title**: Le score F1  
  _EN:_ The F1 score
- **s8.highlight**: F1  
  _EN:_ F1
- **s9.label**: Récapitulatif  
  _EN:_ Recap
- **s9.title**: Précision et rappel en bref  
  _EN:_ Precision and recall in short
- **s9.highlight**: en bref  
  _EN:_ in short
- **s9.i1**: L'exactitude trompe quand une classe est rare  
  _EN:_ Accuracy misleads when one class is rare
- **s9.i2**: Précision : parmi les signalés, combien à raison  
  _EN:_ Precision: of those flagged, how many were right
- **s9.i3**: Rappel : parmi tous les positifs, combien détectés  
  _EN:_ Recall: of all positives, how many were caught
- **s9.i4**: Réglez le seuil selon le coût de chaque erreur  
  _EN:_ Set the cut-off by the cost of each mistake
- **s1.c1**: Imaginez {n} paiements par carte, dont {fraud} frauduleux.  
  _EN:_ Imagine {n} card payments, and {fraud} of them are fraud.
- **s1.c2**: Un modèle qui dit « jamais de fraude » est exact à {baseline}, et totalement inutile.  
  _EN:_ A model that says "never fraud" is {baseline} accurate, and completely useless.
- **s2.c3**: Classez donc les prédictions en quatre cas.  
  _EN:_ So split the predictions four ways.
- **s2.c4**: Fraude détectée : vrais positifs. Paiements légitimes signalés : faux positifs.  
  _EN:_ Fraud caught: true positives. Good payments flagged: false positives.
- **s2.c5**: Fraude manquée : faux négatifs. Et paiements légitimes laissés tranquilles : vrais négatifs.  
  _EN:_ Fraud missed: false negatives. And good payments left alone: true negatives.
- **s3.c6**: La précision demande : parmi les paiements signalés, combien étaient vraiment frauduleux ?  
  _EN:_ Precision asks: of the payments we flagged, how many really were fraud?
- **s3.c7**: Ici, {tp} sur {flagged} : {precision}.  
  _EN:_ Here, {tp} of {flagged}: {precision}.
- **s4.c8**: Le rappel demande : de toute la fraude, quelle part a-t-on détectée ?  
  _EN:_ Recall asks: of all the fraud, how much did we catch?
- **s4.c9**: Ici, {tp} sur {positives} : {recall}.  
  _EN:_ Here, {tp} of {positives}: {recall}.
- **s5.c10**: Le modèle donne à chaque paiement un score de risque, et nous choisissons le seuil.  
  _EN:_ The model gives each payment a risk score, and we choose the cut-off.
- **s5.c11**: Baissez-le, et on détecte plus de fraude, mais on signale plus de bons clients.  
  _EN:_ Lower it, and we catch more fraud, but flag more good customers.
- **s5.c12**: Montez-le, et on signale moins de bons clients, mais on manque plus de fraude.  
  _EN:_ Raise it, and we flag fewer good customers, but miss more fraud.
- **s6.c13**: En général, impossible de maximiser les deux. Cette courbe montre le compromis.  
  _EN:_ You can't usually max out both. This curve shows the trade-off.
- **s7.c14**: Un filtre anti-spam a besoin d'une haute précision, pour ne pas jeter de vrais e-mails.  
  _EN:_ A spam filter needs high precision, so real emails aren't binned.
- **s7.c15**: Le dépistage d'une maladie courante, comme le diabète, exige un rappel élevé : une fausse alerte, c'est un second test, mais un cas manqué n'est pas soigné.  
  _EN:_ Screening for a common condition, like diabetes, needs high recall: a false alarm means a second test, but a missed case goes untreated.
- **s8.c16**: Pour résumer les deux en un seul nombre, utilisez le score F1, un équilibre entre les deux.  
  _EN:_ To sum up both in one number, use the F1 score, a balance of the two.
- **s8.c17**: Ici, le F1 vaut {f1}.  
  _EN:_ Here, F1 is {f1}.
- **s9.c18**: En résumé : l'exactitude peut tromper quand une classe est rare.  
  _EN:_ Recap: accuracy can mislead when one class is rare.
- **s9.c19**: Vérifiez la précision et le rappel, et choisissez le seuil selon le coût de chaque erreur.  
  _EN:_ Check precision and recall, and choose the cut-off for the cost of each mistake.
- **s9.c20**: Abonnez-vous pour plus de machine learning, visualisé.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

French:

> Pourquoi 99 % d'exactitude peut ne servir à rien.
>
> Sur 1 000 paiements par carte dont 10 frauduleux, un modèle qui ne signale jamais rien est exact à 99 %, et ne détecte rien.
>
> La précision demande : parmi les paiements signalés, combien étaient vraiment frauduleux ? Le rappel demande : de toute la fraude, quelle part a-t-on détectée ? Déplacer le seuil échange l'une contre l'autre : choisissez-le selon le coût de chaque erreur. Un filtre anti-spam a besoin de précision, le dépistage d'une maladie comme le diabète a besoin de rappel.
>
> Chaque chiffre de la vidéo vient d'une vraie exécution, vérifiée avec scikit-learn.
>
> #MachineLearning #DataScience #EvaluationDesModeles #Classification #Formation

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
