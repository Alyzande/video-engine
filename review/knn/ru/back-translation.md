# Back-translation: k-nearest neighbours (11r, Russian)

Each line: the Russian text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "вы". The playlists are "тренировка" (workout) and "отдых" (chill); tempo is in "уд/мин" (beats per minute). "k" is spoken "ка"; captions keep "k".

Pointers to other videos in the series are dropped in the translation (no references to other videos). s4.c7 drops "We covered this in feature scaling"; s5.c10 drops "coming up in this series".

- **lesson.title**: k ближайших соседей  
  _EN:_ k-nearest neighbours
- **lesson.titleHighlight**: ближайших соседей  
  _EN:_ nearest neighbours
- **category**: Обучение с учителем  
  _EN:_ Supervised learning
- **thumb.title**: Скажи мне, кто твои соседи  
  _EN:_ Tell me who your neighbours are
- **thumb.highlight**: соседи  
  _EN:_ neighbours
- **thumb.tagline**: Машинное обучение наглядно  
  _EN:_ Machine learning, visualised
- **obj.1**: Классифицировать новый пример голосованием его k ближайших примеров.  
  _EN:_ Classify a new example by a vote of its k nearest examples.
- **obj.2**: Объяснить, зачем масштабировать признаки и как k уравновешивает переобучение и недообучение.  
  _EN:_ Explain why features must be scaled, and how k trades overfitting against underfitting.
- **obj.3**: Знать цену: каждое предсказание сравнивается с каждым сохранённым примером.  
  _EN:_ Know the costs: every prediction compares against every stored example.
- **stage.hook**: Вопрос  
  _EN:_ The question
- **stage.definition**: Голосование  
  _EN:_ The vote
- **stage.principle**: Без обучения  
  _EN:_ No training
- **stage.mechanism**: Масштабирование  
  _EN:_ Scaling
- **stage.configuration**: Выбор k  
  _EN:_ Choosing k
- **stage.limitations**: Подвох  
  _EN:_ The catch
- **stage.application**: На практике  
  _EN:_ In practice
- **stage.summary**: Итоги  
  _EN:_ Recap
- **view.x**: Темп (уд/мин)  
  _EN:_ Tempo (bpm)
- **view.y**: Энергия  
  _EN:_ Energy
- **view.workout**: ТРЕНИРОВКА  
  _EN:_ WORKOUT
- **view.chill**: ОТДЫХ  
  _EN:_ CHILL
- **view.newSong**: НОВЫЙ ТРЕК  
  _EN:_ NEW SONG
- **view.memory**: ПАМЯТЬ: ВСЕ ТРЕКИ  
  _EN:_ MEMORY: EVERY SONG
- **view.rawBand**: СЫРЫЕ ЕДИНИЦЫ  
  _EN:_ RAW UNITS
- **hud.workout**: ГОЛОСА «ТРЕНИРОВКА»  
  _EN:_ WORKOUT VOTES
- **hud.chill**: ГОЛОСА «ОТДЫХ»  
  _EN:_ CHILL VOTES
- **hud.k**: k  
  _EN:_ k
- **hud.rating**: ПРОГНОЗ ОЦЕНКИ  
  _EN:_ PREDICTED RATING
- **hud.distances**: РАССТОЯНИЯ  
  _EN:_ DISTANCES
- **eq.noFit**: Обучение = хранение данных  
  _EN:_ Training = storing the data
- **eq.dist**: Темп:   
  _EN:_ Tempo gap 5 bpm: 
- **eq.distE**: Энергия:   
  _EN:_ Energy gap 0.4: 
- **eq.sq**: 5² = 25  
  _EN:_ 5² = 25
- **eq.sqE**: 0,4² = 0,16  
  _EN:_ 0.4² = 0.16
- **card.recs.title**: Похожее  
  _EN:_ More like this
- **card.recs.tag**: РЕКОМЕНДАЦИИ  
  _EN:_ RECOMMENDATIONS
- **card.recs.body**: Треки, фильмы, товары, похожие на те, что понравились  
  _EN:_ Songs, films, products
close to ones you liked
- **card.fill.title**: Заполнить пропуски  
  _EN:_ Filling gaps
- **card.fill.tag**: ПРОПУСКИ  
  _EN:_ MISSING VALUES
- **card.fill.body**: Взять пропущенное значение из самых похожих строк  
  _EN:_ Borrow a missing value
from the most similar rows
- **s2.label**: Голосование  
  _EN:_ The vote
- **s2.title**: Пусть соседи голосуют  
  _EN:_ Let the neighbours vote
- **s2.highlight**: голосуют  
  _EN:_ vote
- **s3.label**: Без обучения  
  _EN:_ No training
- **s3.title**: Он просто запоминает  
  _EN:_ It just remembers
- **s3.highlight**: запоминает  
  _EN:_ remembers
- **s4.label**: Масштабирование  
  _EN:_ Scaling
- **s4.title**: Темп заглушает энергию  
  _EN:_ Tempo drowns out energy
- **s4.highlight**: заглушает  
  _EN:_ drowns out
- **s5.label**: Выбор k  
  _EN:_ Choosing k
- **s5.title**: Зубчатая или гладкая?  
  _EN:_ Jagged or smooth?
- **s5.highlight**: Зубчатая  
  _EN:_ Jagged
- **s6.label**: И числа тоже  
  _EN:_ Numbers too
- **s6.title**: Среднее по соседям  
  _EN:_ Average the neighbours
- **s6.highlight**: Среднее  
  _EN:_ Average
- **s7.label**: Подвох  
  _EN:_ The catch
- **s7.title**: Каждый прогноз проверяет всё  
  _EN:_ Every prediction checks everything
- **s7.highlight**: всё  
  _EN:_ everything
- **s8.label**: На практике  
  _EN:_ In practice
- **s8.title**: Где он встречается  
  _EN:_ Where you'll meet it
- **s8.highlight**: встречается  
  _EN:_ meet it
- **s9.label**: Итоги  
  _EN:_ Recap
- **s9.title**: k ближайших соседей коротко  
  _EN:_ k-nearest neighbours in short
- **s9.highlight**: коротко  
  _EN:_ in short
- **s9.i1**: Запомнить каждый пример; шага обучения нет  
  _EN:_ Remember every example; no training step
- **s9.i2**: Масштабировать признаки, прежде чем мерить расстояния  
  _EN:_ Scale the features before measuring distance
- **s9.i3**: Найти k ближайших и дать им проголосовать (или усреднить)  
  _EN:_ Find the k nearest and let them vote (or average)
- **s9.i4**: Малое k переобучается, большое k недообучается  
  _EN:_ Small k overfits, large k underfits
- **s1.c1**: Вот {n} треков из стримингового приложения, по темпу и энергии, каждый в плейлисте для тренировки или для отдыха.  
  _EN:_ Here are {n} songs from a streaming app, by tempo and energy, each in a workout or a chill playlist.
- **s1.c2**: Появляется новый трек. В какой плейлист его поставить?  
  _EN:_ A new song arrives. Which playlist should it go in?
- **s2.c3**: У метода k ближайших соседей простой ответ: найдите {k} самых близких треков и дайте им проголосовать.  
  _Spoken:_ У метода ка ближайших соседей простой ответ: найдите {k} самых близких треков и дайте им проголосовать.  
  _EN:_ k-nearest neighbours has a simple answer: find the {k} songs closest to it, and let them vote.
- **s2.c4**: {votes} из {k} — треки для тренировки. Значит, новый трек попадает в плейлист для тренировки.  
  _EN:_ {votes} of the {k} are workout songs. So the new song joins the workout playlist.
- **s3.c5**: Шага обучения нет. Модель просто запоминает каждый пример и делает всю работу, когда приходит вопрос.  
  _EN:_ There's no training step. The model just remembers every example, and does all its work when a question arrives.
- **s4.c6**: Близость измеряется расстоянием, поэтому сначала масштабируйте признаки.  
  _EN:_ Closeness is measured by distance, so scale your features first.
- **s4.c7**: В сырых единицах темп заглушает энергию, и соседями оказываются не те треки.  
  _EN:_ In raw units, tempo swamps energy, and the neighbours are the wrong songs. We covered this in feature scaling.
  
  **Note:** "In raw units, tempo drowns out energy, and the wrong songs turn out to be neighbours."
- **s5.c8**: Выбор k важен. При k, равном одному, учитывается каждый трек, даже случайный выброс, и граница получается зубчатой. Это переобучение.  
  _Spoken:_ Выбор ка важен. При ка, равном одному, учитывается каждый трек, даже случайный выброс, и граница получается зубчатой. Это переобучение.  
  _EN:_ The choice of k matters. With k equals one, every song counts, even odd ones, and the border is jagged. That's overfitting.
- **s5.c9**: При очень большом k граница слишком гладкая и упускает реальные детали. Это недообучение.  
  _Spoken:_ При очень большом ка граница слишком гладкая и упускает реальные детали. Это недообучение.  
  _EN:_ With a very large k, the border is too smooth and misses real detail. That's underfitting.
- **s5.c10**: Для двух классов берите нечётное k, чтобы не было ничьих, а его значение выбирайте кросс-валидацией.  
  _Spoken:_ Для двух классов берите нечётное ка, чтобы не было ничьих, а его значение выбирайте кросс-валидацией.  
  _EN:_ Pick an odd k for two classes to avoid ties, and choose its value with cross-validation, coming up in this series.
- **s6.c11**: Он предсказывает и числа. Усредните оценки соседей, и прогноз для нового трека — {ratingPred} звезды.  
  _EN:_ It can predict numbers too. Average the neighbours' ratings, and the new song is predicted {ratingPred} stars.
- **s7.c12**: Подвох: каждое предсказание измеряет расстояние до каждого сохранённого примера. С миллионами треков это медленно без умной индексации.  
  _EN:_ The catch: each prediction measures the distance to every stored example. With millions of songs, that's slow without clever indexing.
- **s8.c13**: Эта идея стоит за рекомендациями «похожее», а ещё за заполнением пропущенных значений по похожим строкам.  
  _EN:_ You'll find the idea behind "more like this" recommendations, and in filling in missing values from similar rows.
- **s9.c14**: Итак: запомните примеры, масштабируйте признаки, найдите k ближайших и дайте им проголосовать.  
  _Spoken:_ Итак: запомните примеры, масштабируйте признаки, найдите ка ближайших и дайте им проголосовать.  
  _EN:_ Recap: remember the examples, scale the features, find the k nearest, and let them vote.
- **s9.c15**: Подписывайтесь, чтобы увидеть машинное обучение наглядно.  
  _EN:_ Follow for more machine learning, visualised.
- **view.average**: СРЕДНЕЕ  
  _EN:_ AVERAGE

**linkedin.post**

Russian:

> Скажи мне, кто твои соседи, и я скажу, в какой ты плейлист.
>
> Метод k ближайших соседей — самый простой классификатор из всех. Чтобы отнести новый трек к плейлисту «тренировка» или «отдых», найдите 5 самых похожих на него треков по темпу и энергии и дайте им проголосовать. В видео 4 из 5 — треки для тренировки. Шага обучения нет: модель просто запоминает каждый пример.
>
> Три вещи, которые важно сделать правильно:
> • Масштабировать признаки. В сырых единицах темп (от 60 до 180 уд/мин) заглушает энергию (от 0 до 1), соседями оказываются не те треки, и голосование переходит к «отдыху».
> • Выбрать k. При k = 1 граница зубчатая и огибает отдельные выбросы (переобучение); при очень большом k она слишком гладкая (недообучение). Выбирайте k кросс-валидацией.
> • Помнить о цене. Каждое предсказание измеряет расстояние до каждого сохранённого примера.
>
> Он предсказывает и числа: усредните оценки соседей в звёздах.
>
> Треки смоделированы для обучения; каждое число рассчитано и сверено со scikit-learn.
>
> #MachineLearning #DataScience #KNN #МашинноеОбучение #ОбучениеСУчителем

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
