# Back-translation: k-nearest neighbours (11f, French)

Each line: the French text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "vous". k-nearest neighbours is "k plus proches voisins"; the playlists are "sport" and "détente". No money or units to change (bpm).

Pointers to other videos in the series are dropped in the translation (no references to other videos). s4.c7 drops "We covered this in feature scaling"; s5.c10 drops "coming up in this series".

- **lesson.title**: k plus proches voisins  
  _EN:_ k-nearest neighbours
- **lesson.titleHighlight**: plus proches voisins  
  _EN:_ nearest neighbours
- **category**: Apprentissage supervisé  
  _EN:_ Supervised learning
- **thumb.title**: Dis-moi qui sont tes voisins  
  _EN:_ Tell me who your neighbours are
- **thumb.highlight**: tes voisins  
  _EN:_ neighbours
- **thumb.tagline**: Machine learning, visualisé  
  _EN:_ Machine learning, visualised
- **obj.1**: Classer un nouvel exemple par le vote de ses k plus proches exemples.  
  _EN:_ Classify a new example by a vote of its k nearest examples.
- **obj.2**: Expliquer pourquoi il faut mettre les variables à l'échelle, et comment k arbitre entre surapprentissage et sous-apprentissage.  
  _EN:_ Explain why features must be scaled, and how k trades overfitting against underfitting.
- **obj.3**: Connaître le coût : chaque prédiction se compare à chaque exemple stocké.  
  _EN:_ Know the costs: every prediction compares against every stored example.
- **stage.hook**: La question  
  _EN:_ The question
- **stage.definition**: Le vote  
  _EN:_ The vote
- **stage.principle**: Pas d'entraînement  
  _EN:_ No training
- **stage.mechanism**: Mise à l'échelle  
  _EN:_ Scaling
- **stage.configuration**: Choisir k  
  _EN:_ Choosing k
- **stage.limitations**: Le revers  
  _EN:_ The catch
- **stage.application**: En pratique  
  _EN:_ In practice
- **stage.summary**: Récapitulatif  
  _EN:_ Recap
- **view.x**: Tempo (bpm)  
  _EN:_ Tempo (bpm)
- **view.y**: Énergie  
  _EN:_ Energy
- **view.workout**: SPORT  
  _EN:_ WORKOUT
- **view.chill**: DÉTENTE  
  _EN:_ CHILL
- **view.newSong**: NOUVEAU TITRE  
  _EN:_ NEW SONG
- **view.memory**: MÉMOIRE : TOUS LES TITRES  
  _EN:_ MEMORY: EVERY SONG
- **view.rawBand**: UNITÉS BRUTES  
  _EN:_ RAW UNITS
- **hud.workout**: VOTES SPORT  
  _EN:_ WORKOUT VOTES
- **hud.chill**: VOTES DÉTENTE  
  _EN:_ CHILL VOTES
- **hud.k**: k  
  _EN:_ k
- **hud.rating**: NOTE PRÉDITE  
  _EN:_ PREDICTED RATING
- **hud.distances**: DISTANCES  
  _EN:_ DISTANCES
- **eq.noFit**: Entraînement = stocker les données  
  _EN:_ Training = storing the data
- **eq.dist**: Tempo :   
  _EN:_ Tempo gap 5 bpm: 
- **eq.distE**: Énergie :   
  _EN:_ Energy gap 0.4: 
- **eq.sq**: 5² = 25  
  _EN:_ 5² = 25
- **eq.sqE**: 0,4² = 0,16  
  _EN:_ 0.4² = 0.16
- **card.recs.title**: Dans le même style  
  _EN:_ More like this
- **card.recs.tag**: RECOMMANDATIONS  
  _EN:_ RECOMMENDATIONS
- **card.recs.body**: Titres, films et produits proches de ceux qui vous plaisent  
  _EN:_ Songs, films, products
close to ones you liked
- **card.fill.title**: Combler les trous  
  _EN:_ Filling gaps
- **card.fill.tag**: VALEURS MANQUANTES  
  _EN:_ MISSING VALUES
- **card.fill.body**: Emprunter une valeur manquante aux lignes les plus proches  
  _EN:_ Borrow a missing value
from the most similar rows
- **s2.label**: Le vote  
  _EN:_ The vote
- **s2.title**: Les voisins votent  
  _EN:_ Let the neighbours vote
- **s2.highlight**: votent  
  _EN:_ vote
- **s3.label**: Pas d'entraînement  
  _EN:_ No training
- **s3.title**: Il se contente de retenir  
  _EN:_ It just remembers
- **s3.highlight**: retenir  
  _EN:_ remembers
- **s4.label**: Mise à l'échelle  
  _EN:_ Scaling
- **s4.title**: Le tempo écrase l'énergie  
  _EN:_ Tempo drowns out energy
- **s4.highlight**: écrase  
  _EN:_ drowns out
- **s5.label**: Choisir k  
  _EN:_ Choosing k
- **s5.title**: Dentelée ou lisse ?  
  _EN:_ Jagged or smooth?
- **s5.highlight**: Dentelée  
  _EN:_ Jagged
- **s6.label**: Des nombres aussi  
  _EN:_ Numbers too
- **s6.title**: La moyenne des voisins  
  _EN:_ Average the neighbours
- **s6.highlight**: moyenne  
  _EN:_ Average
- **s7.label**: Le revers  
  _EN:_ The catch
- **s7.title**: Chaque prédiction vérifie tout  
  _EN:_ Every prediction checks everything
- **s7.highlight**: tout  
  _EN:_ everything
- **s8.label**: En pratique  
  _EN:_ In practice
- **s8.title**: Où le croiser  
  _EN:_ Where you'll meet it
- **s8.highlight**: croiser  
  _EN:_ meet it
- **s9.label**: Récapitulatif  
  _EN:_ Recap
- **s9.title**: Les k plus proches voisins en bref  
  _EN:_ k-nearest neighbours in short
- **s9.highlight**: en bref  
  _EN:_ in short
- **s9.i1**: Retenir chaque exemple ; pas d'étape d'entraînement  
  _EN:_ Remember every example; no training step
- **s9.i2**: Mettre les variables à l'échelle avant de mesurer les distances  
  _EN:_ Scale the features before measuring distance
- **s9.i3**: Trouver les k plus proches et les faire voter (ou faire la moyenne)  
  _EN:_ Find the k nearest and let them vote (or average)
- **s9.i4**: Un petit k surapprend, un grand k sous-apprend  
  _EN:_ Small k overfits, large k underfits
- **s1.c1**: Voici {n} titres d'une appli de streaming, selon leur tempo et leur énergie, chacun dans une playlist sport ou détente.  
  _EN:_ Here are {n} songs from a streaming app, by tempo and energy, each in a workout or a chill playlist.
- **s1.c2**: Un nouveau titre arrive. Dans quelle playlist le mettre ?  
  _EN:_ A new song arrives. Which playlist should it go in?
- **s2.c3**: Les k plus proches voisins donnent une réponse simple : trouvez les {k} titres les plus proches, et faites-les voter.  
  _EN:_ k-nearest neighbours has a simple answer: find the {k} songs closest to it, and let them vote.
- **s2.c4**: {votes} des {k} sont des titres de sport. Le nouveau titre rejoint donc la playlist sport.  
  _EN:_ {votes} of the {k} are workout songs. So the new song joins the workout playlist.
- **s3.c5**: Il n'y a pas d'étape d'entraînement. Le modèle retient simplement chaque exemple, et fait tout le travail quand une question arrive.  
  _EN:_ There's no training step. The model just remembers every example, and does all its work when a question arrives.
- **s4.c6**: La proximité se mesure par une distance : mettez donc d'abord vos variables à l'échelle.  
  _EN:_ Closeness is measured by distance, so scale your features first.
- **s4.c7**: En unités brutes, le tempo écrase l'énergie, et les voisins ne sont pas les bons titres.  
  _EN:_ In raw units, tempo swamps energy, and the neighbours are the wrong songs. We covered this in feature scaling.
  
  **Note:** "In raw units, tempo crushes energy, and the neighbours are not the right songs."
- **s5.c8**: Le choix de k compte. Avec k égal à un, chaque titre compte, même les plus atypiques, et la frontière est dentelée. C'est du surapprentissage.  
  _EN:_ The choice of k matters. With k equals one, every song counts, even odd ones, and the border is jagged. That's overfitting.
- **s5.c9**: Avec un k très grand, la frontière est trop lisse et manque de vrais détails. C'est du sous-apprentissage.  
  _EN:_ With a very large k, the border is too smooth and misses real detail. That's underfitting.
- **s5.c10**: Avec deux classes, prenez un k impair pour éviter les égalités, et choisissez sa valeur par validation croisée.  
  _EN:_ Pick an odd k for two classes to avoid ties, and choose its value with cross-validation, coming up in this series.
- **s6.c11**: Il prédit aussi des nombres. Faites la moyenne des notes des voisins : le nouveau titre obtient {ratingPred} étoiles.  
  _EN:_ It can predict numbers too. Average the neighbours' ratings, and the new song is predicted {ratingPred} stars.
- **s7.c12**: Le revers : chaque prédiction mesure la distance à chaque exemple stocké. Avec des millions de titres, c'est lent sans indexation astucieuse.  
  _EN:_ The catch: each prediction measures the distance to every stored example. With millions of songs, that's slow without clever indexing.
- **s8.c13**: On retrouve cette idée derrière les recommandations « dans le même style », et pour combler des valeurs manquantes à partir de lignes semblables.  
  _EN:_ You'll find the idea behind "more like this" recommendations, and in filling in missing values from similar rows.
- **s9.c14**: En bref : retenez les exemples, mettez les variables à l'échelle, trouvez les k plus proches, et faites-les voter.  
  _EN:_ Recap: remember the examples, scale the features, find the k nearest, and let them vote.
- **s9.c15**: Abonnez-vous pour plus de machine learning, visualisé.  
  _EN:_ Follow for more machine learning, visualised.
- **view.average**: MOYENNE  
  _EN:_ AVERAGE

**linkedin.post**

French:

> Dis-moi qui sont tes voisins, je te dirai dans quelle playlist tu vas.
>
> Les k plus proches voisins, c'est le classifieur le plus simple qui soit. Pour ranger un nouveau titre dans une playlist « sport » ou « détente », trouvez les 5 titres qui lui ressemblent le plus, par tempo et par énergie, et faites-les voter. Dans la vidéo, 4 des 5 sont des titres de sport. Pas d'étape d'entraînement : le modèle retient simplement chaque exemple.
>
> Trois points à soigner :
> • Mettre les variables à l'échelle. En unités brutes, le tempo (de 60 à 180 bpm) écrase l'énergie (de 0 à 1), les voisins ne sont plus les bons titres, et le vote bascule vers « détente ».
> • Choisir k. Avec k = 1, la frontière est dentelée et contourne chaque titre atypique (surapprentissage) ; avec un k très grand, elle est trop lisse (sous-apprentissage). Choisissez-le par validation croisée.
> • Surveiller le coût. Chaque prédiction mesure la distance à chaque exemple stocké.
>
> Il prédit aussi des nombres : faites la moyenne des notes en étoiles des voisins.
>
> Les titres sont simulés à des fins pédagogiques ; chaque chiffre est calculé et vérifié avec scikit-learn.
>
> #MachineLearning #DataScience #KNN #ApprentissageSupervisé #IntelligenceArtificielle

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
