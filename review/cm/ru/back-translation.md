# Back-translation: Confusion matrix (14r, Russian)

Each line: the Russian text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "вы". The confusion matrix is "матрица ошибок" (the usual Russian term). Recall is "полнота", precision "точность", accuracy "доля верных ответов". The truth axis reads "ИСТИНА".

Pointers to other videos in the series are dropped in the translation (no references to other videos). s7.c14 drops "as we did in precision and recall".

- **lesson.title**: Матрица ошибок  
  _EN:_ Confusion matrix
- **lesson.titleHighlight**: ошибок  
  _EN:_ Confusion
- **category**: Оценка моделей  
  _EN:_ Evaluating models
- **thumb.title**: Какие ошибки делает ваша модель?  
  _EN:_ Which mistakes is your model making?
- **thumb.highlight**: ошибки  
  _EN:_ mistakes
- **thumb.tagline**: Машинное обучение наглядно  
  _EN:_ Machine learning, visualised
- **obj.1**: Читать многоклассовую матрицу ошибок: строки — это правда, столбцы — прогнозы.  
  _EN:_ Read a multi-class confusion matrix: rows are the truth, columns the predictions.
- **obj.2**: Находить полноту вдоль строки и точность вдоль столбца.  
  _EN:_ Find recall along a row and precision down a column.
- **obj.3**: Замечать ловушку доли верных ответов, когда один класс преобладает, и нормировать строки для редких классов.  
  _EN:_ Spot the accuracy trap when one class dominates, and normalise rows for rare classes.
- **stage.hook**: Вопрос  
  _EN:_ The question
- **stage.definition**: Матрица  
  _EN:_ The matrix
- **stage.principle**: Как читать  
  _EN:_ Reading it
- **stage.mechanism**: Ловушка  
  _EN:_ The trap
- **stage.limitations**: Ленивая модель  
  _EN:_ A lazy model
- **stage.configuration**: Редкие классы  
  _EN:_ Rare classes
- **stage.application**: На практике  
  _EN:_ In practice
- **stage.summary**: Итоги  
  _EN:_ Recap
- **cls.fox**: Лиса  
  _EN:_ Fox
- **cls.badger**: Барсук  
  _EN:_ Badger
- **cls.hedgehog**: Ёж  
  _EN:_ Hedgehog
- **cls.empty**: Пусто  
  _EN:_ Empty
- **axis.truth**: ИСТИНА  
  _EN:_ TRUE
- **axis.predicted**: ПРОГНОЗ  
  _EN:_ PREDICTED
- **axis.recall**: ПОЛНОТА  
  _EN:_ RECALL
- **axis.precision**: ТОЧНОСТЬ  
  _EN:_ PRECISION
- **hud.photos**: ФОТО  
  _EN:_ PHOTOS
- **hud.accuracy**: ДОЛЯ ВЕРНЫХ  
  _EN:_ ACCURACY
- **hud.empty**: ПУСТЫЕ КАДРЫ  
  _EN:_ EMPTY FRAMES
- **hud.lazy**: ЛЕНИВАЯ МОДЕЛЬ  
  _EN:_ LAZY MODEL
- **hud.lazyModel**: ВСЕГДА «ПУСТО»  
  _EN:_ ALWAYS "EMPTY"
- **hud.rowPct**: СТРОКИ В %  
  _EN:_ ROWS AS %
- **eq.lazy**: 90 % верных, 0 животных найдено  
  _EN:_ 90% accurate, 0 animals found
- **card.improve.title**: Что улучшать  
  _EN:_ Where to improve
- **card.improve.tag**: БОЛЬШЕ ДАННЫХ  
  _EN:_ MORE DATA
- **card.improve.body**: Больше ночных фото барсуков и ежей  
  _EN:_ More night photos
of badgers and
hedgehogs
- **card.cost.title**: Какие ошибки дороже  
  _EN:_ Which errors cost most
- **card.cost.tag**: ЦЕНА  
  _EN:_ COSTS
- **card.cost.body**: Пропущенное редкое животное или ложная тревога, которую проверяют вручную  
  _EN:_ A missed rare animal
vs a false alarm
to check by hand
- **s2.label**: Матрица  
  _EN:_ The matrix
- **s2.title**: Правда в строках, прогнозы в столбцах  
  _EN:_ Truth in rows, guesses in columns
- **s2.highlight**: прогнозы  
  _EN:_ guesses
- **s3.label**: Как читать  
  _EN:_ Reading it
- **s3.title**: Какие именно путаницы  
  _EN:_ Exactly which mix-ups
- **s3.highlight**: путаницы  
  _EN:_ mix-ups
- **s4.label**: Ловушка  
  _EN:_ The trap
- **s4.title**: Большинство кадров пусты  
  _EN:_ Most frames are empty
- **s4.highlight**: пусты  
  _EN:_ empty
- **s5.label**: Ленивая модель  
  _EN:_ A lazy model
- **s5.title**: Точная и бесполезная  
  _EN:_ Accurate, and useless
- **s5.highlight**: бесполезная  
  _EN:_ useless
- **s6.label**: Редкие классы  
  _EN:_ Rare classes
- **s6.title**: Строки в процентах  
  _EN:_ Show rows as percentages
- **s6.highlight**: процентах  
  _EN:_ percentages
- **s7.label**: На практике  
  _EN:_ In practice
- **s7.title**: Что говорит матрица  
  _EN:_ What the matrix tells you
- **s7.highlight**: говорит матрица  
  _EN:_ tells you
- **s8.label**: Итоги  
  _EN:_ Recap
- **s8.title**: Матрица ошибок коротко  
  _EN:_ Confusion matrix in short
- **s8.highlight**: коротко  
  _EN:_ in short
- **s8.i1**: Строки — правда, столбцы — прогнозы  
  _EN:_ Rows are the truth, columns are the guesses
- **s8.i2**: Диагональ — верные ответы; остальное — путаница  
  _EN:_ The diagonal is correct; the rest are mix-ups
- **s8.i3**: Полнота вдоль строки, точность вдоль столбца  
  _EN:_ Recall along a row, precision down a column
- **s8.i4**: Доля верных ответов может скрыть бесполезную модель  
  _EN:_ Accuracy can hide a useless model
- **s1.c1**: Фотоловушки природоохранной организации делают тысячи снимков за ночь. Модель помечает каждый: лиса, барсук, ёж или пусто.  
  _EN:_ A wildlife charity's camera traps take thousands of photos a night. A model labels each one: fox, badger, hedgehog, or empty.
- **s1.c2**: Доля верных ответов — {accuracy}. Звучит отлично. Но какие ошибки она делает?  
  _EN:_ It's {accuracy} accurate. Sounds great. But which mistakes is it making?
- **s2.c3**: Матрица ошибок раскладывает каждый прогноз по таблице. Каждая строка — правильный ответ, каждый столбец — прогноз модели.  
  _EN:_ A confusion matrix sorts every prediction into a grid. Each row is the true answer, each column is the model's guess.
- **s2.c4**: Верные ответы попадают на диагональ. Всё, что вне диагонали, — ошибки.  
  _EN:_ Correct answers land on the diagonal. Everything off the diagonal is a mistake.
- **s3.c5**: Теперь видно, какие именно путаницы случаются. {badgerAsHedgehog} барсуков приняли за ежей: ночью оба маленькие, низкие и серые.  
  _EN:_ Now you can see exactly which mix-ups happen. {badgerAsHedgehog} badgers were called hedgehogs: both are small, low and grey at night.
- **s3.c6**: Читайте вдоль строки, чтобы найти полноту: из всех настоящих барсуков найдено только {badgerRecall}.  
  _EN:_ Read along a row for recall: of all the real badgers, only {badgerRecall} were found.
- **s3.c7**: Читайте вдоль столбца, чтобы найти точность: из всего, что названо ежом, ежами на самом деле были {hedgehogPrecision}.  
  _EN:_ Read down a column for precision: of everything called a hedgehog, {hedgehogPrecision} really were.
- **s4.c8**: А вот и ловушка. {emptyShare} снимков пустые.  
  _EN:_ Here's the trap. {emptyShare} of the photos are empty.
- **s4.c9**: Бесполезная модель, которая всегда говорит «пусто», даёт {lazyAccuracy} верных ответов и не находит ни одного животного.  
  _EN:_ A useless model that always says "empty" scores {lazyAccuracy} accurate, and never finds a single animal.
- **s5.c10**: Её матрица ошибок всё выдаёт: один заполненный столбец и нулевая полнота для каждого животного.  
  _EN:_ Its confusion matrix gives it away: one full column, and zero recall for every animal.
- **s5.c11**: Поэтому, когда один класс преобладает, смотрите на матрицу, а не только на долю верных ответов.  
  _EN:_ So when one class dominates, look at the matrix, not just the accuracy.
- **s6.c12**: Для редких классов показывайте каждую строку в процентах. Тогда ошибки по редкому животному видны так же хорошо, как по частому.  
  _EN:_ With rare classes, show each row as percentages. Then a rare animal's mistakes are as easy to see as a common one's.
- **s7.c13**: Матрица подсказывает, что улучшать: здесь нужно больше ночных фото барсуков и ежей.  
  _EN:_ The matrix tells you where to improve: here, more night-time photos of badgers and hedgehogs.
- **s7.c14**: И она позволяет взвешивать ошибки по их цене.  
  _EN:_ And it lets you weigh mistakes by their cost, as we did in precision and recall.
  
  **Note:** "And it lets you weigh mistakes by their cost."
- **s8.c15**: Итак: строки — правда, столбцы — прогнозы, диагональ — верные ответы, а доля верных ответов может скрыть бесполезную модель.  
  _EN:_ Recap: rows are the truth, columns are the guesses, the diagonal is correct, and accuracy can hide a useless model.
- **s8.c16**: Подписывайтесь, чтобы увидеть машинное обучение наглядно.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

Russian:

> Какие ошибки делает ваша модель?
>
> Модель для фотоловушек помечает ночные снимки: лиса, барсук, ёж или пусто, и даёт 95 % верных ответов. Звучит отлично. Настоящую историю рассказывает матрица ошибок.
>
> Строки — настоящее животное, столбцы — прогноз модели; диагональ — верные ответы, всё остальное — путаница. В видео:
> • 11 из 30 барсуков приняли за ежей (ночью они маленькие, низкие и серые);
> • вдоль строки читается полнота: найдено только 60 % барсуков;
> • вдоль столбца — точность: из всего, что названо ежом, ежами были только 45 %.
>
> И ловушка: 90 % снимков пустые. Модель, которая всегда говорит «пусто», даёт 90 % верных ответов и не находит ни одного животного. Её матрица сразу всё выдаёт: один заполненный столбец, нулевая полнота для каждого животного.
>
> Когда один класс преобладает, смотрите на матрицу, а не только на долю верных ответов, и показывайте каждую строку в процентах, чтобы редкие классы легко читались.
>
> Снимки смоделированы для обучения; каждое число рассчитано и сверено со scikit-learn.
>
> #MachineLearning #DataScience #ОценкаМоделей #МатрицаОшибок #МашинноеОбучение

English:

> Which mistakes is your model making?
>
> A camera-trap model labels night photos as fox, badger, hedgehog or empty, and it's 95% accurate. Sounds great. The confusion matrix tells the real story.
>
> Rows are the true animal, columns are the model's guess; the diagonal is correct, everything else is a mix-up. In the video:
> • 11 of 30 badgers were called hedgehogs (small, low and grey at night);
> • read along a row for recall: only 60% of badgers were found;
> • read down a column for precision: of everything called a hedgehog, only 45% really were.
>
> And the trap: 90% of the photos are empty. A model that always says "empty" is 90% accurate and never finds a single animal. Its matrix gives it away at once: one full column, zero recall for every animal.
>
> When one class dominates, look at the matrix, not just the accuracy, and show each row as percentages so rare classes are easy to read.
>
> The photos are simulated for teaching; every number is computed and cross-checked against scikit-learn.
>
> #MachineLearning #DataScience #ModelEvaluation #ConfusionMatrix #Apprenticeships
