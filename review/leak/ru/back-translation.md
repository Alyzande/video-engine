# Back-translation: Train/test splits and data leakage (6r, Russian)

Each line: the Russian text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Setting: roubles (₽). The Russian video uses its own copy of the data with every spend amount ×100 (same customers and splits); 4-digit amounts are written without a thousands space.

Address form: "вы". Data leakage is "утечка данных"; accuracy is "доля верных (ответов)", as in the precision and recall video.

- **lesson.title**: Разбиение train/test и утечка данных  
  _EN:_ Train/test splits and data leakage
- **lesson.titleHighlight**: утечка данных  
  _EN:_ data leakage
- **category**: Подготовка данных  
  _EN:_ Preparing data
- **thumb.title**: Почему модель показала 99 % и провалилась  
  _EN:_ Why your model scored 99% and failed
- **thumb.highlight**: 99 %  
  _EN:_ 99%
- **thumb.tagline**: Машинное обучение наглядно  
  _EN:_ Machine learning, visualised
- **obj.1**: Объяснить, почему модель нужно проверять на данных, которых она никогда не видела.  
  _EN:_ Explain why a model must be tested on data it has never seen.
- **obj.2**: Распознавать три частые утечки: предобработка, время и признаки, выведенные из целевой переменной.  
  _EN:_ Recognise three common leaks: preprocessing, time and target-derived features.
- **obj.3**: Использовать валидационную выборку для настройки, а тестовую оставить для одной финальной проверки.  
  _EN:_ Use a validation set for tuning and keep the test set for one final check.
- **stage.hook**: Вопрос  
  _EN:_ The question
- **stage.definition**: Идея  
  _EN:_ The idea
- **stage.principle**: Переобучение  
  _EN:_ Overfitting
- **stage.mechanism**: Утечка первая  
  _EN:_ Leak one
- **stage.configuration**: Утечка вторая  
  _EN:_ Leak two
- **stage.limitations**: Утечка третья  
  _EN:_ Leak three
- **stage.application**: На практике  
  _EN:_ In practice
- **stage.summary**: Итоги  
  _EN:_ Recap
- **card.test.title**: На тесте  
  _EN:_ In testing
- **card.test.tag**: ДОЛЯ ВЕРНЫХ  
  _EN:_ ACCURACY
- **card.test.body**: Кажется, можно запускать.  
  _EN:_ Looks ready to ship.
- **card.prod.title**: В работе  
  _EN:_ In production
- **card.prod.tag**: ДОЛЯ ВЕРНЫХ  
  _EN:_ ACCURACY
- **card.prod.body**: На реальных клиентах, через месяц.  
  _EN:_ On real customers, a month later.
- **col.signup**: НАЧАЛО  
  _EN:_ JOINED
  
  **Note:** "START" (signup month).
- **col.plan**: ТАРИФ  
  _EN:_ PLAN
- **col.spend**: РАСХОДЫ  
  _EN:_ SPEND
- **col.closed**: ЗАКРЫТ  
  _EN:_ CLOSED ON
- **col.left**: УШЁЛ?  
  _EN:_ LEFT?
- **plan.basic**: Старт  
  _EN:_ Basic
  
  **Note:** "Start" / "Plus" (plan names).
- **plan.plus**: Плюс  
  _EN:_ Plus
- **yes**: Да  
  _EN:_ Yes
- **no**: Нет  
  _EN:_ No
- **pile.train**: ОБУЧЕНИЕ  
  _EN:_ TRAIN
- **pile.val**: ВАЛИДАЦИЯ  
  _EN:_ VALIDATION
- **pile.test**: ТЕСТ  
  _EN:_ TEST
- **axis.input**: Вход  
  _EN:_ Input
- **axis.output**: Выход  
  _EN:_ Output
- **axis.spend**: РАСХОДЫ В МЕСЯЦ  
  _EN:_ MONTHLY SPEND
- **hud.trainErr**: ОШИБКА ОБУЧЕНИЯ  
  _EN:_ TRAIN ERROR
- **hud.testErr**: ОШИБКА ТЕСТА  
  _EN:_ TEST ERROR
- **dots.train**: Обучающие строки  
  _EN:_ Training rows
- **dots.test**: Тестовые строки  
  _EN:_ Test rows
- **mean.all**: СРЕДНЕЕ ПО ВСЕМ  
  _EN:_ MEAN, ALL ROWS
  
  **Note:** "MEAN OVER ALL" (shorter, to fit the chart).
- **mean.train**: СРЕДНЕЕ ОБУЧЕНИЯ  
  _EN:_ MEAN, TRAIN ONLY
  
  **Note:** "TRAINING MEAN" (shorter, to fit the chart).
- **s2.label**: Зачем делить  
  _EN:_ Why we split
- **s2.title**: Заприте тестовую выборку  
  _EN:_ Lock the test set away
- **s2.highlight**: Заприте  
  _EN:_ Lock
- **s3.label**: Переобучение  
  _EN:_ Overfitting
- **s3.title**: Идеально на обучении, мимо на новых  
  _EN:_ Perfect on training, wrong on new data
- **s3.highlight**: мимо  
  _EN:_ wrong
- **s4.label**: Утечка  
  _EN:_ Leakage
- **s4.title**: Когда тест протекает  
  _EN:_ When the test set leaks
- **s4.highlight**: протекает  
  _EN:_ leaks
- **s5.label**: Предобработка  
  _EN:_ Preprocessing
- **s5.title**: Предобработку — по обучающим данным  
  _EN:_ Fit preprocessing on training data
- **s5.highlight**: обучающим данным  
  _EN:_ training data
- **s6.label**: Время  
  _EN:_ Time
- **s6.title**: Не учитесь у будущего  
  _EN:_ Don't learn from the future
- **s6.highlight**: будущего  
  _EN:_ future
- **s7.label**: Протекающие признаки  
  _EN:_ Leaky features
- **s7.title**: Ответ под маской  
  _EN:_ The answer in disguise
  
  **Note:** "The answer in a mask."
- **s7.highlight**: под маской  
  _EN:_ in disguise
- **s8.label**: Валидация  
  _EN:_ Validation
- **s8.title**: Три кучки, а не две  
  _EN:_ Three piles, not two
  
  **Note:** "Three piles, not two."
- **s8.highlight**: Три кучки  
  _EN:_ Three piles
- **s9.label**: Итоги  
  _EN:_ Recap
- **s9.title**: Как избежать утечки кратко  
  _EN:_ Avoiding leakage in short
- **s9.highlight**: кратко  
  _EN:_ in short
- **s9.i1**: Сначала разделите и заприте тест  
  _EN:_ Split first, and lock the test set away
- **s9.i2**: Предобработку настраивайте только на обучении  
  _EN:_ Fit preprocessing on training data only
- **s9.i3**: Временные ряды делите по дате  
  _EN:_ Split time series by date
- **s9.i4**: Знали бы вы каждый признак вовремя?  
  _EN:_ Ask if you'd really know each feature in time
- **s1.c1**: Модель набирает 99 % на тесте, а потом проваливается в реальной жизни.  
  _Spoken:_ Модель набирает 99 процентов на тесте, а потом проваливается в реальной жизни.  
  _EN:_ A model scores 99 percent in testing, then fails in the real world.
- **s1.c2**: Что пошло не так?  
  _EN:_ What went wrong?
- **s2.c3**: Модель нужно оценивать на данных, которых она никогда не видела.  
  _EN:_ A model must be judged on data it has never seen.
- **s2.c4**: Поэтому до обучения отложите тестовую выборку и не трогайте её.  
  _EN:_ So before training, set aside a test set, and don't touch it.
- **s3.c5**: Модель может идеально подогнаться под обучающие данные и всё равно ошибаться на новых.  
  _EN:_ A model can fit its training data perfectly, and still fail on new data.
- **s3.c6**: Именно тестовая выборка это показывает.  
  _EN:_ The test set is how you find out.
- **s4.c7**: Утечка данных — это когда информация из тестовой выборки или из будущего проникает в обучение.  
  _EN:_ Data leakage is when information from the test set, or from the future, sneaks into training.
- **s4.c8**: Модель выглядит блестяще, потому что она уже видела ответы.  
  _EN:_ The model looks brilliant, because it has seen the answers.
- **s5.c9**: Частая утечка: масштабирование или заполнение пропусков по статистикам всех данных, включая тестовые.  
  _EN:_ A common leak: scaling, or filling gaps, using statistics from all the data, test set included.
- **s5.c10**: Настраивайте эти шаги только на обучающих данных, а потом применяйте их к тестовым.  
  _EN:_ Fit those steps on the training data only, then apply them to the test data.
- **s6.c11**: Во временных рядах случайное разбиение позволяет модели учиться у будущего.  
  _EN:_ With time series, a random split lets the model learn from the future.
- **s6.c12**: Делите лучше по дате: обучайте на прошлом, тестируйте на том, что было потом.  
  _EN:_ Split by date instead: train on the past, test on what came after.
- **s7.c13**: Иногда признак существует только из-за исхода, например дата закрытия счёта, когда вы предсказываете, кто уйдёт.  
  _EN:_ Sometimes a feature only exists because of the outcome, like the date an account closed, when you're predicting who leaves.
- **s7.c14**: Спросите про каждый признак: знал бы я это в момент прогноза?  
  _EN:_ Ask of every feature: would I really know this at the moment of prediction?
- **s8.c15**: Настраивайте модель на отдельной валидационной выборке, а к тестовой прикоснитесь один раз, в самом конце.  
  _EN:_ Tune your model on a separate validation set, and touch the test set once, at the end.
- **s9.c16**: Итак: сначала разделите, предобработку настраивайте только на обучающих данных, время делите по дате и сомневайтесь в каждом признаке.  
  _EN:_ Recap: split first, fit preprocessing on training data only, split time by date, and question every feature.
- **s9.c17**: Подписывайтесь, чтобы увидеть машинное обучение наглядно.  
  _EN:_ Follow for more machine learning, visualised.
- **card.test.big**: 99 %  
  _EN:_ 99%
- **card.prod.big**: 61 %  
  _EN:_ 61%
- **cur.prefix**:   
  _EN:_ £
- **cur.suffix**:  ₽  
  _EN:_ 

**linkedin.post**

Russian:

> Почему модель показала 99 % и провалилась.
>
> Оценка на тесте что-то значит, только если модель никогда не видела тестовых данных. Утечка данных — это когда информация из тестовой выборки или из будущего проникает в обучение, и оценка выглядит гораздо лучше реальности.
>
> Три утечки, за которыми стоит следить:
> • Предобработка: масштабирование или заполнение пропусков по статистикам всех данных. Настраивайте эти шаги только на обучающих данных.
> • Время: случайное разбиение позволяет модели учиться у будущего. Делите по дате.
> • Протекающие признаки: столбец, который существует только из-за исхода, например дата закрытия счёта, когда вы предсказываете, кто уйдёт.
>
> Настраивайте на валидационной выборке, а к тестовой прикоснитесь один раз, в самом конце.
>
> #MachineLearning #DataScience #DataLeakage #МашинноеОбучение #УтечкаДанных

English:

> Why your model scored 99% and failed.
>
> A test score only means something if the model has never seen the test data. Data leakage is when information from the test set, or from the future, sneaks into training, and the score looks far better than reality.
>
> Three leaks to watch for:
> • Preprocessing: scaling or filling gaps with statistics from all the data. Fit those steps on the training data only.
> • Time: a random split lets the model learn from the future. Split by date.
> • Leaky features: a column that only exists because of the outcome, like the date an account closed when predicting who leaves.
>
> Tune on a validation set, and touch the test set once, at the end.
>
> #MachineLearning #DataScience #DataLeakage #MLOps #Apprenticeships
