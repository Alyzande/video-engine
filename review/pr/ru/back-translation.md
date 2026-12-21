# Back-translation: Precision and Recall (4r, Russian)

Each line: the Russian text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "вы". Precision is "точность", recall "полнота" (the standard Russian terms). Because "точность" is taken, accuracy is said "доля верных ответов" (share of correct answers) and kept as "ACCURACY" on screen. F1 is said "эф-один".

- **lesson.title**: Точность и полнота  
  _EN:_ Precision and Recall
- **lesson.titleHighlight**: полнота  
  _EN:_ Recall
- **category**: Оценка моделей  
  _EN:_ Model evaluation
- **thumb.title**: Почему 99 % верных ответов могут ничего не стоить  
  _EN:_ Why 99% accuracy can be useless
  
  **Note:** "Why 99% correct answers can be worth nothing."
- **thumb.highlight**: 99 % верных ответов  
  _EN:_ 99% accuracy
- **thumb.tagline**: Машинное обучение наглядно  
  _EN:_ Machine learning, visualised
- **obj.1**: Объяснить, почему доля верных ответов (accuracy) обманчива, когда один класс редок.  
  _EN:_ Explain why accuracy misleads when one class is rare.
- **obj.2**: Вычислять точность и полноту по матрице ошибок.  
  _EN:_ Compute precision and recall from a confusion matrix.
- **obj.3**: Выбирать порог по цене ложных срабатываний и пропусков; обобщать мерой F1.  
  _EN:_ Choose a cut-off from the costs of false positives and false negatives; summarise with F1.
- **stage.hook**: Вопрос  
  _EN:_ The question
- **stage.definition**: Идея  
  _EN:_ The idea
- **stage.principle**: Метрики  
  _EN:_ The metrics
- **stage.mechanism**: Порог  
  _EN:_ The cut-off
- **stage.configuration**: Компромисс  
  _EN:_ Trade-off
- **stage.application**: На практике  
  _EN:_ In practice
- **stage.limitations**: Ограничения  
  _EN:_ Limitations
- **stage.summary**: Итоги  
  _EN:_ Recap
- **hud.never**: ACCURACY  
  _EN:_ ACCURACY
- **hud.precision**: ТОЧНОСТЬ  
  _EN:_ PRECISION
- **hud.recall**: ПОЛНОТА  
  _EN:_ RECALL
- **hud.precisionWord**: Точность  
  _EN:_ Precision
- **hud.recallWord**: Полнота  
  _EN:_ Recall
- **grid.tp**: TP  
  _EN:_ TP
- **grid.fp**: FP  
  _EN:_ FP
- **grid.fn**: FN  
  _EN:_ FN
- **grid.tn**: TN  
  _EN:_ TN
- **grid.fraud**: МОШЕННИЧЕСТВО  
  _EN:_ FRAUD
- **grid.good**: ЧИСТЫЕ  
  _EN:_ GOOD
  
  **Note:** "CLEAN" (legitimate payments).
- **grid.flagged**: ПОМЕЧЕНЫ  
  _EN:_ FLAGGED
- **grid.notFlagged**: НЕ ПОМЕЧЕНЫ  
  _EN:_ NOT FLAGGED
- **eq.precision**: точность  
  _EN:_ precision
- **eq.recall**: полнота  
  _EN:_ recall
- **curve.good**: Честные платежи  
  _EN:_ Good payments
- **curve.fraud**: Мошенничество  
  _EN:_ Fraud
- **curve.cutoff**: ПОРОГ  
  _EN:_ CUT-OFF
- **axis.score**: Оценка риска  
  _EN:_ Risk score
- **axis.recall**: Полнота  
  _EN:_ Recall
- **axis.precision**: Точность  
  _EN:_ Precision
- **card.spam.title**: Спам-фильтр  
  _EN:_ Spam filter
- **card.spam.tag**: ТОЧНОСТЬ  
  _EN:_ PRECISION
- **card.spam.body**: Ложная тревога отправляет настоящее письмо в корзину.  
  _EN:_ A false alarm bins a real email.
- **card.screen.title**: Скрининг диабета  
  _EN:_ Diabetes screening
- **card.screen.tag**: ПОЛНОТА  
  _EN:_ RECALL
- **card.screen.body**: Ложная тревога — это повторный анализ. Пропущенный случай останется без лечения.  
  _EN:_ A false alarm means a second test. A missed case goes untreated.
- **s2.label**: Четыре исхода  
  _EN:_ Four outcomes
- **s2.title**: Разделите прогнозы на четыре группы  
  _EN:_ Split the predictions four ways
- **s2.highlight**: четыре группы  
  _EN:_ four ways
- **s3.label**: Точность  
  _EN:_ Precision
- **s3.title**: Сколько из помеченных?  
  _EN:_ Of those flagged, how many?
- **s3.highlight**: помеченных  
  _EN:_ flagged
- **s4.label**: Полнота  
  _EN:_ Recall
- **s4.title**: Какая доля поймана?  
  _EN:_ Of all fraud, how much caught?
  
  **Note:** "What share is caught?" (shorter, to fit one line above the formula).
- **s4.highlight**: поймана  
  _EN:_ caught
- **s5.label**: Порог  
  _EN:_ The cut-off
- **s5.title**: Выберите порог  
  _EN:_ Choose the cut-off
- **s5.highlight**: порог  
  _EN:_ cut-off
- **s6.label**: Компромисс  
  _EN:_ Trade-off
- **s6.title**: Обе сразу не максимизировать  
  _EN:_ You can't max out both
- **s6.highlight**: Обе  
  _EN:_ both
- **s7.label**: На практике  
  _EN:_ In practice
- **s7.title**: Какая ошибка дороже?  
  _EN:_ Which mistake costs more?
- **s7.highlight**: дороже  
  _EN:_ costs more
- **s8.label**: Одно число  
  _EN:_ One number
- **s8.title**: Мера F1  
  _EN:_ The F1 score
- **s8.highlight**: F1  
  _EN:_ F1
- **s9.label**: Итоги  
  _EN:_ Recap
- **s9.title**: Точность и полнота коротко  
  _EN:_ Precision and recall in short
- **s9.highlight**: коротко  
  _EN:_ in short
- **s9.i1**: Accuracy обманчива, когда один класс редок  
  _EN:_ Accuracy misleads when one class is rare
- **s9.i2**: Точность: сколько из помеченных помечены верно  
  _EN:_ Precision: of those flagged, how many were right
- **s9.i3**: Полнота: сколько из всех положительных найдено  
  _EN:_ Recall: of all positives, how many were caught
- **s9.i4**: Ставьте порог по цене каждой ошибки  
  _EN:_ Set the cut-off by the cost of each mistake
- **s1.c1**: Представьте {n} платежей по картам, и {fraud} из них — мошеннические.  
  _EN:_ Imagine {n} card payments, and {fraud} of them are fraud.
- **s1.c2**: Модель, которая всегда говорит «не мошенничество», права в {baseline} случаев, и совершенно бесполезна.  
  _EN:_ A model that says "never fraud" is {baseline} accurate, and completely useless.
  
  **Note:** "…is right in 99% of cases, and completely useless."
- **s2.c3**: Поэтому разделите прогнозы на четыре группы.  
  _EN:_ So split the predictions four ways.
- **s2.c4**: Пойманное мошенничество: истинно положительные. Помеченные честные платежи: ложно положительные.  
  _EN:_ Fraud caught: true positives. Good payments flagged: false positives.
- **s2.c5**: Пропущенное мошенничество: ложно отрицательные. А нетронутые честные платежи: истинно отрицательные.  
  _EN:_ Fraud missed: false negatives. And good payments left alone: true negatives.
- **s3.c6**: Точность спрашивает: из помеченных платежей сколько действительно мошеннические?  
  _EN:_ Precision asks: of the payments we flagged, how many really were fraud?
- **s3.c7**: Здесь {tp} из {flagged}: {precision}.  
  _EN:_ Here, {tp} of {flagged}: {precision}.
- **s4.c8**: Полнота спрашивает: какую часть всего мошенничества мы поймали?  
  _EN:_ Recall asks: of all the fraud, how much did we catch?
- **s4.c9**: Здесь {tp} из {positives}: {recall}.  
  _EN:_ Here, {tp} of {positives}: {recall}.
- **s5.c10**: Модель даёт каждому платежу оценку риска, а порог выбираем мы.  
  _EN:_ The model gives each payment a risk score, and we choose the cut-off.
- **s5.c11**: Понизьте его, и мы поймаем больше мошенничества, но пометим больше честных клиентов.  
  _EN:_ Lower it, and we catch more fraud, but flag more good customers.
- **s5.c12**: Повысьте его, и мы пометим меньше честных клиентов, но пропустим больше мошенничества.  
  _EN:_ Raise it, and we flag fewer good customers, but miss more fraud.
- **s6.c13**: Обычно обе метрики сразу не максимизировать. Эта кривая показывает компромисс.  
  _EN:_ You can't usually max out both. This curve shows the trade-off.
- **s7.c14**: Спам-фильтру нужна высокая точность, чтобы настоящие письма не попадали в корзину.  
  _EN:_ A spam filter needs high precision, so real emails aren't binned.
- **s7.c15**: Скринингу частой болезни, например диабета, нужна высокая полнота: ложная тревога — это повторный анализ, а пропущенный случай останется без лечения.  
  _EN:_ Screening for a common condition, like diabetes, needs high recall: a false alarm means a second test, but a missed case goes untreated.
- **s8.c16**: Чтобы свести обе метрики к одному числу, используйте меру F1, баланс между ними.  
  _Spoken:_ Чтобы свести обе метрики к одному числу, используйте меру эф-один, баланс между ними.  
  _EN:_ To sum up both in one number, use the F1 score, a balance of the two.
- **s8.c17**: Здесь F1 равна {f1}.  
  _Spoken:_ Здесь эф-один равна {f1}.  
  _EN:_ Here, F1 is {f1}.
- **s9.c18**: Итак: доля верных ответов может обманывать, когда один класс редок.  
  _EN:_ Recap: accuracy can mislead when one class is rare.
- **s9.c19**: Проверяйте точность и полноту и выбирайте порог по цене каждой ошибки.  
  _EN:_ Check precision and recall, and choose the cut-off for the cost of each mistake.
- **s9.c20**: Подписывайтесь, чтобы увидеть машинное обучение наглядно.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

Russian:

> Почему 99 % верных ответов могут ничего не стоить.
>
> Среди 1000 платежей по картам 10 мошеннических. Модель, которая никогда ничего не помечает, права в 99 % случаев и не ловит ничего.
>
> Точность (precision) спрашивает: из помеченных платежей сколько действительно мошеннические? Полнота (recall) спрашивает: какую часть всего мошенничества мы поймали? Сдвигая порог, мы меняем одно на другое, поэтому выбирайте его по цене каждой ошибки: спам-фильтру нужна точность, скринингу болезни вроде диабета — полнота.
>
> Каждое число в видео взято из настоящего запуска и сверено со scikit-learn.
>
> #MachineLearning #DataScience #ModelEvaluation #МашинноеОбучение #Классификация

English:

> Why 99% accuracy can be useless.
>
> In 1,000 card payments with 10 frauds, a model that never flags anything is 99% accurate, and catches nothing.
>
> Precision asks: of the payments we flagged, how many were really fraud? Recall asks: of all the fraud, how much did we catch? Moving the cut-off trades one for the other, so choose it by the cost of each mistake: a spam filter needs precision, screening for a condition like diabetes needs recall.
>
> Every count in the video comes from a real run, cross-checked against scikit-learn.
>
> #MachineLearning #DataScience #ModelEvaluation #Classification #Apprenticeships
