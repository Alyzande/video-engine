# Back-translation: Feature scaling (9r, Russian)

Each line: the Russian text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Setting: kilometres. The French, German and Russian videos use their own copy of the car data with every distance ×1.609344 (same cars and ages, rounded to 100 km). The nearest car is still A in raw units and B after standardising; unscaled gradient descent takes 224 steps instead of 88 (5 when standardised, as in English), and the taxi has 500,000 km. The mileage axis title says "thousands of km", so its ticks show the number only.

Address form: "вы". The scaler is "скейлер". Cars A and B are spoken "А" and "Бэ" (Russian letter names); on screen they stay A and B. K-means and PCA stay in Latin on screen and are spoken "кей-минс" and "метод главных компонент". The table in the last scene shows spend in roubles (×100 data), as in the data-leakage video.

- **lesson.title**: Масштабирование признаков  
  _EN:_ Feature scaling
- **lesson.titleHighlight**: Масштабирование  
  _EN:_ scaling
- **category**: Подготовка данных  
  _EN:_ Preparing data
- **thumb.title**: Почему километры заглушают годы  
  _EN:_ Why miles drown out years
- **thumb.highlight**: заглушают  
  _EN:_ drown out
- **thumb.tagline**: Машинное обучение наглядно  
  _EN:_ Machine learning, visualised
- **obj.1**: Объяснить, почему признаки в разных единицах искажают расстояния.  
  _EN:_ Explain why features in different units distort distances.
- **obj.2**: Стандартизировать признаки и сравнить с min-max-масштабированием.  
  _EN:_ Standardise features, and compare min-max scaling.
- **obj.3**: Знать, каким моделям нужно масштабирование, и обучать скейлер только на обучающих данных.  
  _EN:_ Know which models need scaling, and fit scalers on training data only.
- **stage.hook**: Вопрос  
  _EN:_ The question
- **stage.definition**: Сырые единицы  
  _EN:_ Raw units
- **stage.principle**: Стандартизация  
  _EN:_ Standardising
- **stage.mechanism**: Новый сосед  
  _EN:_ A new neighbour
- **stage.configuration**: Обучение  
  _EN:_ Training
- **stage.limitations**: Min-max  
  _EN:_ Min-max
- **stage.application**: На практике  
  _EN:_ In practice
- **stage.summary**: Итоги  
  _EN:_ Recap
- **view.x**: Пробег (тыс. км)  
  _EN:_ Mileage
- **view.y**: Возраст (лет)  
  _EN:_ Age (years)
- **view.yShort**: Возр.  
  _EN:_ Age
- **view.zx**: Пробег (стандартизирован)  
  _EN:_ Mileage (standardised)
- **view.zy**: Возраст (стандартизирован)  
  _EN:_ Age (standardised)
- **view.a**: A  
  _EN:_ A
- **view.b**: B  
  _EN:_ B
- **view.nearest**: БЛИЖАЙШАЯ  
  _EN:_ NEAREST
- **view.trueScale**: РЕАЛЬНЫЙ МАСШТАБ: 1 КМ = 1 ГОД  
  _EN:_ TRUE SCALE: 1 MILE = 1 YEAR
- **view.thousand**:   
  _EN:_ k
- **hud.distA**: РАССТОЯНИЕ ДО A  
  _EN:_ DISTANCE TO A
- **hud.distB**: ДО B  
  _EN:_ TO B
- **hud.sdMiles**: СТ. ОТКЛ. КМ  
  _EN:_ SD MILEAGE
- **hud.sdAge**: СТ. ОТКЛ. ЛЕТ  
  _EN:_ SD AGE
- **hud.stepsU**: БЕЗ МАСШТ. · ШАГИ  
  _EN:_ UNSCALED · STEPS
- **hud.stepsS**: С МАСШТ. · ШАГИ  
  _EN:_ SCALED · STEPS
- **hud.minmax**: ПРОБЕГ, MIN-MAX  
  _EN:_ MIN-MAX SCALED MILEAGE
- **eq.value**: значение  
  _EN:_ value
- **eq.mean**: среднее  
  _EN:_ mean
- **eq.sd**: стандартное отклонение  
  _EN:_ standard deviation
- **eq.fitOn**: Среднее и ст. откл.: только по обучающей части  
  _EN:_ Mean and SD: from the training pile only
- **eq.carA**: A: 68 200 км, 11 лет  
  _EN:_ A: 42,400 mi, 11 yrs
- **eq.carB**: B: 72 700 км, 5,2 года  
  _EN:_ B: 45,200 mi, 5.2 yrs
- **gd.unscaled**: Без масштаба  
  _EN:_ Unscaled
- **gd.scaled**: Стандартизировано  
  _EN:_ Standardised
- **axis.wMiles**: Вес: пробег  
  _EN:_ Weight: mileage
- **axis.wAge**: Вес: возраст  
  _EN:_ Weight: age
- **mm.without**: 40 машин  
  _EN:_ 40 cars
- **mm.with**: Те же 40 машин…  
  _EN:_ The same 40 cars…
- **mm.taxi**: …плюс одно такси  
  _EN:_ …plus one taxi
- **card.needs.title**: Нужно  
  _EN:_ Needs scaling
- **card.needs.tag**: РАССТОЯНИЯ  
  _EN:_ DISTANCES
- **card.needs.body**: K-means / Ближайшие соседи / PCA / Нейросети  
  _EN:_ K-means
Nearest neighbours
PCA
Neural networks
- **card.not.title**: Не нужно  
  _EN:_ Doesn't
- **card.not.tag**: РАЗБИЕНИЯ  
  _EN:_ SPLITS
- **card.not.body**: Деревья решений / Случайный лес  
  _EN:_ Decision trees
Random forests
- **col.signup**: НАЧАЛО  
  _EN:_ JOINED
- **col.plan**: ТАРИФ  
  _EN:_ PLAN
- **col.spend**: РАСХОДЫ  
  _EN:_ SPEND
- **col.closed**: ЗАКРЫТ  
  _EN:_ CLOSED ON
- **col.left**: УШЁЛ?  
  _EN:_ LEFT?
- **pile.train**: ОБУЧЕНИЕ  
  _EN:_ TRAIN
- **pile.test**: ТЕСТ  
  _EN:_ TEST
- **s2.label**: Сырые единицы  
  _EN:_ Raw units
- **s2.title**: Километры заглушают годы  
  _EN:_ Miles drown out years
- **s2.highlight**: заглушают  
  _EN:_ drown out
- **s3.label**: Стандартизация  
  _EN:_ Standardising
- **s3.title**: Все столбцы в одном масштабе  
  _EN:_ Put every column on one scale
- **s3.highlight**: одном масштабе  
  _EN:_ one scale
- **s4.label**: Новый сосед  
  _EN:_ A new neighbour
- **s4.title**: Теперь возраст важен  
  _EN:_ Now age counts
- **s4.highlight**: возраст важен  
  _EN:_ age counts
- **s5.label**: Обучение  
  _EN:_ Training
- **s5.title**: Долина круглее  
  _EN:_ A rounder valley
- **s5.highlight**: круглее  
  _EN:_ rounder
- **s6.label**: Min-max  
  _EN:_ Min-max
- **s6.title**: Одно экстремальное значение  
  _EN:_ One extreme value
- **s6.highlight**: экстремальное  
  _EN:_ extreme
- **s7.label**: Кому нужно  
  _EN:_ Who needs it
- **s7.title**: Каким моделям это нужно?  
  _EN:_ Which models need scaling?
- **s7.highlight**: нужно  
  _EN:_ need scaling
- **s8.label**: Без утечек  
  _EN:_ Don't leak
- **s8.title**: Скейлер — по обучающим данным  
  _EN:_ Fit the scaler on training data
- **s8.highlight**: обучающим данным  
  _EN:_ training data
- **s9.label**: Итоги  
  _EN:_ Recap
- **s9.title**: Масштабирование коротко  
  _EN:_ Feature scaling in short
- **s9.highlight**: коротко  
  _EN:_ in short
- **s9.i1**: В сырых единицах большие числа доминируют  
  _EN:_ Raw units let big numbers dominate
- **s9.i2**: Стандартизация: вычесть среднее, разделить на ст. откл.  
  _EN:_ Standardise: subtract the mean, divide by the SD
- **s9.i3**: Нужно моделям на расстояниях и градиентах; деревьям — нет  
  _EN:_ Distance and gradient models need it; trees don't
- **s9.i4**: Обучайте скейлер только на обучающих данных  
  _EN:_ Fit the scaler on training data only
- **s1.c1**: Вот {n} подержанных машин: пробег и возраст.  
  _EN:_ Here are {n} used cars, by mileage and age.
- **s1.c2**: Какая машина больше всего похожа на эту: A или B?  
  _Spoken:_ Какая машина больше всего похожа на эту: А или Бэ?  
  _EN:_ Which car is most like this one: A, or B?
  
  **Note:** Spoken "А или Бэ" (Russian letter names); the caption keeps "A или B" as on screen.
- **s2.c3**: Многие модели измеряют сходство как расстояние.  
  _EN:_ Many models measure similarity as distance.
- **s2.c4**: Но в сырых единицах тысяча километров весит в тысячу раз больше, чем один год возраста.  
  _EN:_ But in raw units, a thousand miles counts a thousand times more than one year of age.
  
  **Note:** "…a thousand kilometres weigh a thousand times more than one year of age."
- **s2.c5**: Поэтому всё решает пробег, а возраст игнорируется.  
  _EN:_ So mileage decides everything, and age is ignored.
- **s3.c6**: Стандартизация это исправляет: вычтите из каждого столбца его среднее и разделите на стандартное отклонение.  
  _EN:_ Standardising fixes this: subtract each column's mean, then divide by its standard deviation.
- **s3.c7**: Теперь одна единица — это одно стандартное отклонение, в каждом столбце.  
  _EN:_ Now one unit means one standard deviation, in every column.
- **s4.c8**: И ближайшая машина меняется, потому что возраст наконец учитывается.  
  _EN:_ And the nearest car changes, because age finally counts.
- **s5.c9**: Масштабирование помогает и обучению. Без него градиентный спуск зигзагом спускается по узкой долине.  
  _EN:_ Scaling helps training too. Unscaled, gradient descent zig-zags down a narrow valley.
- **s5.c10**: С ним долина гораздо круглее, и спуск доходит до цели за {scaledSteps} шагов вместо {unscaledSteps}.  
  _EN:_ Scaled, the valley is much rounder, and it gets there in {scaledSteps} steps instead of {unscaledSteps}.
- **s6.c11**: Другой вариант, min-max-масштабирование, сжимает каждый столбец в диапазон от нуля до единицы.  
  _Spoken:_ Другой вариант, мин-макс-масштабирование, сжимает каждый столбец в диапазон от нуля до единицы.  
  _EN:_ Another option, min-max scaling, squeezes each column between zero and one.
- **s6.c12**: Но одно экстремальное значение, например такси с пробегом {taxi} километров, сплющивает всё остальное.  
  _EN:_ But one extreme value, like a taxi with {taxi} miles, squashes everything else.
- **s7.c13**: Моделям на расстояниях или градиентах масштабирование нужно: K-means, ближайшие соседи, PCA и нейросети.  
  _Spoken:_ Моделям на расстояниях или градиентах масштабирование нужно: кей-минс, ближайшие соседи, метод главных компонент и нейросети.  
  _EN:_ Models built on distances or gradients need scaling: K-means, nearest neighbours, PCA and neural networks.
- **s7.c14**: Моделям на деревьях — нет. Разбиение работает одинаково в любых единицах.  
  _EN:_ Tree-based models don't. A split works the same in any units.
- **s8.c15**: И обучайте скейлер только на обучающих данных, иначе тестовая выборка просочится в модель.  
  _EN:_ And fit the scaler on training data only, or the test set leaks in.
- **s9.c16**: Итак: стандартизируйте для моделей на расстояниях и градиентах, следите за экстремальными значениями и обучайте только на обучающих данных.  
  _EN:_ Recap: standardise for distance and gradient models, watch for extreme values, and fit on training data only.
- **s9.c17**: Подписывайтесь, чтобы увидеть машинное обучение наглядно.  
  _EN:_ Follow for more machine learning, visualised.
- **cur.prefix**:   
  _EN:_ £
- **cur.suffix**:  ₽  
  _EN:_ 

**linkedin.post**

Russian:

> Почему километры заглушают годы.
>
> Спросите, какая подержанная машина больше всего похожа на другую по пробегу и возрасту, и в сырых единицах каждый раз побеждает пробег: разница в тысячу километров весит в тысячу раз больше, чем год. В видео «ближайшая» машина имеет почти тот же пробег, но старше на шесть лет.
>
> Стандартизируйте каждый столбец (вычтите среднее, разделите на стандартное отклонение), и возраст наконец учитывается: ближайшая машина меняется. Обучению это тоже помогает: на тех же данных градиентному спуску нужно 5 шагов вместо 224.
>
> Другой распространённый вариант — min-max-масштабирование, но одно экстремальное значение, например такси с пробегом 500 000 км, сплющивает всё остальное.
>
> K-means, ближайшим соседям, PCA и нейросетям масштабирование нужно; деревьям решений и случайному лесу — нет. И обучайте скейлер только на обучающих данных.
>
> Машины смоделированы для обучения; каждое число рассчитано и сверено со scikit-learn.
>
> #MachineLearning #DataScience #FeatureEngineering #ПодготовкаДанных #МашинноеОбучение

English:

> Why miles drown out years.
>
> Ask which used car is most like another, by mileage and age, and in raw units mileage wins every time: a gap of a thousand miles counts a thousand times more than a year. In the video, the 'nearest' car has almost the same mileage, but is six years older.
>
> Standardise each column (subtract its mean, divide by its standard deviation) and age finally counts: the nearest car changes. It helps training too: on the same data, gradient descent needs 5 steps instead of 88.
>
> Min-max scaling is the other common option, but one extreme value, like a 310,000-mile taxi, squashes everything else.
>
> K-means, nearest neighbours, PCA and neural networks need scaling; decision trees and random forests don't. And fit the scaler on training data only.
>
> The cars are simulated for teaching; every number is computed and cross-checked against scikit-learn.
>
> #MachineLearning #DataScience #FeatureEngineering #DataPreparation #Apprenticeships

**Note:** Figures in kilometres: 5 steps instead of 224; a 500,000 km taxi.
