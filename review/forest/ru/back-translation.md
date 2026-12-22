# Back-translation: Random forests (12r, Russian)

Each line: the Russian text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "вы". Random forest is "случайный лес", bootstrapping "бутстрэп", variance "дисперсия". Out-of-bag stays in Latin on screen and is spoken "аут-оф-бэг". Accuracy on the chart is "доля верных ответов", as in the precision and recall video.

Pointers to other videos in the series are dropped in the translation (no references to other videos). s2.c4 says "That's high variance: the tree overfits" in place of "the same problem we saw in overfitting".

- **lesson.title**: Случайный лес  
  _EN:_ Random forests
- **lesson.titleHighlight**: лес  
  _EN:_ forests
- **category**: Обучение с учителем  
  _EN:_ Supervised learning
- **thumb.title**: Почему много деревьев лучше одного  
  _EN:_ Why many trees beat one
- **thumb.highlight**: много деревьев  
  _EN:_ many trees
- **thumb.tagline**: Машинное обучение наглядно  
  _EN:_ Machine learning, visualised
- **obj.1**: Объяснить, почему у одного дерева решений высокая дисперсия.  
  _EN:_ Explain why a single decision tree has high variance.
- **obj.2**: Описать два источника случайности в случайном лесе: строки, выбранные бутстрэпом, и случайные признаки при каждом разбиении.  
  _EN:_ Describe the two sources of randomness in a random forest: bootstrapped rows and random features at each split.
- **obj.3**: Читать голосование леса и использовать оценку out-of-bag как бесплатную проверку.  
  _EN:_ Read a forest's vote, and use the out-of-bag score as a free check.
- **stage.hook**: Вопрос  
  _EN:_ The question
- **stage.definition**: Одно дерево  
  _EN:_ One tree
- **stage.principle**: Бутстрэп  
  _EN:_ Bootstrapping
- **stage.mechanism**: Случайные признаки  
  _EN:_ Random features
- **stage.configuration**: Лес  
  _EN:_ The forest
- **stage.limitations**: Компромисс  
  _EN:_ The trade-off
- **stage.summary**: Итоги  
  _EN:_ Recap
- **unit.wind**: км/ч  
  _EN:_ km/h
- **board.time**: ВЫЛЕТ  
  _EN:_ DEPARTS
- **board.wind**: ВЕТЕР  
  _EN:_ WIND
- **board.busy**: РЕЙСОВ/Ч  
  _EN:_ FLIGHTS/HR
- **board.status**: СТАТУС  
  _EN:_ STATUS
- **cls.ontime**: Вовремя  
  _EN:_ On time
- **cls.delayed**: Задержан  
  _EN:_ Delayed
- **tree.yes**: да  
  _EN:_ yes
- **tree.no**: нет  
  _EN:_ no
- **feat.hour**: Час  
  _EN:_ Hour
- **feat.wind**: Ветер  
  _EN:_ Wind
- **feat.busy**: Вылеты  
  _EN:_ Departures
- **hud.sample**: БУТСТРЭП-ВЫБОРКА  
  _EN:_ BOOTSTRAP SAMPLE
- **hud.tree**: ОДНО ДЕРЕВО  
  _EN:_ ONE TREE
- **hud.forest**: ЛЕС  
  _EN:_ FOREST
- **hud.oob**: OUT-OF-BAG  
  _EN:_ OUT-OF-BAG
- **hud.test**: ТЕСТ  
  _EN:_ TEST
- **bags.all**: РЕЙСЫ  
  _EN:_ FLIGHTS
- **bags.bag**: ВЫБОРКА  
  _EN:_ BAG
- **bags.out**: НЕ ВОШЛИ  
  _EN:_ LEFT OUT
- **bags.test**: → ТЕСТОВЫЕ СТРОКИ  
  _EN:_ → TEST ROWS
- **eq.bag**: 12 извлечений с возвращением  
  _EN:_ 12 draws, with replacement
- **eq.picks**: Каждое разбиение пробует только 2 признака из 3  
  _EN:_ Each split may try only 2 of the 3 features
- **eq.average**: Нужно число? Усредните деревья  
  _EN:_ Predicting a number? Average the trees
- **picks.split**: РАЗБИЕНИЕ  
  _EN:_ SPLIT
- **vote.flight**: НОВЫЙ РЕЙС · 20:00 · ВЕТЕР 16 км/ч · 36 ВЫЛЕТОВ/Ч  
  _EN:_ NEW FLIGHT · 20:00 · WIND 16 km/h · 36 DEPARTURES/HR
- **line.tree**: Одно дерево  
  _EN:_ One tree
- **line.forest**: Лес  
  _EN:_ Forest
- **axis.trees**: Число деревьев  
  _EN:_ Number of trees
- **axis.acc**: Доля верных ответов на новых рейсах  
  _EN:_ Accuracy on new flights
- **card.tree.title**: Одно дерево  
  _EN:_ One tree
- **card.tree.tag**: ПОНЯТНОЕ  
  _EN:_ READABLE
- **card.tree.body**: Вопросы можно
пройти вручную
Быстро работает  
  _EN:_ Follow the questions
by hand
Fast to run
- **card.forest.title**: Лес  
  _EN:_ A forest
- **card.forest.tag**: ТОЧНЫЙ  
  _EN:_ ACCURATE
- **card.forest.body**: 100 деревьев объяснять
Работает медленнее
Нужно больше памяти  
  _EN:_ 100 trees to explain
Slower to run
More memory
- **s2.label**: Одно дерево  
  _EN:_ One tree
- **s2.title**: Другие данные — другое дерево  
  _EN:_ Change the data, change the tree
- **s2.highlight**: другое дерево  
  _EN:_ change the tree
- **s3.label**: Бутстрэп  
  _EN:_ Bootstrapping
- **s3.title**: Много слегка разных наборов  
  _EN:_ Many slightly different datasets
- **s3.highlight**: разных  
  _EN:_ different
- **s4.label**: Случайные признаки  
  _EN:_ Random features
- **s4.title**: Вторая доза случайности  
  _EN:_ A second dose of randomness
- **s4.highlight**: случайности  
  _EN:_ randomness
- **s5.label**: Голосование  
  _EN:_ The vote
- **s5.title**: Каждое дерево голосует  
  _EN:_ Every tree votes
- **s5.highlight**: голосует  
  _EN:_ votes
- **s6.label**: Почему работает  
  _EN:_ Why it works
- **s6.title**: Ошибки гасят друг друга  
  _EN:_ Mistakes cancel out
- **s6.highlight**: гасят друг друга  
  _EN:_ cancel out
- **s7.label**: Бесплатная проверка  
  _EN:_ A free check
- **s7.title**: Тест на невошедших строках  
  _EN:_ Test on the rows left out
- **s7.highlight**: невошедших  
  _EN:_ left out
- **s8.label**: Компромисс  
  _EN:_ The trade-off
- **s8.title**: Точность или объяснимость  
  _EN:_ Accuracy vs explanation
- **s8.highlight**: объяснимость  
  _EN:_ explanation
- **s9.label**: Итоги  
  _EN:_ Recap
- **s9.title**: Случайный лес коротко  
  _EN:_ Random forests in short
- **s9.highlight**: коротко  
  _EN:_ in short
- **s9.i1**: Одно глубокое дерево хрупкое: высокая дисперсия  
  _EN:_ One deep tree is fragile: high variance
- **s9.i2**: Каждое дерево получает бутстрэп-выборку строк  
  _EN:_ Each tree gets a bootstrap sample of the rows
- **s9.i3**: Каждое разбиение пробует несколько случайных признаков  
  _EN:_ Each split tries a random few features
- **s9.i4**: Деревья голосуют; оценка out-of-bag их проверяет  
  _EN:_ Many trees vote; the out-of-bag score checks them
- **s1.c1**: Вот {n} рейсов: час вылета, скорость ветра, загруженность аэропорта и то, задержан ли рейс.  
  _EN:_ Here are {n} flights, with the hour they left, the wind speed and how busy the airport was, and whether each one was delayed.
- **s1.c2**: Можно ли предсказать, какие рейсы задержатся?  
  _EN:_ Can we predict which flights will be late?
- **s2.c3**: Дерево решений — хорошее начало, но оно хрупкое. Слегка измените данные, и дерево может получиться совсем другим.  
  _EN:_ A decision tree is a good start, but it's fragile. Change the data a little, and you can get a very different tree.
- **s2.c4**: Это высокая дисперсия: дерево переобучается.  
  _EN:_ That's high variance, the same problem we saw in overfitting.
  
  **Note:** "That's high variance: the tree overfits."
- **s3.c5**: Случайный лес выращивает много деревьев, каждое на своей случайной выборке строк, взятой с возвращением.  
  _EN:_ A random forest grows many trees, each on a different random sample of the rows, drawn with replacement.
- **s3.c6**: Это называется бутстрэп. Каждая выборка не включает примерно треть строк.  
  _EN:_ This is called bootstrapping. Each sample leaves out about a third of the rows.
- **s4.c7**: Есть и вторая доза случайности. При каждом разбиении дерево может выбирать только из нескольких случайных признаков.  
  _EN:_ There's a second dose of randomness. At each split, a tree may only choose from a random few of the features.
- **s4.c8**: Так не все деревья опираются на один и тот же сильный признак, и они расходятся во мнениях с пользой.  
  _EN:_ That stops every tree from relying on the same strong feature, so the trees disagree in useful ways.
- **s5.c9**: Для прогноза каждое дерево голосует. {votesDelayed} деревьев из {nTrees} говорят, что рейс задержится, значит, лес говорит: задержится.  
  _EN:_ To predict, every tree votes. {votesDelayed} of {nTrees} trees say this flight will be delayed, so the forest says delayed.
- **s5.c10**: Для чисел лес вместо этого усредняет деревья.  
  _EN:_ For numbers, it averages the trees instead.
- **s6.c11**: Каждое дерево ошибается по-своему, и усреднение гасит многие ошибки. Одно дерево верно предсказывает {accTree} новых рейсов. Лес — {accForest}.  
  _EN:_ Each tree makes its own mistakes, and averaging cancels many of them out. One tree gets {accTree} of new flights right. The forest gets {accForest}.
- **s6.c12**: Больше деревьев не ведёт к переобучению. Точность просто выходит на плато.  
  _EN:_ Adding more trees doesn't cause overfitting. The accuracy just levels off.
- **s7.c13**: Строки, которых дерево не видело, дают бесплатную тестовую оценку — оценку out-of-bag. Здесь это {oobAcc}, близко к настоящей тестовой оценке.  
  _Spoken:_ Строки, которых дерево не видело, дают бесплатную тестовую оценку — оценку аут-оф-бэг. Здесь это {oobAcc}, близко к настоящей тестовой оценке.  
  _EN:_ The rows each tree never saw give a free test score, called the out-of-bag estimate. Here it's {oobAcc}, close to the real test score.
- **s8.c14**: Цена: вы теряете одно понятное дерево. Лес сложнее объяснить, и он работает медленнее.  
  _EN:_ The cost: you lose the single readable tree. A forest is harder to explain, and slower to run.
- **s9.c15**: Итак: случайные строки, случайные признаки, много деревьев, одно голосование.  
  _EN:_ Recap: random rows, random features, many trees, one vote.
- **s9.c16**: Подписывайтесь, чтобы увидеть машинное обучение наглядно.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

Russian:

> Почему много деревьев лучше одного.
>
> Одно дерево решений хрупкое: слегка пересэмплируйте те же рейсы, и дерево может получиться совсем другим. В видео три бутстрэп-выборки из тех же 300 рейсов дают три дерева, и каждое задаёт свой первый вопрос (ветер, час вылета, загруженность аэропорта). Это высокая дисперсия.
>
> Случайный лес превращает эту слабость в силу:
> • каждое дерево растёт на бутстрэп-выборке строк (с возвращением, поэтому примерно треть строк в неё не попадает);
> • при каждом разбиении дерево пробует только несколько случайных признаков;
> • каждое дерево голосует, и побеждает большинство (для чисел ответы деревьев усредняются).
>
> На 3000 новых рейсов одно полностью выращенное дерево даёт 76 % верных ответов, лес из 100 деревьев — 82 %. Больше деревьев не ведёт к переобучению: точность выходит на плато. А строки, которых дерево не видело, дают бесплатную проверку — оценку out-of-bag: здесь 80 %.
>
> Цена: нет одного понятного дерева, и прогнозы медленнее.
>
> Рейсы смоделированы для обучения; каждое число рассчитано в scikit-learn.
>
> #MachineLearning #DataScience #RandomForest #МашинноеОбучение #ОбучениеСУчителем

English:

> Why many trees beat one.
>
> A single decision tree is fragile: resample the same flights a little and you can get a completely different tree. In the video, three bootstrap samples of the same 300 flights give three trees that each ask a different first question (wind, hour of day, how busy the airport is). That's high variance.
>
> A random forest turns that weakness into a strength:
> • each tree is grown on a bootstrap sample of the rows (drawn with replacement, so about a third are left out);
> • at each split, a tree may only try a random few of the features;
> • every tree votes, and the majority wins (or the trees' answers are averaged for numbers).
>
> On 3,000 new flights, one fully grown tree gets 76% right; a forest of 100 trees gets 82%. Adding trees doesn't overfit: accuracy just levels off. And the rows each tree never saw give a free check, the out-of-bag score: 80% here.
>
> The cost: no single readable tree, and slower predictions.
>
> The flights are simulated for teaching; every number is computed with scikit-learn.
>
> #MachineLearning #DataScience #RandomForest #SupervisedLearning #Apprenticeships
