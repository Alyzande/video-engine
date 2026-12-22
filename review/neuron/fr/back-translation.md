# Back-translation: The neuron (16f, French)

Each line: the French text, then the English it was translated from. Notes mark anything that differs in meaning or setting.

Address form: "vous". The grower is a woman ("une horticultrice"), as French needs a gender; the English leaves it open. Step activation is "marche", bias "biais". The equation shows 0,35 and 51,5.

No references to other videos in this lesson.

- **lesson.title**: Le neurone  
  _EN:_ The neuron
- **lesson.titleHighlight**: neurone  
  _EN:_ neuron
- **category**: Apprentissage profond  
  _EN:_ Deep learning
- **thumb.title**: La brique de base des réseaux de neurones  
  _EN:_ The building block of neural networks
- **thumb.highlight**: réseaux de neurones  
  _EN:_ neural networks
- **thumb.tagline**: Machine learning, visualisé  
  _EN:_ Machine learning, visualised
- **obj.1**: Décrire un neurone : des entrées pondérées, un biais, une somme et une fonction d'activation.  
  _EN:_ Describe a neuron: weighted inputs, a bias, a sum and an activation function.
- **obj.2**: Expliquer qu'un neurone seul trace une frontière droite et apprend en ajustant ses poids après ses erreurs.  
  _EN:_ Explain that a single neuron draws a straight-line boundary and learns by nudging its weights after mistakes.
- **obj.3**: Comparer les activations marche, sigmoïde et ReLU, et voir pourquoi certains motifs demandent plus d'un neurone.  
  _EN:_ Compare step, sigmoid and ReLU activations, and see why some patterns need more than one neuron.
- **stage.hook**: La question  
  _EN:_ The question
- **stage.definition**: Dans un neurone  
  _EN:_ Inside a neuron
- **stage.principle**: La fonction d'activation  
  _EN:_ The activation function
- **stage.mechanism**: Apprendre  
  _EN:_ Learning
- **stage.configuration**: Des activations plus douces  
  _EN:_ Smoother activations
- **stage.limitations**: Une droite ne suffit pas  
  _EN:_ One line is not enough
- **stage.summary**: Récapitulatif  
  _EN:_ Recap
- **axis.temp**: TEMPÉRATURE (°C)  
  _EN:_ TEMPERATURE (°C)
- **axis.hum**: HUMIDITÉ (%)  
  _EN:_ HUMIDITY (%)
- **axis.sum**: SOMME  
  _EN:_ SUM
- **legend.open**: OUVERTE  
  _EN:_ VENT OPENED
- **legend.closed**: FERMÉE  
  _EN:_ KEPT CLOSED
- **hud.hours**: HEURES  
  _EN:_ HOURS
- **hud.opened**: AÉRATION OUVERTE  
  _EN:_ VENT OPENED
- **hud.perceptron**: PERCEPTRON · 1958  
  _EN:_ PERCEPTRON · 1958
- **hud.pass**: PASSE  
  _EN:_ PASS
- **hud.wrong**: HEURES FAUSSES  
  _EN:_ WRONG HOURS
- **hud.right**: HEURES JUSTES  
  _EN:_ HOURS RIGHT
- **hud.oneLine**: UNE DROITE  
  _EN:_ ONE LINE
- **hud.network**: 3 NEURONES  
  _EN:_ 3 NEURONS
- **dia.temp**: TEMP.  
  _EN:_ TEMP
- **dia.hum**: HUMIDITÉ  
  _EN:_ HUMIDITY
- **dia.weight**: POIDS  
  _EN:_ WEIGHT
- **dia.bias**: BIAIS  
  _EN:_ BIAS
- **dia.sum**: SOMME  
  _EN:_ SUM
- **dia.activation**: MARCHE  
  _EN:_ STEP
- **dia.output**: SORTIE  
  _EN:_ OUTPUT
- **dia.open**: OUVERT  
  _EN:_ OPEN
- **dia.closed**: FERMÉ  
  _EN:_ CLOSED
- **eq.sum**: somme  
  _EN:_ sum
- **eq.temp**: temp  
  _EN:_ temp
- **eq.hum**: humidité  
  _EN:_ humidity
- **eq.w2**: 0,35  
  _EN:_ 0.35
- **eq.b**:  − 51,5  
  _EN:_  − 51.5
- **fn.step**: Marche  
  _EN:_ Step
- **fn.sigmoid**: Sigmoïde  
  _EN:_ Sigmoid
- **fn.relu**: ReLU  
  _EN:_ ReLU
- **s1.label**: La question  
  _EN:_ The question
- **s1.title**: Le neurone  
  _EN:_ The neuron
- **s1.highlight**: neurone  
  _EN:_ neuron
- **s1.c1**: Une horticultrice ouvre les aérations de la serre quand il fait trop chaud ou trop humide. Voici {n} heures de ses décisions.  
  _EN:_ A grower opens the greenhouse vents when it gets too warm or too humid. Here are {n} hours of their decisions.
- **s1.c2**: Un seul neurone artificiel peut-il apprendre quand ouvrir les aérations ?  
  _EN:_ Can one artificial neuron learn when to open the vents?
- **s2.label**: Dans un neurone  
  _EN:_ Inside a neuron
- **s2.title**: Dans un neurone  
  _EN:_ Inside a neuron
- **s2.highlight**: neurone  
  _EN:_ neuron
- **s2.c3**: Un neurone prend ses entrées, multiplie chacune par un poids, les additionne, puis ajoute un biais.  
  _EN:_ A neuron takes its inputs, multiplies each by a weight, adds them up, and adds a bias.
- **s2.c4**: Les poids disent combien chaque entrée compte. Le biais déplace le point où il s'active.  
  _EN:_ The weights say how much each input matters. The bias shifts the point where it switches on.
- **s3.label**: La fonction d'activation  
  _EN:_ The activation function
- **s3.title**: Puis une fonction d'activation  
  _EN:_ Then an activation function
- **s3.highlight**: activation  
  _EN:_ activation
- **s3.c5**: La somme passe ensuite par une fonction d'activation. La plus simple est une marche : en dessous de zéro, on garde les aérations fermées ; au-dessus de zéro, on les ouvre.  
  _EN:_ The sum then goes through an activation function. The simplest is a step: below zero, keep the vents closed; above zero, open them.
- **s3.c6**: C'est un perceptron, l'une des premières idées de réseau de neurones, des années 1950.  
  _EN:_ This is a perceptron, one of the first neural network ideas, from the 1950s.
- **s4.label**: Ce qu'il trace  
  _EN:_ What it draws
- **s4.title**: Un neurone, une droite  
  _EN:_ One neuron, one straight line
- **s4.highlight**: une droite  
  _EN:_ straight line
- **s4.c7**: Sur un graphique, un neurone seul trace une droite. Ouvert d'un côté, fermé de l'autre.  
  _EN:_ On a chart, a single neuron draws a straight line. Open on one side, closed on the other.
- **s5.label**: Apprendre  
  _EN:_ Learning
- **s5.title**: Apprendre de ses erreurs  
  _EN:_ Learning from mistakes
- **s5.highlight**: erreurs  
  _EN:_ mistakes
- **s5.c8**: Il apprend de ses erreurs. Chaque fois qu'il se trompe sur une heure, il ajuste un peu les poids, et la droite bouge.  
  _EN:_ It learns from mistakes. Each time it gets an hour wrong, it nudges the weights, and the line moves.
- **s5.c9**: Après {epochs} passes sur les données, il a raison pour {accuracy} des heures.  
  _EN:_ After {epochs} passes through the data, it gets {accuracy} of the hours right.
- **s6.label**: Des activations plus douces  
  _EN:_ Smoother activations
- **s6.title**: Des activations plus douces  
  _EN:_ Smoother activations
- **s6.highlight**: plus douces  
  _EN:_ Smoother
- **s6.c10**: Les réseaux modernes utilisent des fonctions d'activation plus douces. La sigmoïde donne une probabilité ; un neurone sigmoïde, c'est exactement la régression logistique.  
  _EN:_ Modern networks use smoother activation functions. The sigmoid gives a probability; a sigmoid neuron is exactly logistic regression.
- **s6.c11**: ReLU, qui garde les valeurs positives et met le reste à zéro, est la plus courante dans les réseaux d'aujourd'hui.  
  _EN:_ ReLU, which keeps positive values and zeroes the rest, is the most common inside today's networks.
- **s7.label**: Une droite ne suffit pas  
  _EN:_ One line is not enough
- **s7.title**: Une droite ne suffit pas  
  _EN:_ One line is not enough
- **s7.highlight**: ne suffit pas  
  _EN:_ not enough
- **s7.c12**: Mais un neurone ne peut tracer qu'une seule droite. Certains motifs demandent plus.  
  _EN:_ But one neuron can only draw one straight line. Some patterns need more.
- **s7.c13**: Reliez des neurones en couches, et les droites se combinent en courbes et en régions. C'est un réseau de neurones.  
  _EN:_ Connect neurons in layers, and the lines combine into curves and regions. That's a neural network.
- **s8.label**: Récapitulatif  
  _EN:_ Recap
- **s8.title**: Le neurone en bref  
  _EN:_ The neuron in short
- **s8.highlight**: en bref  
  _EN:_ in short
- **s8.i1**: Pondérer les entrées, ajouter un biais  
  _EN:_ Weigh the inputs, add a bias
- **s8.i2**: Passer la somme dans une fonction d'activation  
  _EN:_ Pass the sum through an activation function
- **s8.i3**: Un neurone trace une droite  
  _EN:_ One neuron draws one straight line
- **s8.i4**: Empiler des neurones en couches pour les problèmes plus durs  
  _EN:_ Stack neurons in layers for harder problems
- **s8.c14**: En bref : pondérez les entrées, ajoutez un biais, passez le tout dans une fonction d'activation. Empilez des neurones en couches pour les problèmes plus durs.  
  _EN:_ Recap: weigh the inputs, add a bias, pass it through an activation function. Stack neurons in layers for harder problems.
- **s8.c15**: Abonnez-vous pour plus de machine learning, visualisé.  
  _EN:_ Follow for more machine learning, visualised.

**linkedin.post**

French:

> La brique de base des réseaux de neurones est étonnamment simple.
>
> Un neurone artificiel apprend quand une horticultrice ouvre les aérations de sa serre, à partir de 120 heures de température et d'humidité :
>
> → Multiplier chaque entrée par un poids et additionner
> → Ajouter un biais, qui déplace le point où il s'active
> → Passer la somme dans une fonction d'activation. La plus simple est une marche : en dessous de zéro, fermé ; au-dessus, ouvert
> → Sur un graphique, c'est une droite : ouvert d'un côté, fermé de l'autre
> → Il apprend de ses erreurs : chaque heure fausse ajuste les poids et la droite bouge
>
> Après 10 passes sur les données, il a raison pour 97 % des heures. C'est le perceptron, de 1958.
>
> Les réseaux modernes utilisent des activations plus douces : la sigmoïde (un neurone sigmoïde, c'est exactement la régression logistique) et ReLU, la plus courante dans les réseaux d'aujourd'hui.
>
> Mais un neurone ne peut tracer qu'une seule droite. Quand les aérations s'ouvrent s'il fait chaud ou humide, mais pas les deux, la meilleure droite n'a raison que dans 75 % des cas. Trois neurones sur deux couches atteignent 99 %. C'est un réseau de neurones.
>
> Données illustratives. Vérifié avec le Perceptron de scikit-learn.
>
> #MachineLearning #DeepLearning #RéseauxDeNeurones #DataScience #IntelligenceArtificielle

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
