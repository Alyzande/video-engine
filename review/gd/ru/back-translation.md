# Back-translation: Gradient Descent (3r, Russian)

Each line: the Russian text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Setting: roubles (₽). The Russian video uses its own copy of the data with every money amount ×100 (same flats, same fit, R² unchanged), and shows whole roubles where English shows pence. Axis ticks show the number only; the axis title gives the currency (₽).

Address form: "вы". "Mini-batch" is "мини-батч" (usual in Russian ML), explained once as "небольшая случайная выборка".

- **lesson.title**: Градиентный спуск  
  _EN:_ Gradient Descent
- **lesson.titleHighlight**: спуск  
  _EN:_ Descent
- **category**: Оптимизация  
  _EN:_ Optimisation
- **thumb.title**: Как модели учатся: шаг за шагом вниз  
  _EN:_ How models learn: walking downhill
- **thumb.highlight**: вниз  
  _EN:_ downhill
- **thumb.tagline**: Машинное обучение наглядно  
  _EN:_ Machine learning, visualised
- **obj.1**: Объяснить поверхность потерь и градиент как локальное направление наибольшего роста.  
  _EN:_ Explain the loss surface and the gradient as the local direction of steepest increase.
- **obj.2**: Проследить шаги градиентного спуска и влияние скорости обучения.  
  _EN:_ Trace gradient descent steps and the effect of the learning rate.
- **obj.3**: Объяснить, почему на практике важны масштабирование признаков и мини-батчи.  
  _EN:_ Explain why feature scaling and mini-batches matter in practice.
- **stage.hook**: Вопрос  
  _EN:_ The question
- **stage.definition**: Идея  
  _EN:_ The idea
- **stage.principle**: Градиент  
  _EN:_ The gradient
- **stage.mechanism**: Как это работает  
  _EN:_ How it works
- **stage.configuration**: Скорость обучения  
  _EN:_ Learning rate
- **stage.application**: На практике  
  _EN:_ In practice
- **stage.limitations**: Ловушки  
  _EN:_ Pitfalls
- **stage.summary**: Итоги  
  _EN:_ Recap
- **hud.flats**: КВАРТИРЫ  
  _EN:_ FLATS
- **hud.step**: ШАГ  
  _EN:_ STEP
- **hud.slope**: НАКЛОН ₽/м²  
  _EN:_ SLOPE £/m²
- **axis.area**: Площадь (м²)  
  _EN:_ Floor area (m²)
- **axis.rent**: Аренда (₽ в месяц)  
  _EN:_ Rent (£ per month)
- **tick.yPrefix**:   
  _EN:_ £
- **tick.ySuffix**:   
  _EN:_ 
- **axis.slope**: Наклон (₽ за м²)  
  _EN:_ Slope (£ per m²)
- **axis.error**: Ошибка  
  _EN:_ Error
- **axis.w**: Наклон (масштаб. площадь)  
  _EN:_ Slope (scaled area)
- **axis.a**: Свободный член (₽)  
  _EN:_ Intercept (£)
- **axis.wArea**: Вес площади  
  _EN:_ Area weight
- **axis.wFloor**: Вес этажа  
  _EN:_ Floor weight
- **s2.label**: Кривая потерь  
  _EN:_ The loss curve
- **s2.title**: Ошибка образует долину  
  _EN:_ Error forms a valley
- **s2.highlight**: долину  
  _EN:_ valley
- **s3.label**: Градиент  
  _EN:_ The gradient
- **s3.title**: Почувствуйте уклон  
  _EN:_ Feel the slope
- **s3.highlight**: уклон  
  _EN:_ slope
- **s4.label**: Шаг  
  _EN:_ Take a step
- **s4.title**: Шаг вниз по склону  
  _EN:_ Step downhill
- **s4.highlight**: вниз  
  _EN:_ downhill
- **s5.label**: Скорость обучения  
  _EN:_ Learning rate
- **s5.title**: Какой длины шаг?  
  _EN:_ How big a step?
- **s5.highlight**: Какой длины  
  _EN:_ How big
- **s5.small**: СЛИШКОМ МАЛО  
  _EN:_ TOO SMALL
  
  **Note:** "TOO LITTLE" / "TOO MUCH": the learning rate (скорость) is too low or too high.
- **s5.good**: ХОРОШО  
  _EN:_ GOOD
- **s5.large**: СЛИШКОМ МНОГО  
  _EN:_ TOO LARGE
- **s6.label**: Два параметра  
  _EN:_ Two settings
- **s6.title**: Долина становится чашей  
  _EN:_ The valley becomes a bowl
- **s6.highlight**: чашей  
  _EN:_ bowl
- **s7.label**: Ловушки  
  _EN:_ Pitfalls
- **s7.title**: Масштабируйте признаки  
  _EN:_ Scale your features
- **s7.highlight**: Масштабируйте  
  _EN:_ Scale
- **s7.unscaled**: КАК ЕСТЬ  
  _EN:_ UNSCALED
- **s7.scaled**: МАСШТАБ  
  _EN:_ SCALED
- **s8.label**: На практике  
  _EN:_ In practice
- **s8.title**: Мини-батчи  
  _EN:_ Mini-batches
- **s8.highlight**: Мини-батчи  
  _EN:_ Mini-batches
- **s9.label**: Итоги  
  _EN:_ Recap
- **s9.title**: Градиентный спуск коротко  
  _EN:_ Gradient descent in short
- **s9.highlight**: коротко  
  _EN:_ in short
- **s9.i1**: Измерьте градиент: в какую сторону вниз  
  _EN:_ Measure the gradient: which way is downhill
- **s9.i2**: Шагните против него, с поправкой на скорость обучения  
  _EN:_ Step against it, scaled by the learning rate
- **s9.i3**: Повторяйте, пока шаги не станут крошечными  
  _EN:_ Repeat until the steps become tiny
- **s9.i4**: Масштабируйте признаки; мини-батчи для больших данных  
  _EN:_ Scale features; use mini-batches for big data
- **s1.c1**: Для линейной регрессии есть формула лучшей прямой.  
  _EN:_ Linear regression has a formula for the best line.
- **s1.c2**: У большинства моделей её нет. Как же они учатся?  
  _EN:_ Most models don't. So how do they learn?
- **s2.c3**: Постройте ошибку для каждого возможного наклона, и получится долина.  
  _EN:_ Plot the error for every possible slope, and you get a valley.
- **s2.c4**: Лучший наклон — на самом дне.  
  _EN:_ The best slope is at the bottom.
- **s3.c5**: Начните где угодно. Всю долину не видно, но можно почувствовать, где спуск.  
  _EN:_ Start anywhere. You can't see the whole valley, but you can feel which way is downhill.
- **s3.c6**: Эта крутизна и есть градиент.  
  _EN:_ That steepness is the gradient.
- **s4.c7**: Сделайте шаг вниз, пропорциональный градиенту. Затем измерьте снова.  
  _EN:_ Take a step downhill, in proportion to the gradient. Then measure again.
- **s4.c8**: У дна склон становится пологим, поэтому шаги сами собой укорачиваются.  
  _EN:_ Near the bottom the ground flattens, so the steps get smaller on their own.
- **s5.c9**: Длину шага задаёт скорость обучения.  
  _EN:_ The step size is set by the learning rate.
- **s5.c10**: Слишком малая — и это длится вечно. Слишком большая — и спуск проскакивает дно и может улететь.  
  _EN:_ Too small, and it takes forever. Too large, and it overshoots and can fly off.
- **s6.c11**: С двумя параметрами долина становится чашей, и путь ведёт к самой низкой точке.  
  _EN:_ With two settings, the valley becomes a bowl, and the path heads for the lowest point.
- **s6.c12**: Через {steps} шага его наклон отличается от точного ответа формулы меньше чем на {gap} ₽ за м².  
  _Spoken:_ Через {steps} шага его наклон отличается от точного ответа формулы меньше чем на {gap} рубля за квадратный метр.  
  _EN:_ After {steps} steps, its slope is within £{gap} per m² of the exact answer from the formula.  
  _Spoken:_ After {steps} steps, its slope is within {gap} pounds per square metre of the exact answer from the formula.
  
  **Note:** "After 32 steps its slope differs from the formula's exact answer by less than 0.93 roubles per m²." (= the English £0.01, ×100.)
- **s7.c13**: Если один признак измеряется в гораздо более крупных единицах, чем другой, чаша вытягивается, и путь идёт зигзагом.  
  _EN:_ If one feature is measured in much bigger units than the other, the bowl gets stretched and the path zigzags.
- **s7.c14**: Масштабируйте признаки, и путь ведёт прямо вниз.  
  _EN:_ Scale your features, and it heads straight down.
- **s8.c15**: Когда строк миллионы, модели оценивают градиент по небольшой случайной выборке, мини-батчу.  
  _EN:_ With millions of rows, models estimate the gradient from a small random batch.
- **s8.c16**: Каждый шаг немного шумный, но гораздо дешевле.  
  _EN:_ Each step is a bit noisy, but much cheaper.
- **s9.c17**: Итак: измерьте градиент, шагните вниз, повторите.  
  _EN:_ Recap: measure the gradient, step downhill, repeat.
- **s9.c18**: Выбирайте скорость обучения осознанно и масштабируйте признаки.  
  _EN:_ Choose the learning rate with care, and scale your features.
- **s9.c19**: Подписывайтесь, чтобы увидеть машинное обучение наглядно.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

Russian:

> Градиентный спуск наглядно.
>
> У большинства моделей нет формулы для лучших параметров. Они учатся, спускаясь вниз: измерить градиент, шагнуть против него, повторить.
>
> В видео те же 40 квартир, что и в ролике о линейной регрессии, поэтому видно, как градиентный спуск находит ответ формулы: через 32 шага с точностью до рубля за квадратный метр.
>
> Два практических урока: скорость обучения решает, ползёте вы, сходитесь или улетаете, а немасштабированные признаки вытягивают чашу, и путь идёт зигзагом.
>
> #MachineLearning #DataScience #GradientDescent #МашинноеОбучение #ГлубокоеОбучение

English:

> Gradient descent, visualised.
>
> Most models have no formula for their best settings. They learn by walking downhill: measure the gradient, take a step against it, repeat.
>
> The video uses the same 40 flats as the linear regression one, so you can watch gradient descent find the answer the formula gives: within a penny per square metre after 32 steps.
>
> Two practical lessons: the learning rate decides whether you creep, settle or fly off, and unscaled features stretch the bowl so the path zigzags.
>
> #MachineLearning #DataScience #GradientDescent #DeepLearning #Apprenticeships

**Note:** "с точностью до рубля" = "to within a rouble" (English: "within a penny").
