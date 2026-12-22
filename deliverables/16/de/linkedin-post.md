Der Baustein neuronaler Netze ist überraschend einfach.

Ein künstliches Neuron lernt aus 120 Stunden Temperatur und Luftfeuchte, wann eine Gärtnerin die Lüftung ihres Gewächshauses öffnet:

→ Jede Eingabe mit einem Gewicht multiplizieren und aufaddieren
→ Einen Bias addieren, der den Punkt verschiebt, an dem es anspringt
→ Die Summe durch eine Aktivierungsfunktion schicken. Die einfachste ist eine Stufe: unter null zu, über null auf
→ In einem Diagramm ist das eine gerade Linie: auf der einen Seite auf, auf der anderen zu
→ Es lernt aus Fehlern: Jede falsche Stunde stupst die Gewichte an, und die Linie verschiebt sich

Nach 10 Durchläufen durch die Daten liegt es bei 97 % der Stunden richtig. Das ist das Perzeptron von 1958.

Moderne Netze nutzen weichere Aktivierungen: die Sigmoidfunktion (ein Sigmoid-Neuron ist genau die logistische Regression) und ReLU, die in heutigen Netzen am häufigsten ist.

Aber ein Neuron kann nur eine gerade Linie ziehen. Wenn die Lüftung aufgeht, sobald es warm oder feucht ist, aber nicht beides, liegt die beste einzelne Linie nur zu 75 % richtig. Drei Neuronen in zwei Schichten schaffen 99 %. Das ist ein neuronales Netz.

Illustrative Daten. Gegengeprüft mit dem Perceptron von scikit-learn.

#MachineLearning #DeepLearning #NeuronaleNetze #DataScience #KünstlicheIntelligenz
