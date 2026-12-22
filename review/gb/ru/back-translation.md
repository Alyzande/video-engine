# Back-translation: Gradient boosting (15r, Russian)

Each line: the Russian text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "вы". Gradient boosting is "градиентный бустинг", learning rate "скорость обучения", early stopping "ранняя остановка". kWh is written "кВт·ч".

No references to other videos in this lesson. XGBoost and LightGBM are spoken "экс-джи-буст" and "лайт-джи-би-эм"; captions keep the Latin names.

- **lesson.title**: Градиентный бустинг  
  _EN:_ Gradient boosting
- **lesson.titleHighlight**: бустинг  
  _EN:_ boosting
- **category**: Обучение с учителем  
  _EN:_ Supervised learning
- **thumb.title**: Каждое дерево исправляет ошибки предыдущего  
  _EN:_ Each tree fixes the last one's mistakes
- **thumb.highlight**: ошибки  
  _EN:_ mistakes
- **thumb.tagline**: Машинное обучение наглядно  
  _EN:_ Machine learning, visualised
- **obj.1**: Описать бустинг как последовательность маленьких деревьев, каждое из которых подстраивается под ошибки предыдущих.  
  _EN:_ Describe boosting as a sequence of small trees, each fitted to the errors left by the ones before.
- **obj.2**: Объяснить скорость обучения и почему маленькие шаги помогают.  
  _EN:_ Explain the learning rate and why small steps help.
- **obj.3**: Использовать ошибку на валидации и раннюю остановку, чтобы выбрать число деревьев.  
  _EN:_ Use validation error and early stopping to choose the number of trees.
- **stage.hook**: Вопрос  
  _EN:_ The question
- **stage.definition**: Начать с простого  
  _EN:_ Start simple
- **stage.principle**: Дерево для ошибок  
  _EN:_ A tree for the errors
- **stage.mechanism**: Добавить немного  
  _EN:_ Add a little
- **stage.limitations**: Когда остановиться  
  _EN:_ When to stop
- **stage.application**: Бустинг или лес  
  _EN:_ Boosting vs a forest
- **stage.configuration**: На практике  
  _EN:_ In practice
- **stage.summary**: Итоги  
  _EN:_ Recap
- **axis.temp**: ТЕМПЕРАТУРА НА УЛИЦЕ (°C)  
  _EN:_ OUTSIDE TEMPERATURE (°C)
- **axis.kwh**: кВт·ч / ДЕНЬ  
  _EN:_ kWh / DAY
- **axis.errors**: ОШИБКИ  
  _EN:_ ERRORS
- **axis.tree**: СЛЕДУЮЩЕЕ ДЕРЕВО  
  _EN:_ NEXT TREE
- **axis.ghost**: ДЕРЕВО ЦЕЛИКОМ  
  _EN:_ WHOLE TREE ADDED
- **axis.trees**: ЧИСЛО ДЕРЕВЬЕВ  
  _EN:_ NUMBER OF TREES
- **axis.err**: СРЕДНЯЯ ОШИБКА (кВт·ч)  
  _EN:_ AVERAGE ERROR (kWh)
- **hud.days**: ДНЕЙ  
  _EN:_ DAYS
- **hud.average**: СРЕДНЕЕ кВт·ч  
  _EN:_ AVERAGE kWh
- **hud.trainErr**: СР. ОШИБКА кВт·ч  
  _EN:_ AVG ERROR kWh
- **hud.lr**: СКОРОСТЬ ОБУЧЕНИЯ  
  _EN:_ LEARNING RATE
- **hud.trees**: ДЕРЕВЬЕВ  
  _EN:_ TREES
- **hud.best**: ОПТИМУМ ДЕРЕВЬЕВ  
  _EN:_ BEST NO. OF TREES
- **eq.new**: новый прогноз  
  _EN:_ new prediction
- **eq.old**: старый  
  _EN:_ old
- **eq.tree**: дерево  
  _EN:_ tree
- **eq.lr**: 0,1  
  _EN:_ 0.1
- **line.train**: Дни обучения  
  _EN:_ Training days
- **line.val**: Новые дни (валидация)  
  _EN:_ New days (validation)
- **line.best**: Стоп здесь  
  _EN:_ Stop here
- **ens.forest**: СЛУЧАЙНЫЙ ЛЕС  
  _EN:_ RANDOM FOREST
- **ens.forestNote**: Независимые деревья рядом  
  _EN:_ Independent trees, side by side
- **ens.boost**: ГРАДИЕНТНЫЙ БУСТИНГ  
  _EN:_ GRADIENT BOOSTING
- **ens.boostNote**: Маленькие деревья цепочкой  
  _EN:_ Small trees in a chain
- **ens.average**: СРЕДНЕЕ  
  _EN:_ AVERAGE
- **ens.plus**: исправляет  
  _EN:_ fixes
- **card.tools.title**: Популярные библиотеки  
  _EN:_ Popular libraries
- **card.tools.tag**: ИНСТРУМЕНТЫ  
  _EN:_ TOOLS
- **card.tools.body**: XGBoost
LightGBM
CatBoost  
  _EN:_ XGBoost
LightGBM
CatBoost
- **card.use.title**: Где он силён  
  _EN:_ Where it shines
- **card.use.tag**: ТАБЛИЧНЫЕ ДАННЫЕ  
  _EN:_ TABLES OF DATA
- **card.use.body**: Цены, риски,
спрос, отток  
  _EN:_ Prices, risk,
demand, churn
- **s1.label**: Вопрос  
  _EN:_ The question
- **s1.title**: Градиентный бустинг  
  _EN:_ Gradient boosting
- **s1.highlight**: бустинг  
  _EN:_ boosting
- **s1.c1**: Вот суточное потребление электричества в одном доме за {n} дней в зависимости от температуры на улице.  
  _EN:_ Here's a household's daily electricity use over {n} days, against the outside temperature.
- **s1.c2**: Можно ли предсказать завтрашнее потребление по прогнозу погоды?  
  _EN:_ Can we predict tomorrow's use from the weather forecast?
- **s2.label**: Начать с простого  
  _EN:_ Start simple
- **s2.title**: Начните со среднего  
  _EN:_ Start with the average
- **s2.highlight**: среднего  
  _EN:_ average
- **s2.c3**: Градиентный бустинг начинает с самой простой догадки: среднего, {mean} киловатт-часа, каждый день.  
  _EN:_ Gradient boosting starts with the simplest guess: the average, {mean} kilowatt-hours, every day.
- **s2.c4**: Затем он смотрит на ошибки: насколько каждый день отличается от этой догадки.  
  _EN:_ Then it looks at the errors: how far each day is from that guess.
- **s3.label**: Дерево для ошибок  
  _EN:_ A tree for the errors
- **s3.title**: Обучите дерево на ошибках  
  _EN:_ Fit a tree to the errors
- **s3.highlight**: ошибках  
  _EN:_ errors
- **s3.c5**: Следующая модель — маленькое дерево решений, обученное предсказывать эти ошибки.  
  _EN:_ The next model is a small decision tree, trained to predict those errors.
- **s3.c6**: Оно узнаёт, например, что в холодные дни расход выше среднего.  
  _EN:_ It learns, for example, that cold days use more than the average.
- **s4.label**: Добавить немного  
  _EN:_ Add a little
- **s4.title**: Добавьте его понемногу  
  _EN:_ Add a little of it
- **s4.highlight**: понемногу  
  _EN:_ a little
- **s4.c7**: Мы добавляем к прогнозу лишь небольшую часть ответа этого дерева. Здесь это {learningRate}. Эта доля называется скоростью обучения.  
  _EN:_ We add a small part of that tree's answer to the prediction. Here it's {learningRate}. This fraction is called the learning rate.
- **s4.c8**: Маленькие шаги надёжнее: ни одно дерево не начинает доминировать.  
  _EN:_ Small steps are safer: no single tree gets to dominate.
- **s5.label**: Повторить  
  _EN:_ Repeat
- **s5.title**: И повторите  
  _EN:_ Then repeat
- **s5.highlight**: повторите  
  _EN:_ repeat
- **s5.c9**: Затем повторяем. Каждое новое дерево учится на оставшихся ошибках, и кривая подходит всё лучше и лучше.  
  _EN:_ Then repeat. Each new tree learns the errors that are left, and the curve fits better and better.
- **s5.c10**: После {nTrees} деревьев средняя ошибка падает с {errStart} до {errEnd} киловатт-часа.  
  _EN:_ After {nTrees} trees, the average error falls from {errStart} to {errEnd} kilowatt-hours.
- **s6.label**: Когда остановиться  
  _EN:_ When to stop
- **s6.title**: Вовремя остановитесь  
  _EN:_ Know when to stop
- **s6.highlight**: остановитесь  
  _EN:_ stop
- **s6.c11**: Если продолжать слишком долго, модель начнёт подстраиваться под шум. Это переобучение.  
  _EN:_ Keep going too long and it starts fitting noise. That's overfitting.
- **s6.c12**: Поэтому мы следим за ошибкой на валидационных данных и останавливаемся, когда она перестаёт улучшаться. Это называется ранней остановкой.  
  _EN:_ So we watch the error on validation data, and stop when it stops improving. This is called early stopping.
- **s7.label**: Бустинг или лес  
  _EN:_ Boosting vs a forest
- **s7.title**: Рядом или цепочкой  
  _EN:_ Side by side, or in a chain
- **s7.highlight**: цепочкой  
  _EN:_ in a chain
- **s7.c13**: Случайный лес выращивает деревья независимо и усредняет их. Бустинг выращивает их одно за другим, и каждое исправляет ошибки предыдущего.  
  _EN:_ A random forest grows its trees independently and averages them. Boosting grows them one after another, each fixing the last one's mistakes.
- **s8.label**: На практике  
  _EN:_ In practice
- **s8.title**: Градиентный бустинг на практике  
  _EN:_ Gradient boosting in practice
- **s8.highlight**: на практике  
  _EN:_ in practice
- **s8.c14**: Библиотеки вроде XGBoost и LightGBM делают его быстрым, и на табличных данных это часто самая сильная модель.  
  _Spoken:_ Библиотеки вроде экс-джи-буст и лайт-джи-би-эм делают его быстрым, и на табличных данных это часто самая сильная модель.  
  _EN:_ Libraries like XGBoost and LightGBM make it fast, and it's often the strongest model for tables of data.
- **s9.label**: Итоги  
  _EN:_ Recap
- **s9.title**: Градиентный бустинг коротко  
  _EN:_ Gradient boosting in short
- **s9.highlight**: коротко  
  _EN:_ in short
- **s9.i1**: Начните со среднего  
  _EN:_ Start with the average
- **s9.i2**: Обучите маленькое дерево на ошибках  
  _EN:_ Fit a small tree to the errors
- **s9.i3**: Добавьте его понемногу (скорость обучения)  
  _EN:_ Add a little of it (learning rate)
- **s9.i4**: Повторите  
  _EN:_ Repeat
- **s9.i5**: Остановитесь до переобучения  
  _EN:_ Stop before it overfits
- **s9.c15**: Итак: начните со среднего, обучите маленькое дерево на ошибках, добавьте его понемногу, повторите и остановитесь до переобучения.  
  _EN:_ Recap: start with the average, fit a small tree to the errors, add a little of it, repeat, and stop before it overfits.
- **s9.c16**: Подписывайтесь, чтобы увидеть машинное обучение наглядно.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

Russian:

> Каждое дерево исправляет ошибки предыдущего.
>
> Это градиентный бустинг в одной фразе. Здесь он предсказывает суточное потребление электричества в доме по температуре на улице:
>
> → Начните со среднего: 11,0 кВт·ч каждый день
> → Обучите маленькое дерево решений на ошибках, а не на потреблении
> → Добавьте небольшую часть ответа этого дерева (скорость обучения, здесь 0,1)
> → Повторите: каждое новое дерево учится на оставшихся ошибках
> → Следите за ошибкой на валидационных данных и остановитесь, когда она перестанет улучшаться (ранняя остановка)
>
> После 28 деревьев средняя ошибка на обучении падает с 2,2 до 0,7 кВт·ч. Если продолжить до 300, ошибка на обучении падает дальше, но ошибка на новых днях снова растёт. Это переобучение.
>
> Случайный лес выращивает деревья рядом и усредняет их. Бустинг выращивает их цепочкой, и каждое исправляет предыдущее. Библиотеки вроде XGBoost, LightGBM и CatBoost делают его быстрым, и на табличных данных это часто самая сильная модель.
>
> Данные иллюстративные. Построено с GradientBoostingRegressor из scikit-learn.
>
> #MachineLearning #DataScience #ГрадиентныйБустинг #XGBoost #МашинноеОбучение

English:

> Each tree fixes the last one's mistakes.
>
> That's gradient boosting in one line. Here it predicts a household's daily electricity use from the outside temperature:
>
> → Start with the average, 11.0 kWh, every day
> → Fit a small decision tree to the errors, not to the usage
> → Add a little of that tree's answer (the learning rate, here 0.1)
> → Repeat: each new tree learns the errors that are left
> → Watch the error on validation data and stop when it stops improving (early stopping)
>
> After 28 trees the average training error falls from 2.2 to 0.7 kWh. Keep going to 300 and the training error keeps falling, but the error on new days rises again. That's overfitting.
>
> A random forest grows its trees side by side and averages them. Boosting grows them in a chain, each one correcting the last. Libraries like XGBoost, LightGBM and CatBoost make it fast, and it's often the strongest model for tables of data.
>
> Illustrative data. Built with scikit-learn's GradientBoostingRegressor.
>
> #MachineLearning #DataScience #GradientBoosting #XGBoost #MLEngineering #Apprenticeship
