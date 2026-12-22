# Back-translation: k-nearest neighbours (11g, German)

Each line: the German text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "du". "Workout" and "Chill" stay as playlist names (usual in German streaming apps); "Overfitting" and "Underfitting" stay in English.

Pointers to other videos in the series are dropped in the translation (no references to other videos). s4.c7 drops "We covered this in feature scaling"; s5.c10 drops "coming up in this series".

- **lesson.title**: k-nächste Nachbarn  
  _EN:_ k-nearest neighbours
- **lesson.titleHighlight**: Nachbarn  
  _EN:_ nearest neighbours
- **category**: Überwachtes Lernen  
  _EN:_ Supervised learning
- **thumb.title**: Sag mir, wer deine Nachbarn sind  
  _EN:_ Tell me who your neighbours are
- **thumb.highlight**: Nachbarn  
  _EN:_ neighbours
- **thumb.tagline**: Machine Learning, visualisiert  
  _EN:_ Machine learning, visualised
- **obj.1**: Ein neues Beispiel per Abstimmung seiner k nächsten Beispiele klassifizieren.  
  _EN:_ Classify a new example by a vote of its k nearest examples.
- **obj.2**: Erklären, warum Merkmale skaliert werden müssen und wie k zwischen Overfitting und Underfitting abwägt.  
  _EN:_ Explain why features must be scaled, and how k trades overfitting against underfitting.
- **obj.3**: Die Kosten kennen: Jede Vorhersage vergleicht mit jedem gespeicherten Beispiel.  
  _EN:_ Know the costs: every prediction compares against every stored example.
- **stage.hook**: Die Frage  
  _EN:_ The question
- **stage.definition**: Die Abstimmung  
  _EN:_ The vote
- **stage.principle**: Kein Training  
  _EN:_ No training
- **stage.mechanism**: Skalierung  
  _EN:_ Scaling
- **stage.configuration**: k wählen  
  _EN:_ Choosing k
- **stage.limitations**: Der Haken  
  _EN:_ The catch
- **stage.application**: In der Praxis  
  _EN:_ In practice
- **stage.summary**: Zusammenfassung  
  _EN:_ Recap
- **view.x**: Tempo (BPM)  
  _EN:_ Tempo (bpm)
- **view.y**: Energie  
  _EN:_ Energy
- **view.workout**: WORKOUT  
  _EN:_ WORKOUT
- **view.chill**: CHILL  
  _EN:_ CHILL
- **view.newSong**: NEUER SONG  
  _EN:_ NEW SONG
- **view.memory**: SPEICHER: JEDER SONG  
  _EN:_ MEMORY: EVERY SONG
- **view.rawBand**: ROHE EINHEITEN  
  _EN:_ RAW UNITS
- **hud.workout**: WORKOUT-STIMMEN  
  _EN:_ WORKOUT VOTES
- **hud.chill**: CHILL-STIMMEN  
  _EN:_ CHILL VOTES
- **hud.k**: k  
  _EN:_ k
- **hud.rating**: PROGNOSE  
  _EN:_ PREDICTED RATING
- **hud.distances**: ABSTÄNDE  
  _EN:_ DISTANCES
- **eq.noFit**: Training = Daten speichern  
  _EN:_ Training = storing the data
- **eq.dist**: Tempo:   
  _EN:_ Tempo gap 5 bpm: 
- **eq.distE**: Energie:   
  _EN:_ Energy gap 0.4: 
- **eq.sq**: 5² = 25  
  _EN:_ 5² = 25
- **eq.sqE**: 0,4² = 0,16  
  _EN:_ 0.4² = 0.16
- **card.recs.title**: Mehr davon  
  _EN:_ More like this
- **card.recs.tag**: EMPFEHLUNGEN  
  _EN:_ RECOMMENDATIONS
- **card.recs.body**: Songs, Filme, Produkte, ähnlich wie die, die dir gefielen  
  _EN:_ Songs, films, products
close to ones you liked
- **card.fill.title**: Lücken füllen  
  _EN:_ Filling gaps
- **card.fill.tag**: FEHLENDE WERTE  
  _EN:_ MISSING VALUES
- **card.fill.body**: Einen fehlenden Wert von den ähnlichsten Zeilen leihen  
  _EN:_ Borrow a missing value
from the most similar rows
- **s2.label**: Die Abstimmung  
  _EN:_ The vote
- **s2.title**: Lass die Nachbarn abstimmen  
  _EN:_ Let the neighbours vote
- **s2.highlight**: abstimmen  
  _EN:_ vote
- **s3.label**: Kein Training  
  _EN:_ No training
- **s3.title**: Es merkt sich einfach alles  
  _EN:_ It just remembers
- **s3.highlight**: merkt sich  
  _EN:_ remembers
- **s4.label**: Skalierung  
  _EN:_ Scaling
- **s4.title**: Tempo übertönt Energie  
  _EN:_ Tempo drowns out energy
- **s4.highlight**: übertönt  
  _EN:_ drowns out
- **s5.label**: k wählen  
  _EN:_ Choosing k
- **s5.title**: Zackig oder glatt?  
  _EN:_ Jagged or smooth?
- **s5.highlight**: Zackig  
  _EN:_ Jagged
- **s6.label**: Auch Zahlen  
  _EN:_ Numbers too
- **s6.title**: Mittle die Nachbarn  
  _EN:_ Average the neighbours
- **s6.highlight**: Mittle  
  _EN:_ Average
- **s7.label**: Der Haken  
  _EN:_ The catch
- **s7.title**: Jede Vorhersage prüft alles  
  _EN:_ Every prediction checks everything
- **s7.highlight**: alles  
  _EN:_ everything
- **s8.label**: In der Praxis  
  _EN:_ In practice
- **s8.title**: Wo du es triffst  
  _EN:_ Where you'll meet it
- **s8.highlight**: triffst  
  _EN:_ meet it
- **s9.label**: Zusammenfassung  
  _EN:_ Recap
- **s9.title**: k-nächste Nachbarn kurz gefasst  
  _EN:_ k-nearest neighbours in short
- **s9.highlight**: kurz gefasst  
  _EN:_ in short
- **s9.i1**: Jedes Beispiel merken; kein Trainingsschritt  
  _EN:_ Remember every example; no training step
- **s9.i2**: Merkmale skalieren, bevor du Abstände misst  
  _EN:_ Scale the features before measuring distance
- **s9.i3**: Die k nächsten finden und abstimmen lassen (oder mitteln)  
  _EN:_ Find the k nearest and let them vote (or average)
- **s9.i4**: Kleines k overfittet, großes k underfittet  
  _EN:_ Small k overfits, large k underfits
- **s1.c1**: Hier sind {n} Songs aus einer Streaming-App, nach Tempo und Energie, jeder in einer Workout- oder einer Chill-Playlist.  
  _EN:_ Here are {n} songs from a streaming app, by tempo and energy, each in a workout or a chill playlist.
- **s1.c2**: Ein neuer Song kommt dazu. In welche Playlist gehört er?  
  _EN:_ A new song arrives. Which playlist should it go in?
- **s2.c3**: k-nächste Nachbarn hat eine einfache Antwort: Finde die {k} Songs, die ihm am nächsten sind, und lass sie abstimmen.  
  _EN:_ k-nearest neighbours has a simple answer: find the {k} songs closest to it, and let them vote.
- **s2.c4**: {votes} der {k} sind Workout-Songs. Also kommt der neue Song in die Workout-Playlist.  
  _EN:_ {votes} of the {k} are workout songs. So the new song joins the workout playlist.
- **s3.c5**: Es gibt keinen Trainingsschritt. Das Modell merkt sich einfach jedes Beispiel und erledigt die ganze Arbeit erst, wenn eine Frage kommt.  
  _EN:_ There's no training step. The model just remembers every example, and does all its work when a question arrives.
- **s4.c6**: Nähe wird als Abstand gemessen, also skaliere zuerst deine Merkmale.  
  _EN:_ Closeness is measured by distance, so scale your features first.
- **s4.c7**: In rohen Einheiten übertönt das Tempo die Energie, und die Nachbarn sind die falschen Songs.  
  _EN:_ In raw units, tempo swamps energy, and the neighbours are the wrong songs. We covered this in feature scaling.
  
  **Note:** "In raw units, tempo drowns out energy, and the neighbours are the wrong songs."
- **s5.c8**: Die Wahl von k ist wichtig. Mit k gleich eins zählt jeder Song, auch Ausreißer, und die Grenze ist zackig. Das ist Overfitting.  
  _EN:_ The choice of k matters. With k equals one, every song counts, even odd ones, and the border is jagged. That's overfitting.
- **s5.c9**: Mit einem sehr großen k ist die Grenze zu glatt und übersieht echte Details. Das ist Underfitting.  
  _EN:_ With a very large k, the border is too smooth and misses real detail. That's underfitting.
- **s5.c10**: Nimm bei zwei Klassen ein ungerades k, um Gleichstände zu vermeiden, und wähle seinen Wert per Kreuzvalidierung.  
  _EN:_ Pick an odd k for two classes to avoid ties, and choose its value with cross-validation, coming up in this series.
- **s6.c11**: Es kann auch Zahlen vorhersagen. Mittle die Bewertungen der Nachbarn, und der neue Song bekommt vorhergesagt {ratingPred} Sterne.  
  _EN:_ It can predict numbers too. Average the neighbours' ratings, and the new song is predicted {ratingPred} stars.
- **s7.c12**: Der Haken: Jede Vorhersage misst den Abstand zu jedem gespeicherten Beispiel. Bei Millionen Songs ist das ohne clevere Indizierung langsam.  
  _EN:_ The catch: each prediction measures the distance to every stored example. With millions of songs, that's slow without clever indexing.
- **s8.c13**: Die Idee steckt hinter „Mehr davon“-Empfehlungen, und hinter dem Auffüllen fehlender Werte aus ähnlichen Zeilen.  
  _EN:_ You'll find the idea behind "more like this" recommendations, and in filling in missing values from similar rows.
- **s9.c14**: Kurz gesagt: Merk dir die Beispiele, skaliere die Merkmale, finde die k nächsten und lass sie abstimmen.  
  _EN:_ Recap: remember the examples, scale the features, find the k nearest, and let them vote.
- **s9.c15**: Folge mir für mehr Machine Learning, visualisiert.  
  _EN:_ Follow for more machine learning, visualised.
- **view.average**: SCHNITT  
  _EN:_ AVERAGE

**linkedin.post**

German:

> Sag mir, wer deine Nachbarn sind, und ich sage dir, in welche Playlist du gehörst.
>
> k-nächste Nachbarn ist der einfachste Klassifikator überhaupt. Um einen neuen Song in eine „Workout“- oder „Chill“-Playlist einzuordnen, finde die 5 Songs, die ihm nach Tempo und Energie am ähnlichsten sind, und lass sie abstimmen. Im Video sind 4 der 5 Workout-Songs. Es gibt keinen Trainingsschritt: Das Modell merkt sich einfach jedes Beispiel.
>
> Drei Dinge, auf die es ankommt:
> • Merkmale skalieren. In rohen Einheiten übertönt das Tempo (60 bis 180 BPM) die Energie (0 bis 1), die Nachbarn sind die falschen Songs, und die Abstimmung kippt zu „Chill“.
> • k wählen. Mit k = 1 ist die Grenze zackig und umschließt einzelne Ausreißer (Overfitting); mit einem sehr großen k ist sie zu glatt (Underfitting). Wähle k per Kreuzvalidierung.
> • Die Kosten im Blick behalten. Jede Vorhersage misst den Abstand zu jedem gespeicherten Beispiel.
>
> Es sagt auch Zahlen vorher: Mittle die Sterne-Bewertungen der Nachbarn.
>
> Die Songs sind für den Unterricht simuliert; jede Zahl ist berechnet und mit scikit-learn gegengeprüft.
>
> #MachineLearning #DataScience #KNN #ÜberwachtesLernen #KünstlicheIntelligenz

English:

> Tell me who your neighbours are, and I'll tell you which playlist you belong in.
>
> k-nearest neighbours is the simplest classifier there is. To place a new song in a "workout" or "chill" playlist, find the 5 songs most like it, by tempo and energy, and let them vote. In the video, 4 of the 5 are workout songs. There's no training step: the model just remembers every example.
>
> Three things to get right:
> • Scale the features. In raw units, tempo (60 to 180 bpm) swamps energy (0 to 1), the neighbours become the wrong songs, and the vote flips to chill.
> • Choose k. With k = 1 the border is jagged and wraps around single odd songs (overfitting); with a very large k it's too smooth (underfitting). Choose it with cross-validation.
> • Mind the cost. Every prediction measures the distance to every stored example.
>
> It predicts numbers too: average the neighbours' star ratings.
>
> The songs are simulated for teaching; every number is computed and cross-checked against scikit-learn.
>
> #MachineLearning #DataScience #KNN #SupervisedLearning #Apprenticeships
