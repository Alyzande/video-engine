# Back-translation: Linear Regression (2r, Russian)

Each line: the Russian text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Setting: roubles (₽). The Russian video uses its own copy of the data with every money amount ×100 (same flats, same fit, R² unchanged), and shows whole roubles where English shows pence. Axis ticks show the number only; the axis title gives the currency (₽).

Address form: "вы". "R squared" is said "эр квадрат".

- **lesson.title**: Линейная регрессия  
  _EN:_ Linear Regression
- **lesson.titleHighlight**: регрессия  
  _EN:_ Regression
- **category**: Обучение с учителем  
  _EN:_ Supervised learning
- **thumb.title**: Как прямая учится на данных  
  _EN:_ How a line learns from data
- **thumb.highlight**: прямая  
  _EN:_ line
- **thumb.tagline**: Машинное обучение наглядно  
  _EN:_ Machine learning, visualised
- **obj.1**: Объяснить, что означают наклон и свободный член подобранной прямой.  
  _EN:_ Explain what the slope and intercept of a fitted line mean.
- **obj.2**: Описать метод наименьших квадратов: прямая, минимизирующая сумму квадратов остатков.  
  _EN:_ Describe least squares: the line that minimises the sum of squared residuals.
- **obj.3**: Делать прогноз по прямой, читать R² и замечать выбросы, кривизну и экстраполяцию.  
  _EN:_ Use a fitted line to predict, read R², and recognise outliers, curvature and extrapolation.
- **stage.hook**: Вопрос  
  _EN:_ The question
- **stage.definition**: Идея  
  _EN:_ The idea
- **stage.principle**: Наименьшие квадраты  
  _EN:_ Least squares
- **stage.mechanism**: Как это работает  
  _EN:_ How it works
- **stage.configuration**: Качество подгонки  
  _EN:_ Fit quality
- **stage.application**: Прогноз  
  _EN:_ Predicting
- **stage.limitations**: Ограничения  
  _EN:_ Limitations
- **stage.summary**: Итоги  
  _EN:_ Recap
- **hud.flats**: КВАРТИРЫ  
  _EN:_ FLATS
- **hud.total**: Σe²  
  _EN:_ Σe²
- **hud.slope**: НАКЛОН ₽/м²  
  _EN:_ SLOPE £/m²
- **hud.intercept**: СВОБ. ЧЛЕН ₽  
  _EN:_ INTERCEPT £
  
  **Note:** "СВОБ. ЧЛЕН" is short for "свободный член" (intercept), to fit the panel.
- **axis.area**: Площадь (м²)  
  _EN:_ Floor area (m²)
- **axis.rent**: Аренда (₽ в месяц)  
  _EN:_ Rent (£ per month)
- **tick.yPrefix**:   
  _EN:_ £
- **tick.ySuffix**:   
  _EN:_ 
- **unit.area**:  м²  
  _EN:_  m²
- **eq.rent**: аренда  
  _EN:_ rent
- **eq.intercept**: своб. член  
  _EN:_ intercept
- **eq.slope**: наклон  
  _EN:_ slope
- **eq.area**: площадь  
  _EN:_ area
- **eq.explained**: объяснённая  
  _EN:_ explained
- **eq.total**: общая  
  _EN:_ total
- **bar.total**: Общий разброс аренды  
  _EN:_ Total variation in rent
- **bar.explained**: Объяснено прямой  
  _EN:_ Explained by the line
- **s2.label**: Идея  
  _EN:_ The idea
- **s2.title**: Подберите прямую  
  _EN:_ Fit a straight line
- **s2.highlight**: прямую  
  _EN:_ straight line
- **s3.label**: Ошибки  
  _EN:_ Errors
- **s3.title**: Каждая точка чуть мимо  
  _EN:_ Every point misses a little
- **s3.highlight**: мимо  
  _EN:_ misses
- **s4.label**: Наименьшие квадраты  
  _EN:_ Least squares
- **s4.title**: Квадраты ошибок сложите  
  _EN:_ Square the errors, add them up
  
  **Note:** "Add up the squared errors" (shorter than "Square the errors, add them up", to fit one line).
- **s4.highlight**: Квадраты  
  _EN:_ Square
- **s5.label**: Поиск  
  _EN:_ Searching
- **s5.title**: Найдите наименьшую сумму  
  _EN:_ Find the smallest total
- **s5.highlight**: наименьшую  
  _EN:_ smallest
- **s6.label**: Ответ  
  _EN:_ The answer
- **s6.title**: Наклон и свободный член  
  _EN:_ Slope and intercept
- **s6.highlight**: Наклон  
  _EN:_ Slope
- **s7.label**: Прогноз  
  _EN:_ Predicting
- **s7.title**: Читайте по прямой  
  _EN:_ Read the line
- **s7.highlight**: Читайте  
  _EN:_ Read
- **s8.label**: Качество подгонки  
  _EN:_ Fit quality
- **s8.title**: Насколько хороша подгонка?  
  _EN:_ How good is the fit?
- **s8.highlight**: Насколько  
  _EN:_ How good
- **s9.label**: Ограничения  
  _EN:_ Limitations
- **s9.title**: Где прямая ошибается  
  _EN:_ Where lines go wrong
- **s9.highlight**: ошибается  
  _EN:_ go wrong
- **s9.outlier**: ВЫБРОС  
  _EN:_ OUTLIER
- **s9.curve**: КРИВАЯ  
  _EN:_ CURVE
- **s9.far**: СЛИШКОМ ДАЛЕКО  
  _EN:_ TOO FAR
- **s10.label**: Итоги  
  _EN:_ Recap
- **s10.title**: Линейная регрессия коротко  
  _EN:_ Linear regression in short
- **s10.highlight**: коротко  
  _EN:_ in short
- **s10.i1**: Подберите прямую с наименьшей суммой квадратов ошибок  
  _EN:_ Fit the line that minimises the squared errors
- **s10.i2**: Наклон: изменение y на единицу x  
  _EN:_ Slope: change in y for each unit of x
- **s10.i3**: Прогнозируйте, читая значение по прямой  
  _EN:_ Predict by reading the line
- **s10.i4**: Проверяйте R², выбросы, кривизну и диапазон  
  _EN:_ Check R², outliers, curves and range
- **s1.c1**: Вот {n} квартир. Чем больше квартира, тем дороже аренда.  
  _EN:_ Here are {n} flats. Bigger flats cost more to rent.
- **s1.c2**: Но насколько дороже за каждый лишний квадратный метр?  
  _EN:_ But how much more, for every extra square metre?
- **s2.c3**: Линейная регрессия проводит прямую, которая лучше всего следует за данными.  
  _EN:_ Linear regression draws the straight line that best follows the data.
- **s2.c4**: У прямой два числа: откуда она начинается, свободный член, и насколько круто поднимается, наклон.  
  _EN:_ The line has two numbers: where it starts, the intercept, and how steeply it climbs, the slope.
- **s3.c5**: Ни одна прямая не проходит через все точки.  
  _EN:_ No line passes through every point.
- **s3.c6**: Расстояние от точки до прямой — это её ошибка, или остаток.  
  _EN:_ The gap between a point and the line is its error, called a residual.
- **s4.c7**: Возведите каждую ошибку в квадрат, чтобы крупные промахи весили гораздо больше мелких, и сложите их.  
  _EN:_ Square each error, so big misses count much more than small ones, and add them up.
- **s4.c8**: Лучшая прямая — та, у которой сумма наименьшая. Это метод наименьших квадратов.  
  _EN:_ The best line is the one with the smallest total. That's least squares.
- **s5.c9**: Наклоните прямую слишком сильно в любую сторону, и сумма растёт.  
  _EN:_ Tilt the line too far either way, and the total grows.
- **s5.c10**: У лучшей прямой сумма минимально возможная.  
  _EN:_ At the best line, the total is as small as it can be.
- **s6.c11**: Здесь наклон — {slope} ₽ за квадратный метр.  
  _Spoken:_ Здесь наклон — {slope} рубля за квадратный метр.  
  _EN:_ Here, the slope is £{slope} per square metre.  
  _Spoken:_ Here, the slope is {slope} pounds per square metre.
  
  **Note:** "Here the slope is 1,484 roubles per square metre."
- **s6.c12**: То есть каждый лишний квадратный метр добавляет к аренде около {slope_int} ₽ в месяц.  
  _Spoken:_ То есть каждый лишний квадратный метр добавляет к аренде около {slope_int} рублей в месяц.  
  _EN:_ So each extra square metre adds about £{slope_int} a month.  
  _Spoken:_ So each extra square metre adds about {slope_int} pounds a month.
  
  **Note:** "So each extra square metre adds about 1,484 roubles a month to the rent." (English rounds to £15; in roubles the whole number is already round.)
- **s7.c13**: Чтобы сделать прогноз, читайте по прямой: квартира площадью {x_new} м² должна сдаваться примерно за {y_new} ₽.  
  _Spoken:_ Чтобы сделать прогноз, читайте по прямой: квартира площадью {x_new} квадратных метров должна сдаваться примерно за {y_new} рублей.  
  _EN:_ To predict, read the line: a {x_new} m² flat should rent for about £{y_new}.  
  _Spoken:_ To predict, read the line: a {x_new} square metre flat should rent for about {y_new} pounds.
  
  **Note:** "A 75 m² flat should rent for about 154,000 roubles."
- **s8.c14**: R² показывает, какую долю разброса объясняет прямая.  
  _Spoken:_ Эр квадрат показывает, какую долю разброса объясняет прямая.  
  _EN:_ R² tells you how much of the variation the line explains.  
  _Spoken:_ R squared tells you how much of the variation the line explains.
- **s8.c15**: Здесь это {r2_percent}: площадь объясняет большую часть разницы в аренде, но не всю.  
  _EN:_ Here it's {r2_percent}: size explains most of the difference in rent, but not all of it.
- **s9.c16**: Осторожно: одна экстремальная точка может перетянуть прямую.  
  _EN:_ Watch out: one extreme point can drag the line.
- **s9.c17**: Прямая не может повторить кривую.  
  _EN:_ A straight line can't follow a curve.
- **s9.c18**: А прогнозы далеко за пределами ваших данных — это догадки.  
  _EN:_ And predictions far outside your data are guesses.
  
  **Note:** "…are guesses."
- **s10.c19**: Итак: подберите прямую с наименьшей суммой квадратов ошибок, прочитайте наклон, проверьте R².  
  _Spoken:_ Итак: подберите прямую с наименьшей суммой квадратов ошибок, прочитайте наклон, проверьте эр квадрат.  
  _EN:_ Recap: fit the line that minimises the squared errors, read the slope, check R².  
  _Spoken:_ Recap: fit the line that minimises the squared errors, read the slope, check R squared.
- **s10.c20**: Подписывайтесь, чтобы увидеть машинное обучение наглядно.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

Russian:

> Линейная регрессия наглядно.
>
> Идея проста: провести прямую, которая лучше всего следует за данными. «Лучше всего» здесь имеет точный смысл: возвести каждую ошибку в квадрат, сложить и выбрать прямую с наименьшей суммой. Это метод наименьших квадратов.
>
> В примере 40 квартир: каждый лишний квадратный метр добавляет к аренде около 1484 ₽ в месяц, а площадь объясняет 87 % разброса. Каждое число в видео взято из настоящей подгонки и сверено со scikit-learn.
>
> Три ловушки: выбросы, которые перетягивают прямую, криволинейные зависимости и прогнозы далеко за пределами данных.
>
> #MachineLearning #DataScience #LinearRegression #МашинноеОбучение #Статистика

English:

> Linear regression, visualised.
>
> The idea is simple: draw the straight line that best follows the data. "Best" has a precise meaning: square every error, add them up, and pick the line with the smallest total. That's least squares.
>
> In this example, 40 flats: each extra square metre adds about £15 a month in rent, and size explains 87% of the variation. Every number in the video comes from a real fit, cross-checked against scikit-learn.
>
> Three things to watch for: outliers that drag the line, curved patterns, and predictions far outside your data.
>
> #MachineLearning #DataScience #LinearRegression #Statistics #Apprenticeships

**Note:** Figures in roubles: about 1,484 ₽ per extra m² a month.
