# Back-translation: Cross-validation (13r, Russian)

Each line: the Russian text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "вы". Cross-validation is "кросс-валидация", a fold is "фолд", accuracy "доля верных ответов". The SD marks on the dot plot are shown as σ. "k" is spoken "ка"; captions keep "k".

Pointers to other videos in the series are dropped in the translation (no references to other videos). s7.c13 drops "as we saw in data leakage" (says "or there will be leakage").

- **lesson.title**: Кросс-валидация  
  _EN:_ Cross-validation
- **lesson.titleHighlight**: Кросс  
  _EN:_ Cross
- **category**: Оценка моделей  
  _EN:_ Evaluating models
- **thumb.title**: Не верьте одному удачному разбиению  
  _EN:_ Don't trust one lucky split
- **thumb.highlight**: удачному разбиению  
  _EN:_ lucky split
- **thumb.tagline**: Машинное обучение наглядно  
  _EN:_ Machine learning, visualised
- **obj.1**: Объяснить, почему одно случайное разбиение на обучение и тест даёт шумную оценку.  
  _EN:_ Explain why one random train/test split gives a noisy score.
- **obj.2**: Провести кросс-валидацию по k фолдам, прочитать её среднее и разброс и использовать её для настройки параметра.  
  _EN:_ Run k-fold cross-validation and read its mean and spread; use it to tune a setting.
- **obj.3**: Держать финальный тестовый набор; использовать стратифицированные фолды для редких классов и фолды по времени для временных рядов.  
  _EN:_ Keep a final test set; use stratified folds for rare classes and forward-in-time folds for time series.
- **stage.hook**: Вопрос  
  _EN:_ The question
- **stage.definition**: Одно разбиение  
  _EN:_ One split
- **stage.principle**: k фолдов  
  _EN:_ k-fold
- **stage.mechanism**: Результат  
  _EN:_ The result
- **stage.configuration**: Настройка  
  _EN:_ Tuning
- **stage.application**: Особые случаи  
  _EN:_ Special cases
- **stage.limitations**: Цена  
  _EN:_ The cost
- **stage.summary**: Итоги  
  _EN:_ Recap
- **axis.visits**: Посещений в месяц  
  _EN:_ Visits per month
- **axis.months**: Месяцев в клубе  
  _EN:_ Months as a member
- **axis.k**: k (соседей)  
  _EN:_ k (neighbours)
- **axis.cvAcc**: Доля верных (кросс-валидация)  
  _EN:_ Cross-validated accuracy
- **hud.renewed**: ПРОДЛИЛИ  
  _EN:_ RENEWED
- **hud.cancelled**: ОТКАЗАЛИСЬ  
  _EN:_ CANCELLED
- **hud.lowest**: МИНИМУМ  
  _EN:_ LOWEST
- **hud.highest**: МАКСИМУМ  
  _EN:_ HIGHEST
- **hud.mean**: СРЕДНЕЕ  
  _EN:_ MEAN
- **hud.sd**: РАЗБРОС (σ)  
  _EN:_ SPREAD (SD)
- **hud.bestK**: ЛУЧШЕЕ k  
  _EN:_ BEST k
- **hud.cvAcc**: ДОЛЯ ВЕРНЫХ (CV)  
  _EN:_ CV ACCURACY
- **hud.final**: ФИНАЛЬНЫЙ ТЕСТ  
  _EN:_ FINAL TEST
- **hud.models**: ОБУЧЕНО МОДЕЛЕЙ  
  _EN:_ MODELS TRAINED
- **row.split**: СПЛИТ  
  _EN:_ SPLIT
- **row.round**: РАУНД  
  _EN:_ ROUND
- **row.fold**: ФОЛД  
  _EN:_ FOLD
- **legend.train**: ОБУЧЕНИЕ  
  _EN:_ TRAIN
- **legend.test**: ТЕСТ  
  _EN:_ TEST
- **legend.locked**: ФИНАЛЬНЫЙ ТЕСТ  
  _EN:_ FINAL TEST
- **legend.fold**: ТЕСТОВЫЙ ФОЛД  
  _EN:_ TEST FOLD
- **legend.cancelled**: ОТКАЗАЛИСЬ  
  _EN:_ CANCELLED
- **legend.renewed**: ПРОДЛИЛИ  
  _EN:_ RENEWED
- **legend.past**: ПРОШЛОЕ: ОБУЧЕНИЕ  
  _EN:_ PAST: TRAIN
- **legend.next**: ДАЛЕЕ: ТЕСТ  
  _EN:_ NEXT: TEST
- **lock.label**: ЗАКРЫТ  
  _EN:_ LOCKED
- **dp.folds**: 5 ФОЛДОВ  
  _EN:_ 5 FOLDS
- **dp.splits**: 5 ОТДЕЛЬНЫХ РАЗБИЕНИЙ  
  _EN:_ 5 SINGLE SPLITS
- **dp.axis**: ДОЛЯ ВЕРНЫХ (%)  
  _EN:_ ACCURACY (%)
- **dp.mean**: СРЕДНЕЕ  
  _EN:_ MEAN
- **dp.lo**: −σ  
  _EN:_ −SD
  
  **Note:** σ (standard deviation) in place of SD.
- **dp.hi**: +σ  
  _EN:_ +SD
- **line.best**: лучшее  
  _EN:_ best
- **grid.strat**: СТРАТИФИЦИРОВАННЫЕ ФОЛДЫ  
  _EN:_ STRATIFIED FOLDS
- **grid.time**: ПО ВРЕМЕНИ  
  _EN:_ OVER TIME
- **s2.label**: Одно разбиение  
  _EN:_ One split
- **s2.title**: Одно разбиение — это удача  
  _EN:_ One split is luck
- **s2.highlight**: удача  
  _EN:_ luck
- **s3.label**: k фолдов  
  _EN:_ k-fold
- **s3.title**: Каждый фолд по очереди  
  _EN:_ Every fold takes a turn
- **s3.highlight**: по очереди  
  _EN:_ takes a turn
- **s4.label**: Результат  
  _EN:_ The result
- **s4.title**: Пять оценок, а не одна  
  _EN:_ Five scores, not one
- **s4.highlight**: а не одна  
  _EN:_ not one
- **s5.label**: Настройка  
  _EN:_ Tuning
- **s5.title**: Настраивайте на фолдах  
  _EN:_ Choose settings on folds
- **s5.highlight**: на фолдах  
  _EN:_ on folds
- **s6.label**: Финальный тест  
  _EN:_ Final test
- **s6.title**: Заприте тестовый набор  
  _EN:_ Lock the test set away
- **s6.highlight**: Заприте  
  _EN:_ Lock
- **s7.label**: Особые случаи  
  _EN:_ Special cases
- **s7.title**: Редкие классы и время  
  _EN:_ Rare classes and time
- **s7.highlight**: время  
  _EN:_ time
- **s8.label**: Цена  
  _EN:_ The cost
- **s8.title**: Пять фолдов — пять моделей  
  _EN:_ Five folds, five models
- **s8.highlight**: пять моделей  
  _EN:_ five models
- **s9.label**: Итоги  
  _EN:_ Recap
- **s9.title**: Кросс-валидация коротко  
  _EN:_ Cross-validation in short
- **s9.highlight**: коротко  
  _EN:_ in short
- **s9.i1**: Оценка одного разбиения зависит от удачи  
  _EN:_ One split's score depends on luck
- **s9.i2**: k фолдов: каждый по очереди становится тестом  
  _EN:_ k folds: each takes a turn as the test set
- **s9.i3**: Усредните оценки; разброс показывает, насколько им верить  
  _EN:_ Average the scores; the spread shows how much to trust them
- **s9.i4**: Настраивайте на фолдах; финальный тест держите взаперти  
  _EN:_ Tune on folds; keep a final test set locked away
- **s1.c1**: Фитнес-клуб хочет предсказать, кто из его {n} клиентов продлит абонемент.  
  _EN:_ A gym wants to predict which of its {n} members will renew their membership.
- **s1.c2**: Часть клиентов мы откладываем, чтобы проверить модель. Но какую часть?  
  _EN:_ We hold back some members to test the model. But which ones?
- **s2.c3**: Разбейте данные случайно, и оценка зависит от того, какие клиенты попали в тестовый набор.  
  _EN:_ Split the data at random, and the score depends on which members landed in the test set.
- **s2.c4**: Пять разных разбиений дают от {accMin} до {accMax}. Одно разбиение может оказаться удачным или неудачным.  
  _EN:_ Five different splits give anywhere from {accMin} to {accMax}. One split can be lucky, or unlucky.
- **s3.c5**: Кросс-валидация решает эту проблему. Разделите данные на {folds} равных частей — фолдов.  
  _EN:_ Cross-validation fixes this. Divide the data into {folds} equal parts, called folds.
- **s3.c6**: Обучите на четырёх, проверьте на пятом. Потом сдвиньте, пока каждый фолд не побывает тестом один раз.  
  _EN:_ Train on four, test on the fifth. Then rotate, until every fold has been the test set once.
- **s4.c7**: Вы получаете {folds} оценок вместо одной. Их среднее, {cvMean}, — более устойчивая оценка.  
  _EN:_ You get {folds} scores instead of one. Their average, {cvMean}, is a steadier estimate.
- **s4.c8**: А их разброс, плюс-минус {cvSd}, показывает, насколько ей можно верить.  
  _EN:_ And their spread, plus or minus {cvSd}, tells you how far to trust it.
- **s5.c9**: Так же выбирают и настройки, например k в методе k ближайших соседей.  
  _Spoken:_ Так же выбирают и настройки, например ка в методе ка ближайших соседей.  
  _EN:_ It's also how we choose settings, like the k in k-nearest neighbours.
- **s5.c10**: Попробуйте каждое значение, проверьте каждое кросс-валидацией и оставьте лучшее. Здесь k равно {kBest}.  
  _Spoken:_ Попробуйте каждое значение, проверьте каждое кросс-валидацией и оставьте лучшее. Здесь ка равно {kBest}.  
  _EN:_ Try each value, cross-validate each one, and keep the best. Here, k equals {kBest}.
- **s6.c11**: Но прежде всего отложите и заприте финальный тестовый набор. Используйте его только один раз, в самом конце.  
  _EN:_ Before any of this, lock away a final test set. Use it only once, at the very end.
- **s7.c12**: Если один класс редкий, используйте стратифицированные фолды, чтобы в каждом фолде была та же доля.  
  _EN:_ If one class is rare, use stratified folds, so each fold keeps the same mix.
- **s7.c13**: Для данных во времени никогда не перемешивайте. Обучайте на прошлом и проверяйте на будущем, иначе будет утечка.  
  _EN:_ For data over time, never shuffle. Train on the past and test on the future, or you'll leak, as we saw in data leakage.
  
  **Note:** "For data over time, never shuffle. Train on the past and test on the future, or there will be leakage."
- **s8.c14**: Цена — время: {folds} фолдов значит обучить {folds} моделей.  
  _EN:_ The cost is time: {folds} folds means training {folds} models.
- **s9.c15**: Итак: сдвигайте тестовый фолд, усредняйте оценки, настраивайте на фолдах и держите финальный тест взаперти.  
  _EN:_ Recap: rotate the test set, average the scores, tune on folds, and keep a final test set locked away.
- **s9.c16**: Подписывайтесь, чтобы увидеть машинное обучение наглядно.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

Russian:

> Не верьте одному удачному разбиению.
>
> Фитнес-клуб хочет предсказать, кто из клиентов продлит абонемент. Отложите случайную пятую часть для проверки модели, и вы получите оценку, но то, какую именно пятую часть вы отложили, важнее, чем кажется. В видео пять случайных разбиений тех же 200 клиентов дают от 73 % до 93 %.
>
> Кросс-валидация по k фолдам решает эту проблему:
> • разделите данные на 5 фолдов;
> • обучите на четырёх, проверьте на пятом и сдвигайте, пока каждый фолд не побывает тестом один раз;
> • сообщите среднее (здесь 85 %) и разброс (± 3 %).
>
> Так же выбирают и настройки: проверьте каждое k для метода k ближайших соседей кросс-валидацией и оставьте лучшее (здесь k = 25).
>
> Три практических правила:
> • прежде всего заприте финальный тестовый набор и используйте его один раз, в самом конце;
> • если один класс редкий, используйте стратифицированные фолды, чтобы в каждом фолде была та же доля;
> • для данных во времени никогда не перемешивайте: обучайте на прошлом, проверяйте на будущем.
>
> Цена: 5 фолдов — это 5 обученных моделей.
>
> Клиенты смоделированы для обучения; каждое число рассчитано и сверено со scikit-learn.
>
> #MachineLearning #DataScience #ОценкаМоделей #КроссВалидация #МашинноеОбучение

English:

> Don't trust one lucky split.
>
> A gym wants to predict which members will renew. Hold back a random fifth of them to test the model and you get a score, but which fifth you hold back matters more than you'd think. In the video, five random splits of the same 200 members score anywhere from 73% to 93%.
>
> k-fold cross-validation fixes this:
> • divide the data into 5 folds;
> • train on four, test on the fifth, and rotate until every fold has been the test set once;
> • report the average (85% here) and the spread (± 3%).
>
> It's also how you choose settings: cross-validate every k for k-nearest neighbours and keep the best (k = 25 here).
>
> Three rules of thumb:
> • lock away a final test set before any of this, and use it once, at the very end;
> • if one class is rare, use stratified folds so each fold keeps the same mix;
> • for data over time, never shuffle: train on the past, test on the future.
>
> The cost: 5 folds means training 5 models.
>
> The members are simulated for teaching; every number is computed and cross-checked against scikit-learn.
>
> #MachineLearning #DataScience #ModelEvaluation #CrossValidation #Apprenticeships
