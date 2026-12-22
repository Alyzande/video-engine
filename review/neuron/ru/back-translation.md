# Back-translation: The neuron (16r, Russian)

Each line: the Russian text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "вы". The grower is "тепличница" (Russian needs a gender); the vents are "форточки". Bias is "смещение", perceptron "перцептрон". ReLU is spoken "рэлу"; captions keep "ReLU".

No references to other videos in this lesson.

- **lesson.title**: Нейрон  
  _EN:_ The neuron
- **lesson.titleHighlight**: Нейрон  
  _EN:_ neuron
- **category**: Глубокое обучение  
  _EN:_ Deep learning
- **thumb.title**: Кирпичик нейронных сетей  
  _EN:_ The building block of neural networks
- **thumb.highlight**: нейронных сетей  
  _EN:_ neural networks
- **thumb.tagline**: Машинное обучение наглядно  
  _EN:_ Machine learning, visualised
- **obj.1**: Описать нейрон: взвешенные входы, смещение, сумма и функция активации.  
  _EN:_ Describe a neuron: weighted inputs, a bias, a sum and an activation function.
- **obj.2**: Объяснить, что один нейрон проводит прямую границу и учится, сдвигая веса после ошибок.  
  _EN:_ Explain that a single neuron draws a straight-line boundary and learns by nudging its weights after mistakes.
- **obj.3**: Сравнить ступенчатую, сигмоидную и ReLU-активации и понять, почему некоторым закономерностям нужен не один нейрон.  
  _EN:_ Compare step, sigmoid and ReLU activations, and see why some patterns need more than one neuron.
- **stage.hook**: Вопрос  
  _EN:_ The question
- **stage.definition**: Внутри нейрона  
  _EN:_ Inside a neuron
- **stage.principle**: Функция активации  
  _EN:_ The activation function
- **stage.mechanism**: Обучение  
  _EN:_ Learning
- **stage.configuration**: Плавные активации  
  _EN:_ Smoother activations
- **stage.limitations**: Одной прямой мало  
  _EN:_ One line is not enough
- **stage.summary**: Итоги  
  _EN:_ Recap
- **axis.temp**: ТЕМПЕРАТУРА (°C)  
  _EN:_ TEMPERATURE (°C)
- **axis.hum**: ВЛАЖНОСТЬ (%)  
  _EN:_ HUMIDITY (%)
- **axis.sum**: СУММА  
  _EN:_ SUM
- **legend.open**: ОТКРЫТА  
  _EN:_ VENT OPENED
- **legend.closed**: ЗАКРЫТА  
  _EN:_ KEPT CLOSED
- **hud.hours**: ЧАСОВ  
  _EN:_ HOURS
- **hud.opened**: ОТКРЫТО  
  _EN:_ VENT OPENED
- **hud.perceptron**: ПЕРЦЕПТРОН · 1958  
  _EN:_ PERCEPTRON · 1958
- **hud.pass**: ПРОХОД  
  _EN:_ PASS
- **hud.wrong**: ОШИБОЧНЫХ ЧАСОВ  
  _EN:_ WRONG HOURS
- **hud.right**: ВЕРНЫХ ЧАСОВ  
  _EN:_ HOURS RIGHT
- **hud.oneLine**: ОДНА ПРЯМАЯ  
  _EN:_ ONE LINE
- **hud.network**: 3 НЕЙРОНА  
  _EN:_ 3 NEURONS
- **dia.temp**: ТЕМП.  
  _EN:_ TEMP
- **dia.hum**: ВЛАЖН.  
  _EN:_ HUMIDITY
- **dia.weight**: ВЕС  
  _EN:_ WEIGHT
- **dia.bias**: СМЕЩЕНИЕ  
  _EN:_ BIAS
- **dia.sum**: СУММА  
  _EN:_ SUM
- **dia.activation**: СТУПЕНЬ  
  _EN:_ STEP
- **dia.output**: ВЫХОД  
  _EN:_ OUTPUT
- **dia.open**: ОТКР.  
  _EN:_ OPEN
- **dia.closed**: ЗАКР.  
  _EN:_ CLOSED
- **eq.sum**: сумма  
  _EN:_ sum
- **eq.temp**: темп  
  _EN:_ temp
- **eq.hum**: влажность  
  _EN:_ humidity
- **eq.w2**: 0,35  
  _EN:_ 0.35
- **eq.b**:  − 51,5  
  _EN:_  − 51.5
- **fn.step**: Ступенька  
  _EN:_ Step
- **fn.sigmoid**: Сигмоида  
  _EN:_ Sigmoid
- **fn.relu**: ReLU  
  _EN:_ ReLU
- **s1.label**: Вопрос  
  _EN:_ The question
- **s1.title**: Нейрон  
  _EN:_ The neuron
- **s1.highlight**: Нейрон  
  _EN:_ neuron
- **s1.c1**: Тепличница открывает форточки теплицы, когда становится слишком жарко или слишком влажно. Вот {n} часов её решений.  
  _EN:_ A grower opens the greenhouse vents when it gets too warm or too humid. Here are {n} hours of their decisions.
- **s1.c2**: Может ли один искусственный нейрон научиться понимать, когда открывать форточки?  
  _EN:_ Can one artificial neuron learn when to open the vents?
- **s2.label**: Внутри нейрона  
  _EN:_ Inside a neuron
- **s2.title**: Внутри нейрона  
  _EN:_ Inside a neuron
- **s2.highlight**: нейрона  
  _EN:_ neuron
- **s2.c3**: Нейрон берёт свои входы, умножает каждый на вес, складывает их и добавляет смещение.  
  _EN:_ A neuron takes its inputs, multiplies each by a weight, adds them up, and adds a bias.
- **s2.c4**: Веса говорят, насколько важен каждый вход. Смещение сдвигает точку, где нейрон включается.  
  _EN:_ The weights say how much each input matters. The bias shifts the point where it switches on.
- **s3.label**: Функция активации  
  _EN:_ The activation function
- **s3.title**: Затем функция активации  
  _EN:_ Then an activation function
- **s3.highlight**: активации  
  _EN:_ activation
- **s3.c5**: Затем сумма проходит через функцию активации. Самая простая — ступенька: ниже нуля форточки закрыты, выше нуля — открыты.  
  _EN:_ The sum then goes through an activation function. The simplest is a step: below zero, keep the vents closed; above zero, open them.
- **s3.c6**: Это перцептрон, одна из первых идей нейронных сетей, из 1950-х годов.  
  _EN:_ This is a perceptron, one of the first neural network ideas, from the 1950s.
- **s4.label**: Что он рисует  
  _EN:_ What it draws
- **s4.title**: Один нейрон — одна прямая  
  _EN:_ One neuron, one straight line
- **s4.highlight**: одна прямая  
  _EN:_ straight line
- **s4.c7**: На графике один нейрон проводит прямую линию. С одной стороны открыто, с другой закрыто.  
  _EN:_ On a chart, a single neuron draws a straight line. Open on one side, closed on the other.
- **s5.label**: Обучение  
  _EN:_ Learning
- **s5.title**: Учится на ошибках  
  _EN:_ Learning from mistakes
- **s5.highlight**: ошибках  
  _EN:_ mistakes
- **s5.c8**: Он учится на ошибках. Каждый раз, когда он ошибается в каком-то часе, он слегка сдвигает веса, и прямая смещается.  
  _EN:_ It learns from mistakes. Each time it gets an hour wrong, it nudges the weights, and the line moves.
- **s5.c9**: После {epochs} проходов по данным он верно угадывает {accuracy} часов.  
  _EN:_ After {epochs} passes through the data, it gets {accuracy} of the hours right.
- **s6.label**: Плавные активации  
  _EN:_ Smoother activations
- **s6.title**: Более плавные активации  
  _EN:_ Smoother activations
- **s6.highlight**: плавные  
  _EN:_ Smoother
- **s6.c10**: Современные сети используют более плавные функции активации. Сигмоида даёт вероятность; сигмоидный нейрон — это и есть логистическая регрессия.  
  _EN:_ Modern networks use smoother activation functions. The sigmoid gives a probability; a sigmoid neuron is exactly logistic regression.
- **s6.c11**: ReLU, которая оставляет положительные значения и обнуляет остальные, чаще всего используется в современных сетях.  
  _Spoken:_ Рэлу, которая оставляет положительные значения и обнуляет остальные, чаще всего используется в современных сетях.  
  _EN:_ ReLU, which keeps positive values and zeroes the rest, is the most common inside today's networks.
- **s7.label**: Одной прямой мало  
  _EN:_ One line is not enough
- **s7.title**: Одной прямой мало  
  _EN:_ One line is not enough
- **s7.highlight**: мало  
  _EN:_ not enough
- **s7.c12**: Но один нейрон может провести только одну прямую. Некоторым закономерностям нужно больше.  
  _EN:_ But one neuron can only draw one straight line. Some patterns need more.
- **s7.c13**: Соедините нейроны в слои, и прямые сложатся в кривые и области. Это нейронная сеть.  
  _EN:_ Connect neurons in layers, and the lines combine into curves and regions. That's a neural network.
- **s8.label**: Итоги  
  _EN:_ Recap
- **s8.title**: Нейрон коротко  
  _EN:_ The neuron in short
- **s8.highlight**: коротко  
  _EN:_ in short
- **s8.i1**: Взвесить входы, добавить смещение  
  _EN:_ Weigh the inputs, add a bias
- **s8.i2**: Пропустить сумму через функцию активации  
  _EN:_ Pass the sum through an activation function
- **s8.i3**: Один нейрон проводит одну прямую  
  _EN:_ One neuron draws one straight line
- **s8.i4**: Для сложных задач — нейроны в несколько слоёв  
  _EN:_ Stack neurons in layers for harder problems
- **s8.c14**: Итак: взвесьте входы, добавьте смещение, пропустите сумму через функцию активации. Для сложных задач соединяйте нейроны в слои.  
  _EN:_ Recap: weigh the inputs, add a bias, pass it through an activation function. Stack neurons in layers for harder problems.
- **s8.c15**: Подписывайтесь, чтобы увидеть машинное обучение наглядно.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

Russian:

> Кирпичик нейронных сетей удивительно прост.
>
> Один искусственный нейрон учится по 120 часам температуры и влажности понимать, когда тепличница открывает форточки:
>
> → Умножить каждый вход на вес и сложить
> → Добавить смещение, которое сдвигает точку включения
> → Пропустить сумму через функцию активации. Самая простая — ступенька: ниже нуля закрыто, выше нуля открыто
> → На графике это прямая: с одной стороны открыто, с другой закрыто
> → Он учится на ошибках: каждый неверный час слегка сдвигает веса, и прямая смещается
>
> После 10 проходов по данным он верно угадывает 97 % часов. Это перцептрон 1958 года.
>
> Современные сети используют более плавные активации: сигмоиду (сигмоидный нейрон — это и есть логистическая регрессия) и ReLU, самую распространённую в современных сетях.
>
> Но один нейрон может провести только одну прямую. Когда форточки открывают, если жарко или влажно, но не то и другое сразу, лучшая прямая угадывает лишь 75 %. Три нейрона в двух слоях дают 99 %. Это нейронная сеть.
>
> Данные иллюстративные. Сверено с Perceptron из scikit-learn.
>
> #MachineLearning #DeepLearning #НейронныеСети #DataScience #МашинноеОбучение

English:

> The building block of neural networks is surprisingly simple.
>
> One artificial neuron, learning when a grower opens the greenhouse vents from 120 hours of temperature and humidity:
>
> → Multiply each input by a weight and add them up
> → Add a bias, which shifts the point where it switches on
> → Pass the sum through an activation function. The simplest is a step: below zero, closed; above zero, open
> → On a chart, that's a straight line: open on one side, closed on the other
> → It learns from mistakes: each wrong hour nudges the weights and the line moves
>
> After 10 passes through the data it gets 97% of the hours right. This is the perceptron, from 1958.
>
> Modern networks use smoother activations: the sigmoid (a sigmoid neuron is exactly logistic regression) and ReLU, the most common inside today's networks.
>
> But one neuron can only draw one straight line. When the vents open if it's warm or humid but not both, the best single line gets 75% right. Three neurons in two layers get 99%. That's a neural network.
>
> Illustrative data. Cross-checked with scikit-learn's Perceptron.
>
> #MachineLearning #DeepLearning #NeuralNetworks #DataScience #MLEngineering #Apprenticeship
