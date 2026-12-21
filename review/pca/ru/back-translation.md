# Back-translation: Principal component analysis (7r, Russian)

Each line: the Russian text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Setting: the spend example is relabelled in roubles (₽). Only the PC1 weights are shown; in roubles the spend column would dominate even more, so the point holds.

Address form: "вы". PCA stays "PCA" on screen; it is spoken in full as "метод главных компонент". PC1/PC2 are "ГК1/ГК2" (главная компонента). K-means is said "кей-минс".

- **lesson.title**: Метод главных компонент  
  _EN:_ Principal component analysis
- **lesson.titleHighlight**: главных компонент  
  _EN:_ component
- **category**: Обучение без учителя  
  _EN:_ Unsupervised learning
- **thumb.title**: PCA: меньше столбцов, та же история  
  _EN:_ PCA: fewer columns, same story
- **thumb.highlight**: меньше столбцов  
  _EN:_ fewer columns
- **thumb.tagline**: Машинное обучение наглядно  
  _EN:_ Machine learning, visualised
- **obj.1**: Описать главную компоненту как направление наибольшего разброса.  
  _EN:_ Describe a principal component as the direction of most spread.
- **obj.2**: По объяснённой дисперсии решать, сколько компонент оставить.  
  _EN:_ Read variance explained to choose how many components to keep.
- **obj.3**: Стандартизировать признаки перед PCA и знать его ограничения.  
  _EN:_ Standardise features before PCA, and know its limits.
- **stage.hook**: Вопрос  
  _EN:_ The question
- **stage.definition**: Идея  
  _EN:_ The idea
- **stage.principle**: Проекция  
  _EN:_ Projecting
- **stage.mechanism**: Вторая компонента  
  _EN:_ Second component
- **stage.application**: Много столбцов  
  _EN:_ Many columns
- **stage.configuration**: Сначала масштаб  
  _EN:_ Scale first
- **stage.limitations**: Компромиссы  
  _EN:_ Trade-offs
- **stage.summary**: Итоги  
  _EN:_ Recap
- **axis.height**: Рост (см)  
  _EN:_ Height (cm)
- **axis.span**: Размах рук (см)  
  _EN:_ Arm span (cm)
- **axis.component**: Компонента  
  _EN:_ Component
- **axis.variation**: Объяснённый разброс  
  _EN:_ Variation explained
- **pc1**: ГК1  
  _EN:_ PC1
- **pc2**: ГК2  
  _EN:_ PC2
- **hud.spread**: РАЗБРОС (СМ)  
  _EN:_ SPREAD (CM)
- **hud.kept**: СОХРАНЕНО  
  _EN:_ KEPT
- **hud.weights**: ВЕСА ГК1  
  _EN:_ PC1 WEIGHTS
- **digit.title**: ОДНА РУКОПИСНАЯ ЦИФРА  
  _EN:_ ONE HANDWRITTEN DIGIT
- **digit.caption**: 8 × 8 пикселей = 64 столбца  
  _EN:_ 8 × 8 pixels = 64 columns
- **scree.keep**: компонент:  
  _EN:_ components:
- **digit.n0**: 0  
  _EN:_ 0
- **digit.n1**: 1  
  _EN:_ 1
- **digit.n4**: 4  
  _EN:_ 4
- **digit.n6**: 6  
  _EN:_ 6
- **bar.rawSpend**: Расходы (₽), без масштаба  
  _EN:_ Spend (£), unscaled
- **bar.rawDisc**: Скидки (%), без масштаба  
  _EN:_ Discount use (%), unscaled
- **bar.stdSpend**: Расходы, стандартизованы  
  _EN:_ Spend, standardised
- **bar.stdDisc**: Скидки, стандартизованы  
  _EN:_ Discount use, standardised
- **weights.title**: ЦИФРЫ: ГК1 — ЭТО СМЕСЬ  
  _EN:_ DIGITS: PC1 IS A BLEND
- **weights.caption**: вес каждого из 64 пикселей  
  _EN:_ weight of each of the 64 pixels
- **eq.height**: рост  
  _EN:_ height
- **eq.span**: размах рук  
  _EN:_ arm span
- **s2.label**: Наибольший разброс  
  _EN:_ Most spread
- **s2.title**: Найдите направление наибольшего разброса  
  _EN:_ Find the direction of most spread
- **s2.highlight**: наибольшего разброса  
  _EN:_ most spread
- **s3.label**: Проекция  
  _EN:_ Projecting
- **s3.title**: Одно число вместо двух  
  _EN:_ One number instead of two
- **s3.highlight**: Одно число  
  _EN:_ One number
- **s4.label**: Вторая компонента  
  _EN:_ Second component
- **s4.title**: Под прямым углом  
  _EN:_ At right angles
- **s4.highlight**: прямым углом  
  _EN:_ right angles
- **s5.label**: Много столбцов  
  _EN:_ Many columns
- **s5.title**: Несколько компонент несут почти всё  
  _EN:_ A few components carry most
- **s5.highlight**: почти всё  
  _EN:_ most
- **s6.label**: Видим группы  
  _EN:_ Seeing groups
- **s6.title**: 64 столбца — в 2  
  _EN:_ 64 columns, seen in 2
- **s6.highlight**: в 2  
  _EN:_ seen in 2
- **s7.label**: Сначала масштаб  
  _EN:_ Scale first
- **s7.title**: Рубли заглушают проценты  
  _EN:_ Pounds swamp percentages
  
  **Note:** "Roubles drown out percentages."
- **s7.highlight**: заглушают  
  _EN:_ swamp
- **s8.label**: Компромиссы  
  _EN:_ Trade-offs
- **s8.title**: Труднее объяснить  
  _EN:_ Harder to explain
- **s8.highlight**: объяснить  
  _EN:_ explain
- **s9.label**: Итоги  
  _EN:_ Recap
- **s9.title**: PCA кратко  
  _EN:_ PCA in short
- **s9.highlight**: кратко  
  _EN:_ in short
- **s9.i1**: Найдите направления наибольшего разброса  
  _EN:_ Find the directions of most spread
- **s9.i2**: Каждое под прямым углом к предыдущему  
  _EN:_ Each is at right angles to the last
- **s9.i3**: Оставьте несколько первых компонент  
  _EN:_ Keep the top few components
- **s9.i4**: Сначала стандартизируйте признаки  
  _EN:_ Standardise your features first
- **s1.c1**: В реальных данных бывают сотни столбцов, и многие говорят почти одно и то же, как рост человека и размах его рук.  
  _EN:_ Real datasets can have hundreds of columns, and many say almost the same thing, like a person's height and arm span.
- **s1.c2**: Можно ли сохранить суть и убрать повторы?  
  _EN:_ Can we keep the story, and drop the repetition?
- **s2.c3**: Ищите направление, в котором данные разбросаны сильнее всего.  
  _EN:_ Look for the direction where the data spreads out the most.
- **s2.c4**: Это первая главная компонента.  
  _EN:_ That's the first principal component.
- **s3.c5**: Спроецируйте каждую точку на эту прямую, и одно число заменит два.  
  _EN:_ Project every point onto that line, and one number replaces two.
- **s3.c6**: Здесь она сохраняет {pc1} разброса.  
  _EN:_ Here, it keeps {pc1} of the variation.
- **s4.c7**: Вторая компонента идёт под прямым углом к первой и улавливает остальное.  
  _EN:_ The second component is at right angles to the first, and captures what's left.
- **s4.c8**: Вместе они полностью описывают данные, просто под более удачным углом.  
  _EN:_ Together, they describe the data fully, just from a better angle.
- **s5.c9**: Теперь возьмём изображения рукописных цифр: 8 на 8 пикселей, то есть {d} столбца.  
  _EN:_ Now take images of handwritten digits: 8 by 8 pixels, so {d} columns.
- **s5.c10**: Первые несколько компонент несут большую часть информации.  
  _EN:_ The first few components carry most of the information.
- **s5.c11**: Здесь {k} компонент сохраняют {cum} информации.  
  _EN:_ Here, {k} components keep {cum} of it.
- **s6.c12**: Сожмите данные до двух компонент, и их наконец можно увидеть и заметить группы.  
  _EN:_ Squash it down to two components, and you can finally see it, and spot groups.
- **s7.c13**: Как и K-means, PCA чувствителен к единицам измерения. Рубли заглушают проценты.  
  _Spoken:_ Как и кей-минс, метод главных компонент чувствителен к единицам измерения. Рубли заглушают проценты.  
  _EN:_ Like K-means, PCA is sensitive to units. Pounds swamp percentages.
  
  **Note:** Caption: "Like K-means, PCA is sensitive to units. Roubles drown out percentages." (spoken: "Like K-means, the principal component method…")
- **s7.c14**: Сначала стандартизируйте признаки.  
  _EN:_ Standardise your features first.
- **s8.c15**: Подвох в том, что каждая компонента — смесь исходных столбцов, поэтому её труднее объяснить.  
  _EN:_ The catch: each component is a blend of the original columns, so it's harder to explain.
- **s8.c16**: И PCA находит только прямолинейные закономерности.  
  _Spoken:_ И метод главных компонент находит только прямолинейные закономерности.  
  _EN:_ And PCA only finds straight-line patterns.
- **s9.c17**: Итак: найдите направления наибольшего разброса, оставьте несколько первых и сначала масштабируйте.  
  _EN:_ Recap: find the directions of most spread, keep the top few, and scale first.
- **s9.c18**: Подписывайтесь, чтобы увидеть машинное обучение наглядно.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

Russian:

> PCA: меньше столбцов, та же история.
>
> Многие столбцы говорят почти одно и то же, например рост и размах рук. Метод главных компонент (PCA) находит направление, в котором данные разбросаны сильнее всего, и проецирует на него каждую точку: одно число вместо двух, и сохраняется 96 % разброса.
>
> На 1797 рукописных цифрах (8 × 8 пикселей, то есть 64 столбца) 10 компонент сохраняют 74 % разброса, а уже двух хватает, чтобы увидеть, как цифры собираются в группы.
>
> Два предостережения: сначала стандартизируйте признаки, иначе верх возьмёт столбец с самыми крупными единицами; и каждая компонента — смесь исходных столбцов, поэтому её труднее объяснить.
>
> Цифры — настоящий набор данных из scikit-learn; каждое значение рассчитано и сверено со scikit-learn.
>
> #MachineLearning #DataScience #PCA #МашинноеОбучение #СнижениеРазмерности

English:

> PCA: fewer columns, same story.
>
> Many columns say almost the same thing. Height and arm span, for example. Principal component analysis finds the direction where the data spreads out most, and projects each point onto it: one number instead of two, keeping 96% of the variation.
>
> On 1,797 handwritten digits (8×8 pixels, so 64 columns), 10 components keep 74% of the variation, and just 2 are enough to see the digits form groups.
>
> Two cautions: standardise first, or the column with the biggest units takes over, and remember each component is a blend of the original columns, so it's harder to explain.
>
> The digits are scikit-learn's real dataset; every figure is computed and cross-checked against scikit-learn.
>
> #MachineLearning #DataScience #PCA #DimensionalityReduction #Apprenticeships
