# Back-translation: Overfitting and the bias–variance trade-off (10r, Russian)

Each line: the Russian text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "вы". Overfitting is "переобучение", underfitting "недообучение", bias "смещение", variance "дисперсия". The letter U is spoken "у".

- **lesson.title**: Переобучение и компромисс смещения и дисперсии  
  _EN:_ Overfitting and the bias–variance trade-off
- **lesson.titleHighlight**: Переобучение  
  _EN:_ Overfitting
- **category**: Оценка моделей  
  _EN:_ Model evaluation
- **thumb.title**: Слишком просто, слишком умно, в самый раз  
  _EN:_ Too simple, too clever, just right
- **thumb.highlight**: слишком умно  
  _EN:_ too clever
- **thumb.tagline**: Машинное обучение наглядно  
  _EN:_ Machine learning, visualised
- **obj.1**: Распознавать недообучение (высокое смещение) и переобучение (высокую дисперсию).  
  _EN:_ Recognise underfitting (high bias) and overfitting (high variance).
- **obj.2**: Выбирать модель по ошибке на валидации в зависимости от сложности.  
  _EN:_ Use validation error against model complexity to choose a model.
- **obj.3**: Знать обычные средства против каждого, включая больше данных.  
  _EN:_ Know the usual fixes for each, including more data.
- **stage.hook**: Вопрос  
  _EN:_ The question
- **stage.definition**: Слишком просто  
  _EN:_ Too simple
- **stage.principle**: Слишком умно  
  _EN:_ Too clever
- **stage.mechanism**: В самый раз  
  _EN:_ Just right
- **stage.configuration**: U-кривая  
  _EN:_ The U-curve
- **stage.limitations**: Смещение и дисперсия  
  _EN:_ Bias and variance
- **stage.application**: Что делать  
  _EN:_ Fixes
- **stage.summary**: Итоги  
  _EN:_ Recap
- **axis.temp**: Температура (°C)  
  _EN:_ Temperature (°C)
- **axis.tempShort**: °C  
  _EN:_ °C
- **axis.sales**: Продано порций мороженого  
  _EN:_ Ice creams sold
  
  **Note:** "Portions of ice cream sold."
- **axis.salesShort**: Продано  
  _EN:_ Sold
- **axis.degree**: Сложность модели (степень многочлена)  
  _EN:_ Model complexity (polynomial degree)
- **axis.error**: Ошибка (порции)  
  _EN:_ Error (cones)
- **lbl.train**: Обучающие дни  
  _EN:_ Training days
- **lbl.new**: Новые дни  
  _EN:_ New days
- **lbl.big**: 150 обучающих дней  
  _EN:_ 150 training days
- **line.train**: Обучение  
  _EN:_ Training
- **line.new**: Новые дни  
  _EN:_ New days
- **hud.train**: ОШИБКА ОБУЧЕНИЯ  
  _EN:_ TRAIN ERROR
- **hud.new**: ОШИБКА НОВЫХ ДНЕЙ  
  _EN:_ NEW-DAY ERROR
- **hud.best**: ЛУЧШАЯ СТЕПЕНЬ  
  _EN:_ BEST DEGREE
- **hud.simple**: ПРЯМАЯ ×5  
  _EN:_ STRAIGHT LINE ×5
- **hud.flex**: ГИБКАЯ ×5  
  _EN:_ FLEXIBLE ×5
- **hud.degree**: СТЕПЕНЬ  
  _EN:_ DEGREE
- **card.over.title**: Переобучение  
  _EN:_ Overfitting
- **card.over.tag**: ВЫСОКАЯ ДИСПЕРСИЯ  
  _EN:_ HIGH VARIANCE
- **card.over.body**: Больше данных / Модель попроще / Регуляризация  
  _EN:_ More data
A simpler model
Regularisation
- **card.under.title**: Недообучение  
  _EN:_ Underfitting
- **card.under.tag**: ВЫСОКОЕ СМЕЩЕНИЕ  
  _EN:_ HIGH BIAS
- **card.under.body**: Модель погибче / Признаки получше  
  _EN:_ A more flexible model
Better features
- **s2.label**: Слишком просто  
  _EN:_ Too simple
- **s2.title**: Слишком просто: недообучение  
  _EN:_ Too simple: underfitting
- **s2.highlight**: недообучение  
  _EN:_ underfitting
- **s3.label**: Слишком умно  
  _EN:_ Too clever
- **s3.title**: Слишком умно: переобучение  
  _EN:_ Too clever: overfitting
- **s3.highlight**: переобучение  
  _EN:_ overfitting
- **s4.label**: В самый раз  
  _EN:_ Just right
- **s4.title**: В самый раз  
  _EN:_ Just right
- **s4.highlight**: самый раз  
  _EN:_ right
- **s5.label**: U-кривая  
  _EN:_ The U-curve
- **s5.title**: Найдите дно буквы U  
  _EN:_ Find the bottom of the U
- **s5.highlight**: дно буквы U  
  _EN:_ bottom of the U
- **s6.label**: Смещение и дисперсия  
  _EN:_ Bias and variance
- **s6.title**: Шатается или ошибается?  
  _EN:_ Wobbly or wrong?
- **s6.highlight**: Шатается  
  _EN:_ Wobbly
- **s7.label**: Что делать  
  _EN:_ Fixes
- **s7.title**: Как исправить каждое  
  _EN:_ How to fix each
- **s7.highlight**: исправить  
  _EN:_ fix
- **s8.label**: Больше данных  
  _EN:_ More data
- **s8.title**: Больше данных — спокойнее  
  _EN:_ More data calms it down
- **s8.highlight**: Больше данных  
  _EN:_ More data
- **s9.label**: Итоги  
  _EN:_ Recap
- **s9.title**: Компромисс коротко  
  _EN:_ The trade-off in short
- **s9.highlight**: коротко  
  _EN:_ in short
- **s9.i1**: Слишком просто: высокое смещение, упускает закономерность  
  _EN:_ Too simple: high bias, misses the pattern
- **s9.i2**: Слишком гибко: высокая дисперсия, гонится за шумом  
  _EN:_ Too flexible: high variance, chases the noise
- **s9.i3**: Выбирайте сложность по ошибке на валидации  
  _EN:_ Choose complexity by validation error
- **s9.i4**: Больше данных усмиряет гибкие модели  
  _EN:_ More data tames flexible models
- **s1.c1**: Кафе каждый день записывает продажи мороженого и температуру.  
  _EN:_ A café records its ice-cream sales and the temperature each day.
- **s1.c2**: Насколько сложной должна быть модель этих данных?  
  _EN:_ How complex should a model of this be?
- **s2.c3**: Прямая слишком проста. Она упускает изгиб и на обучающих днях, и на новых.  
  _EN:_ A straight line is too simple. It misses the bend, on the training days and on new days alike.
- **s2.c4**: Это недообучение, его ещё называют высоким смещением.  
  _EN:_ That's underfitting, also called high bias.
- **s3.c5**: Очень гибкая кривая проходит почти через каждую обучающую точку. Она гонится за шумом.  
  _EN:_ A very flexible curve gets close to every training point. It's chasing the noise.
- **s3.c6**: На новых днях она работает хуже. Это переобучение, его ещё называют высокой дисперсией.  
  _EN:_ On new days it does worse. That's overfitting, also called high variance.
- **s4.c7**: Между ними модель улавливает закономерность и не обращает внимания на шум.  
  _EN:_ In between, a model captures the pattern and ignores the noise.
- **s5.c8**: Чем сложнее модель, тем ниже её ошибка на обучении.  
  _EN:_ As a model gets more complex, its training error keeps falling.
- **s5.c9**: Но ошибка на новых днях сначала падает, а потом снова растёт. Лучшая модель — на дне буквы U.  
  _Spoken:_ Но ошибка на новых днях сначала падает, а потом снова растёт. Лучшая модель — на дне буквы у.  
  _EN:_ But error on new days falls, then rises again. The best model sits at the bottom of the U.
  
  **Note:** Caption keeps "U"; spoken "у".
- **s6.c10**: Дисперсия — это когда модель сильно меняется от выборки к выборке. Подгоните гибкую кривую заново на новых днях, и её мотает из стороны в сторону.  
  _EN:_ Variance means the model changes a lot with the sample. Refit the flexible curve on new days, and it swings about.
- **s6.c11**: Прямая почти не двигается, но каждый раз ошибается одинаково. Это смещение.  
  _EN:_ The straight line barely moves, but it's wrong in the same way every time. That's bias.
- **s7.c12**: Против переобучения: больше данных, модель попроще или регуляризация, которая штрафует слишком крутые кривые.  
  _EN:_ To fix overfitting: get more data, use a simpler model, or add regularisation, which penalises extreme curves.
- **s7.c13**: Против недообучения: модель погибче или признаки получше.  
  _EN:_ To fix underfitting: use a more flexible model, or give it better features.
- **s8.c14**: С {nBig} днями вместо {nSmall} даже гибкая кривая успокаивается.  
  _EN:_ With {nBig} days instead of {nSmall}, even the flexible curve calms down.
- **s9.c15**: Итак: слишком просто — это смещение, слишком гибко — дисперсия, а ошибка на новых данных показывает, где баланс.  
  _EN:_ Recap: too simple means bias, too flexible means variance, and error on new data shows you where the balance lies.
- **s9.c16**: Подписывайтесь, чтобы увидеть машинное обучение наглядно.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

Russian:

> Слишком просто, слишком умно, в самый раз.
>
> Продажи мороженого в кафе растут с температурой, а в жару быстрее. Подгоните прямую, и она упустит изгиб: ошибка остаётся высокой и на обучающих днях, и на новых (недообучение, высокое смещение). Подгоните очень гибкую кривую, и она прильнёт ко всем 15 обучающим дням, но на новых днях сработает хуже (переобучение, высокая дисперсия).
>
> Постройте ошибку в зависимости от сложности модели: ошибка на обучении всё время падает, а ошибка на новых днях сначала падает, потом растёт. Лучшая модель — на дне этой буквы U. Здесь побеждает плавная кривая (степень 2).
>
> Что делать: против переобучения — больше данных, модель попроще или регуляризация; против недообучения — модель погибче или признаки получше. Со 150 днями вместо 15 даже гибкая кривая успокаивается.
>
> Данные кафе смоделированы для обучения; каждая ошибка рассчитана и сверена со scikit-learn.
>
> #MachineLearning #DataScience #Переобучение #МашинноеОбучение #СмещениеИДисперсия

English:

> Too simple, too clever, just right.
>
> A café's ice-cream sales rise with temperature, faster on hot days. Fit a straight line and it misses the bend: error stays high on the training days and on new days (underfitting, high bias). Fit a very flexible curve and it hugs all 15 training days, then does worse on new days (overfitting, high variance).
>
> Plot error against model complexity and training error keeps falling, while error on new days falls, then rises: the best model sits at the bottom of that U. Here, a gentle curve (degree 2) wins.
>
> Fixes: for overfitting, more data, a simpler model or regularisation; for underfitting, a more flexible model or better features. With 150 days instead of 15, even the flexible curve calms down.
>
> The café data is simulated for teaching; every error is computed and cross-checked against scikit-learn.
>
> #MachineLearning #DataScience #Overfitting #BiasVariance #Apprenticeships
