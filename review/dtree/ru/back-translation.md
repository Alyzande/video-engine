# Back-translation: Decision Trees (5r, Russian)

Each line: the Russian text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "вы". Overfitting is "переобучение"; Gini impurity "неоднородность Джини".

The English line "Forests fix that, in another video" is translated without "in another video" (no references to other videos).

- **lesson.title**: Деревья решений  
  _EN:_ Decision Trees
- **lesson.titleHighlight**: Деревья  
  _EN:_ Trees
- **category**: Обучение с учителем  
  _EN:_ Supervised learning
- **thumb.title**: Как решает дерево решений  
  _EN:_ How a decision tree decides
- **thumb.highlight**: дерево решений  
  _EN:_ decision tree
- **thumb.tagline**: Машинное обучение наглядно  
  _EN:_ Machine learning, visualised
- **obj.1**: Объяснить, как дерево выбирает разбиение, снижая неоднородность Джини.  
  _EN:_ Explain how a tree chooses a split by reducing Gini impurity.
- **obj.2**: Читать правила дерева и области, которые они вырезают.  
  _EN:_ Read a tree's rules and the regions they carve out.
- **obj.3**: Распознавать переобучение глубоких деревьев и ограничивать его глубиной или размером листа.  
  _EN:_ Recognise overfitting in deep trees and control it with depth or leaf size.
- **stage.hook**: Вопрос  
  _EN:_ The question
- **stage.definition**: Идея  
  _EN:_ The idea
- **stage.principle**: Мера чистоты  
  _EN:_ Measuring purity
- **stage.mechanism**: Как это работает  
  _EN:_ How it works
- **stage.configuration**: Настройка  
  _EN:_ Tuning
- **stage.application**: Прогноз  
  _EN:_ Predicting
- **stage.limitations**: Ограничения  
  _EN:_ Limitations
- **stage.summary**: Итоги  
  _EN:_ Recap
- **hud.deliveries**: ДОСТАВКИ  
  _EN:_ DELIVERIES
- **hud.late**: С ОПОЗДАНИЕМ  
  _EN:_ LATE
- **hud.gini**: ДЖИНИ  
  _EN:_ GINI
- **hud.before**: ДЖИНИ ДО  
  _EN:_ GINI BEFORE
- **hud.train**: ОБУЧЕНИЕ  
  _EN:_ TRAINING
- **hud.test**: НОВЫЕ ДАННЫЕ  
  _EN:_ NEW DATA
- **hud.bestDepth**: ЛУЧШАЯ ГЛУБИНА  
  _EN:_ BEST DEPTH
- **axis.km**: Длина маршрута (км)  
  _EN:_ Route distance (km)
- **axis.stops**: Остановки на маршруте  
  _EN:_ Stops on the route
- **axis.depth**: Глубина дерева  
  _EN:_ Tree depth
- **axis.accuracy**: Доля верных  
  _EN:_ Accuracy
  
  **Note:** "Share correct" (accuracy).
- **feat.km**: Длина  
  _EN:_ Distance
- **feat.stops**: Остановки  
  _EN:_ Stops
- **cls.ontime**: Вовремя  
  _EN:_ On time
- **cls.late**: Опоздание  
  _EN:_ Late
- **tree.yes**: да  
  _EN:_ yes
- **tree.no**: нет  
  _EN:_ no
- **line.train**: Обучающие данные  
  _EN:_ Training data
- **line.test**: Новые доставки  
  _EN:_ New deliveries
- **card.good.title**: Сильные стороны  
  _EN:_ Strengths
- **card.good.tag**: ЛЕГКО ОБЪЯСНИТЬ  
  _EN:_ EASY TO EXPLAIN
- **card.good.body**: Правила понятны любому.
Масштабировать признаки не нужно.  
  _EN:_ Rules anyone can read.
No feature scaling needed.
- **card.bad.title**: Ограничения  
  _EN:_ Limits
- **card.bad.tag**: НЕУСТОЙЧИВО  
  _EN:_ UNSTABLE
- **card.bad.body**: Небольшие изменения в данных могут сильно изменить дерево.
Случайный лес решает эту проблему.  
  _EN:_ Small changes in the data can change the tree a lot.
Forests fix that.
- **s2.label**: Первый вопрос  
  _EN:_ The first question
- **s2.title**: Перебрать все разбиения  
  _EN:_ Try every cut
- **s2.highlight**: все разбиения  
  _EN:_ every cut
- **s3.label**: Что значит лучшее  
  _EN:_ Measuring best
- **s3.title**: Каждая сторона — чистая  
  _EN:_ Make each side pure
- **s3.highlight**: чистая  
  _EN:_ pure
- **s4.label**: Снова делим  
  _EN:_ Splitting again
- **s4.title**: Повторить с каждой стороны  
  _EN:_ Repeat on each side
- **s4.highlight**: Повторить  
  _EN:_ Repeat
- **s5.label**: Читаем дерево  
  _EN:_ Reading the tree
- **s5.title**: Идите по вопросам  
  _EN:_ Follow the questions
- **s5.highlight**: вопросам  
  _EN:_ questions
- **s6.label**: Слишком глубоко  
  _EN:_ Growing too far
- **s6.title**: Ячейка на каждую точку  
  _EN:_ A box for every point
- **s6.highlight**: каждую точку  
  _EN:_ every point
- **s7.label**: Под контролем  
  _EN:_ Keeping it in check
- **s7.title**: Ограничьте глубину  
  _EN:_ Limit the depth
- **s7.highlight**: глубину  
  _EN:_ depth
- **s8.label**: Плюсы и минусы  
  _EN:_ Strengths and limits
- **s8.title**: Просто, но неустойчиво  
  _EN:_ Simple, but unstable
- **s8.highlight**: неустойчиво  
  _EN:_ unstable
- **s9.label**: Итоги  
  _EN:_ Recap
- **s9.title**: Деревья решений кратко  
  _EN:_ Decision trees in short
- **s9.highlight**: кратко  
  _EN:_ in short
- **s9.i1**: Задайте вопрос, лучше всего разделяющий группы  
  _EN:_ Ask the question that best separates the groups
- **s9.i2**: Лучший = наименьшая неоднородность Джини с каждой стороны  
  _EN:_ Best = lowest Gini impurity on each side
- **s9.i3**: Повторяйте с каждой стороны, и дерево растёт  
  _EN:_ Repeat on each side to grow the tree
- **s9.i4**: Остановитесь вовремя: ограничьте глубину или размер листа  
  _EN:_ Stop early: limit depth or leaf size
- **s1.c1**: Вот {n} доставок посылок. Одни приехали вовремя, другие опоздали.  
  _EN:_ Here are {n} parcel deliveries. Some arrived on time, some were late.
- **s1.c2**: Можно ли найти простые правила, которые их различают?  
  _EN:_ Can we find simple rules that tell them apart?
- **s2.c3**: Дерево решений задаёт по одному вопросу за раз, с ответом да или нет.  
  _EN:_ A decision tree asks one yes-or-no question at a time.
- **s2.c4**: Оно перебирает все возможные разбиения и оставляет то, что лучше всего разделяет группы.  
  _EN:_ It tries every possible cut, and keeps the one that best separates the groups.
- **s3.c5**: «Лучшее» значит, что группы с каждой стороны как можно чище.  
  _EN:_ "Best" means the groups on each side are as pure as possible.
- **s3.c6**: Обычная мера — неоднородность Джини: ноль значит только один цвет.  
  _EN:_ A common measure is Gini impurity: zero means one colour only.
- **s4.c7**: Затем оно повторяет это с каждой стороны, задавая новый вопрос.  
  _EN:_ Then it repeats on each side, asking a new question.
- **s4.c8**: Каждый ответ добавляет ветку, и график превращается в набор прямоугольников.  
  _EN:_ Each answer adds a branch, and the plot becomes a set of rectangles.
- **s5.c9**: Чтобы сделать прогноз, идите по вопросам сверху вниз.  
  _EN:_ To predict, follow the questions from the top.
- **s5.c10**: Длиннее {km} км, и больше {stops} остановок? Скорее всего, опоздает.  
  _Spoken:_ Маршрут длиннее {km} километра, и больше {stops} остановок? Скорее всего, опоздает.  
  _EN:_ More than {km} km, and more than {stops} stops? Likely to be late.  
  _Spoken:_ More than {km} kilometres, and more than {stops} stops? Likely to be late.
  
  **Note:** "Route longer than 30.3 km, and more than 35 stops? Most likely late."
- **s6.c11**: Если делить дальше, дерево может вырезать ячейку для каждой доставки.  
  _EN:_ Keep splitting, and the tree can carve a box for every single delivery.
- **s6.c12**: На данных, на которых оно училось, у него 100 %, а на новых доставках только {test_acc}.  
  _Spoken:_ На данных, на которых оно училось, у него 100 процентов, а на новых доставках только {test_acc}.  
  _EN:_ It scores 100% on the data it learned from, and only {test_acc} on new deliveries.  
  _Spoken:_ It scores 100 percent on the data it learned from, and only {test_acc} on new deliveries.
- **s6.c13**: Это переобучение: дерево запомнило шум.  
  _EN:_ That's overfitting: it memorised the noise.
- **s7.c14**: Ограничьте глубину или задайте минимальное число доставок в листе.  
  _EN:_ Limit the depth, or require a minimum number of deliveries per leaf.
- **s7.c15**: Здесь на новых данных лучше всего работает глубина {best_depth}.  
  _EN:_ Here, a depth of {best_depth} works best on new data.
- **s8.c16**: Деревья легко объяснить, и признаки не нужно масштабировать.  
  _EN:_ Trees are easy to explain, and need no feature scaling.
- **s8.c17**: Но одно дерево неустойчиво: небольшие изменения в данных могут сильно его изменить. Случайный лес решает эту проблему.  
  _EN:_ But a single tree is unstable: small changes in the data can change it a lot. Forests fix that, in another video.
- **s9.c18**: Итак: задайте вопрос, который лучше всего разделяет группы, повторите и остановитесь, пока дерево не начало запоминать.  
  _EN:_ Recap: ask the question that best separates the groups, repeat, and stop before it memorises.
- **s9.c19**: Подписывайтесь, чтобы увидеть машинное обучение наглядно.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

Russian:

> Как решает дерево решений, наглядно.
>
> Дерево задаёт по одному вопросу с ответом да или нет. Оно выбирает разбиение, после которого каждая сторона как можно чище (наименьшая неоднородность Джини), и повторяет это с каждой стороны.
>
> В видео 120 доставок посылок: длинные маршруты с большим числом остановок чаще опаздывают. Без ограничений дерево набирает 100 % на обучающих данных, но только 78 % на новых доставках. С глубиной 2 — 87 %.
>
> Каждое дерево в видео построено в scikit-learn, так что его можно воспроизвести.
>
> #MachineLearning #DataScience #DecisionTrees #МашинноеОбучение #Переобучение

English:

> How a decision tree decides, visualised.
>
> A tree asks one yes-or-no question at a time, choosing the cut that leaves each side as pure as possible (lowest Gini impurity), then repeats on each side.
>
> In the video, 120 parcel deliveries: long routes with many stops are likely to be late. Grow the tree without limits and it scores 100% on its training data but only 78% on new deliveries. Limited to depth 2, it scores 87%.
>
> Every tree in the video is grown with scikit-learn, so you can reproduce it.
>
> #MachineLearning #DataScience #DecisionTrees #Overfitting #Apprenticeships
