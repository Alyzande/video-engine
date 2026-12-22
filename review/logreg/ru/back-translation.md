# Back-translation: Logistic regression (8r, Russian)

Each line: the Russian text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "вы". The sigmoid is "сигмоида", the cut-off "порог". Log loss is "LOG LOSS" on screen and in captions, spoken as "логарифмическая функция потерь"; the S-shaped curve is spoken "в форме буквы эс". Expected goals are "ожидаемые голы (xG)".

The English line "Choose the cut-off the way we did for precision and recall: by the cost of each mistake" is translated as "Choose the cut-off by the cost of each mistake" (no references to other videos).

- **lesson.title**: Логистическая регрессия  
  _EN:_ Logistic regression
- **lesson.titleHighlight**: Логистическая  
  _EN:_ Logistic
- **category**: Обучение с учителем  
  _EN:_ Supervised learning
- **thumb.title**: От прямой к вероятности  
  _EN:_ From a straight line to a probability
- **thumb.highlight**: вероятности  
  _EN:_ probability
- **thumb.tagline**: Машинное обучение наглядно  
  _EN:_ Machine learning, visualised
- **obj.1**: Объяснить, почему прямая не может моделировать вероятность и как это исправляет сигмоида.  
  _EN:_ Explain why a straight line can't model a probability, and how the sigmoid fixes it.
- **obj.2**: Считывать вероятность с подобранной кривой и интерпретировать отношение шансов.  
  _EN:_ Read a probability off a fitted curve and interpret an odds ratio.
- **obj.3**: Описать логарифмическую функцию потерь, порог и линейную границу решений.  
  _EN:_ Describe log loss, the cut-off and the linear decision boundary.
- **stage.hook**: Вопрос  
  _EN:_ The question
- **stage.definition**: Идея  
  _EN:_ The idea
- **stage.principle**: Как читать  
  _EN:_ Reading it
- **stage.mechanism**: Как учится  
  _EN:_ How it learns
- **stage.configuration**: Решение  
  _EN:_ Deciding
- **stage.application**: На практике  
  _EN:_ In practice
- **stage.summary**: Итоги  
  _EN:_ Recap
- **axis.distance**: Расстояние до ворот (м)  
  _EN:_ Distance from goal (m)
- **axis.chance**: Шанс забить  
  _EN:_ Chance of scoring
- **axis.chanceShort**: Шанс  
  _EN:_ Chance
- **axis.angle**: Угол от центра (°)  
  _EN:_ Angle off centre (°)
- **lbl.goal**: ГОЛ  
  _EN:_ GOAL
- **lbl.miss**: ПРОМАХ  
  _EN:_ MISS
- **lbl.impossible**: НЕВОЗМОЖНО: НИЖЕ 0 %  
  _EN:_ IMPOSSIBLE: BELOW 0%
- **lbl.predictGoal**: ПРОГНОЗ: ГОЛ  
  _EN:_ PREDICT GOAL
- **lbl.goalHud**: ● ГОЛ  
  _EN:_ ● GOAL
- **lbl.missHud**: ● ПРОМАХ  
  _EN:_ ● MISS
- **hud.logloss**: LOG LOSS  
  _EN:_ LOG LOSS
- **hud.odds**: ШАНСЫ × НА МЕТР  
  _EN:_ ODDS × PER METRE
- **eq.distance**: расстояние  
  _EN:_ distance
- **eq.slope**: −0,19  
  _EN:_ -0.19
- **eq.intercept**:  + 2,15  
  _EN:_  + 2.15
- **card.xg.title**: Футбол  
  _EN:_ Football
- **card.xg.tag**: ОЖИДАЕМЫЕ ГОЛЫ  
  _EN:_ EXPECTED GOALS
- **card.xg.body**: Шанс, что удар станет голом, в зависимости от того, откуда он нанесён.  
  _EN:_ The chance each shot scores, from where it was taken.
- **card.credit.title**: Банки  
  _EN:_ Banking
- **card.credit.tag**: КРЕДИТНЫЙ СКОРИНГ  
  _EN:_ CREDIT SCORING
- **card.credit.body**: Шанс, что кредит вернут. Каждый вес легко объяснить.  
  _EN:_ The chance a loan is repaid. Each weight is easy to explain.
- **s2.label**: Прямая  
  _EN:_ Straight line
- **s2.title**: Прямая не работает  
  _EN:_ A straight line breaks
- **s2.highlight**: не работает  
  _EN:_ breaks
- **s3.label**: Сигмоида  
  _EN:_ The sigmoid
- **s3.title**: Изогните её в букву S  
  _EN:_ Bend it into an S
- **s3.highlight**: букву S  
  _EN:_ an S
- **s4.label**: Как читать  
  _EN:_ Reading it
- **s4.title**: Считайте вероятность  
  _EN:_ Read off a probability
- **s4.highlight**: вероятность  
  _EN:_ probability
- **s5.label**: Log loss  
  _EN:_ Log loss
- **s5.title**: Штраф за уверенные ошибки  
  _EN:_ Punish confident mistakes
- **s5.highlight**: уверенные ошибки  
  _EN:_ confident mistakes
- **s6.label**: Внутри  
  _EN:_ Inside
- **s6.title**: Внутри — прямая  
  _EN:_ A straight line inside
- **s6.highlight**: Внутри  
  _EN:_ inside
- **s7.label**: Порог  
  _EN:_ Cut-off
- **s7.title**: От шанса к решению  
  _EN:_ From chance to decision
- **s7.highlight**: решению  
  _EN:_ decision
- **s8.label**: Два признака  
  _EN:_ Two inputs
- **s8.title**: Граница — прямая  
  _EN:_ A straight boundary
- **s8.highlight**: прямая  
  _EN:_ straight
- **s9.label**: На практике  
  _EN:_ In practice
- **s9.title**: Где её применяют  
  _EN:_ Where it's used
- **s9.highlight**: применяют  
  _EN:_ used
- **s10.label**: Итоги  
  _EN:_ Recap
- **s10.title**: Логистическая регрессия коротко  
  _EN:_ Logistic regression in short
- **s10.highlight**: коротко  
  _EN:_ in short
- **s10.i1**: Внутри — прямая  
  _EN:_ A straight line inside
- **s10.i2**: Сигмоида превращает её в вероятность  
  _EN:_ A sigmoid squeezes it into a probability
- **s10.i3**: Обучается минимизацией log loss  
  _EN:_ Trained by minimising log loss
- **s10.i4**: Порог превращает шансы в решения  
  _EN:_ A cut-off turns chances into decisions
- **s1.c1**: Вот {n} ударов по воротам, и для каждого — был ли гол.  
  _EN:_ Here are {n} shots at goal, and whether each one went in.
- **s1.c2**: Можно ли предсказать шанс, что удар станет голом, по расстоянию, с которого он нанесён?  
  _EN:_ Can we predict the chance a shot scores, from how far out it was taken?
- **s2.c3**: Прямая не подходит. Издалека она предсказывает шанс ниже нуля, а это невозможно.  
  _EN:_ A straight line doesn't work. Far out, it predicts a chance below zero, which is impossible.
- **s3.c4**: Логистическая регрессия изгибает прямую в S-образную кривую, которая всегда остаётся между нулём и единицей.  
  _Spoken:_ Логистическая регрессия изгибает прямую в кривую в форме буквы эс, которая всегда остаётся между нулём и единицей.  
  _EN:_ Logistic regression bends the line into an S-shaped curve that always stays between zero and one.
- **s3.c5**: Эта кривая называется сигмоидой.  
  _EN:_ The curve is called the sigmoid.
- **s4.c6**: Читайте её так: удар с {d} метров становится голом примерно в {p} случаев.  
  _EN:_ Read it like this: a shot from {d} metres scores about {p} of the time.
- **s5.c7**: Обучение подгоняет кривую так, чтобы забитые удары получали высокие шансы, а промахи — низкие.  
  _EN:_ Training adjusts the curve to give high chances to the shots that scored, and low chances to the misses.
- **s5.c8**: Сильнее всего штрафуются уверенные неверные ответы. Этот штраф называется log loss.  
  _Spoken:_ Сильнее всего штрафуются уверенные неверные ответы. Этот штраф называется логарифмической функцией потерь.  
  _EN:_ Confident wrong answers are punished hardest. This penalty is called log loss.
- **s6.c9**: Внутри это всё та же прямая, взвешенная сумма признаков. Сигмоида превращает её в вероятность.  
  _EN:_ Inside, it's still a straight line, a weighted sum of the inputs. The sigmoid squeezes it into a probability.
- **s6.c10**: Каждый лишний метр умножает шансы забить на {oddsRatio}.  
  _EN:_ Each extra metre multiplies the odds of scoring by {oddsRatio}.
- **s7.c11**: Чтобы ответить «да» или «нет», выберите порог. При пятидесяти процентах удары с расстояния меньше {boundary} метра считаются голами.  
  _Spoken:_ Чтобы ответить «да» или «нет», выберите порог. При пятидесяти процентах удары с расстояния меньше одиннадцати целых двух десятых метра считаются голами.  
  _EN:_ To make a yes-or-no call, pick a cut-off. At fifty percent, shots from inside {boundary} metres are predicted goals.
  
  **Note:** "…shots from less than 11.2 metres count as goals."
- **s7.c12**: Выбирайте порог по цене каждой ошибки.  
  _EN:_ Choose the cut-off the way we did for precision and recall: by the cost of each mistake.
  
  **Note:** "Choose the cut-off by the cost of each mistake."
- **s8.c13**: С двумя признаками, например расстоянием и углом, граница между голами и промахами становится прямой.  
  _EN:_ With two inputs, like distance and angle, the boundary between goals and misses becomes a straight line.
- **s8.c14**: Поэтому логистическую регрессию называют линейным классификатором.  
  _EN:_ That's why logistic regression is called a linear classifier.
- **s9.c15**: На этой идее построены ожидаемые голы в футболе, а банки оценивают с её помощью заявки на кредит, потому что её веса легко объяснить.  
  _EN:_ It's the idea behind expected goals in football, and it's used to score loan applications, because its weights are easy to explain.
- **s10.c16**: Итак: внутри прямая, снаружи сигмоида, обучение по log loss и порог для решения.  
  _Spoken:_ Итак: внутри прямая, снаружи сигмоида, обучение по логарифмической функции потерь и порог для решения.  
  _EN:_ Recap: a straight line inside, a sigmoid outside, trained with log loss, and a cut-off to decide.
- **s10.c17**: Подписывайтесь, чтобы увидеть машинное обучение наглядно.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

Russian:

> От прямой к вероятности.
>
> Предсказывать исход «да/нет», например станет ли удар по воротам голом, с помощью прямой не получается: достаточно далеко она предсказывает шанс ниже нуля.
>
> Логистическая регрессия оставляет прямую внутри (взвешенную сумму признаков) и пропускает её через S-образную кривую, сигмоиду, так что каждый прогноз — это вероятность от 0 до 1. Обучают её, минимизируя логарифмическую функцию потерь (log loss), которая сильнее всего штрафует уверенные неверные ответы.
>
> На выборке из 100 ударов в видео каждый лишний метр умножает шансы забить на 0,83, а при пороге 50 % удары с расстояния меньше 11,2 метра считаются голами. Та же идея лежит в основе ожидаемых голов (xG) в футболе и кредитного скоринга в банках.
>
> Удары смоделированы для обучения; каждое число рассчитано и сверено со scikit-learn.
>
> #MachineLearning #DataScience #ЛогистическаяРегрессия #МашинноеОбучение #Классификация

English:

> From a straight line to a probability.
>
> Predicting a yes/no outcome, like whether a shot at goal scores, with a straight line fails: far enough out, it predicts a chance below zero.
>
> Logistic regression keeps the straight line inside (a weighted sum of the inputs) and squeezes it through an S-shaped curve, the sigmoid, so every prediction is a probability between 0 and 1. It's trained by minimising log loss, which punishes confident wrong answers hardest.
>
> In the video's sample of 100 shots, each extra metre multiplies the odds of scoring by 0.83, and at a 50% cut-off shots from inside 11.2 metres are predicted goals. The same idea powers expected goals in football and credit scoring in banking.
>
> The shots are simulated for teaching; every number is computed and cross-checked against scikit-learn.
>
> #MachineLearning #DataScience #LogisticRegression #Classification #Apprenticeships
