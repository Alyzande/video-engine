EUR = "Setting: euros (€) with the same figures as the English pounds; rents of about €15 per m² a month are realistic in large French and German cities."
RUB = "Setting: roubles (₽). The Russian video uses its own copy of the data with every money amount ×100 (same flats, same fit, R² unchanged), and shows whole roubles where English shows pence. Axis ticks show the number only; the axis title gives the currency (₽)."
NOREF = 'The English line "Forests fix that, in another video" is translated without "in another video" (no references to other videos).'
EURL = "Setting: euros (€), same figures as the English pounds (monthly spend €15–80)."
RUBL = "Setting: roubles (₽). The Russian video uses its own copy of the data with every spend amount ×100 (same customers and splits); 4-digit amounts are written without a thousands space."
EURP = "Setting: the spend example is relabelled in euros (€). Only the PC1 weights are shown, so no figures change."
RUBP = "Setting: the spend example is relabelled in roubles (₽). Only the PC1 weights are shown; in roubles the spend column would dominate even more, so the point holds."
HEAD = {
 "linreg": {"fr": [EUR, 'Address form: "vous". "R squared" is said "R carré".'], "de": [EUR, 'Address form: "du". "R squared" is said "R-Quadrat".'],
            "ru": [RUB, 'Address form: "вы". "R squared" is said "эр квадрат".']},
 "gd": {"fr": [EUR, 'Address form: "vous". "Mini-batch" is "mini-lot".'], "de": [EUR, 'Address form: "du". "Mini-Batch" is kept (usual in German ML), explained once as "kleiner Zufallsstapel".'],
        "ru": [RUB, 'Address form: "вы". "Mini-batch" is "мини-батч" (usual in Russian ML), explained once as "небольшая случайная выборка".']},
 "pr": {"fr": ['Address form: "vous". Accuracy is "exactitude", precision "précision", recall "rappel"; the grid uses the French abbreviations VP, FP, FN, VN.'],
        "de": ['Address form: "du". Accuracy is "Genauigkeit"; "Precision" and "Recall" stay in English, as is usual in German ML (they are easily confused in translation).'],
        "ru": ['Address form: "вы". Precision is "точность", recall "полнота" (the standard Russian terms). Because "точность" is taken, accuracy is said "доля верных ответов" (share of correct answers) and kept as "ACCURACY" on screen. F1 is said "эф-один".']},
}
HEAD.update({
 "dtree": {"fr": ['Address form: "vous". Overfitting is "surapprentissage"; Gini impurity "impureté de Gini". No money in this video.', NOREF],
           "de": ['Address form: "du". "Overfitting" stays in English (usual in German ML); Gini impurity is "Gini-Unreinheit".', NOREF],
           "ru": ['Address form: "вы". Overfitting is "переобучение"; Gini impurity "неоднородность Джини".', NOREF]},
 "leak": {"fr": [EURL, 'Address form: "vous". Data leakage is "fuite de données".'],
          "de": [EURL, 'Address form: "du". "Data Leakage", "Overfitting", "Split" and "Accuracy" stay in English (usual in German ML).'],
          "ru": [RUBL, 'Address form: "вы". Data leakage is "утечка данных"; accuracy is "доля верных (ответов)", as in the precision and recall video.']},
 "pca": {"fr": [EURP, 'Address form: "vous". PCA is "ACP" (analyse en composantes principales); PC1/PC2 are "CP1/CP2".'],
         "de": [EURP, 'Address form: "du". PCA keeps the English abbreviation, as is usual in German ("Hauptkomponentenanalyse" in full).'],
         "ru": [RUBP, 'Address form: "вы". PCA stays "PCA" on screen; it is spoken in full as "метод главных компонент". PC1/PC2 are "ГК1/ГК2" (главная компонента). K-means is said "кей-минс".']},
})

NOTES = {
 "linreg": {
  "fr": {"hud.intercept": '"ORIGINE" is short for "ordonnée à l\'origine" (intercept), to fit the panel.', "s9.c18": '"Paris" means "bets" (guesses).'},
  "de": {"hud.intercept": '"ACHSENABSCHN." is short for "Achsenabschnitt" (intercept), to fit the panel.', "s9.c18": '"geraten" means "guessed".'},
  "ru": {"s4.title": '"Add up the squared errors" (shorter than "Square the errors, add them up", to fit one line).', "hud.intercept": '"СВОБ. ЧЛЕН" is short for "свободный член" (intercept), to fit the panel.',
         "s6.c11": '"Here the slope is 1,484 roubles per square metre."', "s6.c12": '"So each extra square metre adds about 1,484 roubles a month to the rent." (English rounds to £15; in roubles the whole number is already round.)',
         "s7.c13": '"A 75 m² flat should rent for about 154,000 roubles."', "s9.c18": '"…are guesses."',
         "linkedin.post": "Figures in roubles: about 1,484 ₽ per extra m² a month."},
 },
 "gd": {
  "fr": {"linkedin.post": '"à un centime par mètre carré près" = "within a cent per square metre".'},
  "de": {"linkedin.post": '"bis auf einen Cent pro Quadratmeter genau" = "accurate to a cent per square metre".'},
  "ru": {"s6.c12": '"After 32 steps its slope differs from the formula\'s exact answer by less than 0.93 roubles per m²." (= the English £0.01, ×100.)',
         "s5.small": '"TOO LITTLE" / "TOO MUCH": the learning rate (скорость) is too low or too high.',
         "linkedin.post": '"с точностью до рубля" = "to within a rouble" (English: "within a penny").'},
 },
 "pr": {
  "ru": {"thumb.title": '"Why 99% correct answers can be worth nothing."', "s1.c2": '"…is right in 99% of cases, and completely useless."',
         "grid.good": '"CLEAN" (legitimate payments).', "s4.title": '"What share is caught?" (shorter, to fit one line above the formula).'},
 },
}
NOTES.update({
 "dtree": {"ru": {"axis.accuracy": '"Share correct" (accuracy).', "s5.c10": '"Route longer than 30.3 km, and more than 35 stops? Most likely late."'}},
 "leak": {
  "fr": {"col.signup": '"SIGNED UP".', "col.left": '"LEFT?"', "pile.train": '"ENTRAÎN." is short for "entraînement" (training), to fit beside the validation pile.',
         "hud.trainErr": '"TRAINING ERROR", abbreviated to fit the panel.', "mean.all": '"OVERALL MEAN" (shorter, to fit the chart).', "mean.train": '"TRAINING MEAN", abbreviated to fit the chart.'},
  "de": {"col.signup": '"SINCE" (signup month).', "col.spend": '"UMSATZ" = revenue/spend per customer.', "col.closed": '"CANCELLED" (date of cancellation).', "col.left": '"GONE?"', "mean.all": '"MEAN, OVERALL" (shorter, to fit the chart).', "mean.train": '"MEAN, TRAINING" (shorter, to fit the chart).'},
  "ru": {"col.signup": '"START" (signup month).', "plan.basic": '"Start" / "Plus" (plan names).', "s8.title": '"Three piles, not two."', "s7.title": '"The answer in a mask."', "mean.all": '"MEAN OVER ALL" (shorter, to fit the chart).', "mean.train": '"TRAINING MEAN" (shorter, to fit the chart).'},
 },
 "pca": {
  "fr": {"s7.title": '"Euros crush percentages."'},
  "de": {"s7.title": '"Euros crush percentages."'},
  "ru": {"s7.title": '"Roubles drown out percentages."', "s7.c13": 'Caption: "Like K-means, PCA is sensitive to units. Roubles drown out percentages." (spoken: "Like K-means, the principal component method…")'},
 },
})

NOPR = 'The English line "Choose the cut-off the way we did for precision and recall: by the cost of each mistake" is translated as "Choose the cut-off by the cost of each mistake" (no references to other videos).'
KM = ("Setting: kilometres. The French, German and Russian videos use their own copy of the car data with every distance "
      "×1.609344 (same cars and ages, rounded to 100 km). The nearest car is still A in raw units and B after standardising; "
      "unscaled gradient descent takes 224 steps instead of 88 (5 when standardised, as in English), and the taxi has 500,000 km. "
      "The mileage axis title says \"thousands of km\", so its ticks show the number only.")
HEAD.update({
 "logreg": {"fr": ['Address form: "vous". Log loss stays "log loss" (usual in French ML); the cut-off is "seuil"; expected goals "buts attendus (xG)". No money or units to change (metres).', NOPR],
            "de": ['Address form: "du". "Log Loss", "Odds" and "Expected Goals" stay in English (usual in German ML and football); the sigmoid is "Sigmoidfunktion", the cut-off "Schwellenwert".', NOPR],
            "ru": ['Address form: "вы". The sigmoid is "сигмоида", the cut-off "порог". Log loss is "LOG LOSS" on screen and in captions, spoken as "логарифмическая функция потерь"; the S-shaped curve is spoken "в форме буквы эс". Expected goals are "ожидаемые голы (xG)".', NOPR]},
 "scaling": {"fr": [KM, 'Address form: "vous". Feature scaling is "mise à l\'échelle des variables"; the scaler stays "scaler". The table in the last scene shows spend in euros, as in the data-leakage video.'],
             "de": [KM, 'Address form: "du". "Feature Scaling" and "Scaler" stay in English (usual in German ML). The table in the last scene shows spend in euros, as in the data-leakage video.'],
             "ru": [KM, 'Address form: "вы". The scaler is "скейлер". Cars A and B are spoken "А" and "Бэ" (Russian letter names); on screen they stay A and B. K-means and PCA stay in Latin on screen and are spoken "кей-минс" and "метод главных компонент". The table in the last scene shows spend in roubles (×100 data), as in the data-leakage video.']},
 "overfit": {"fr": ['Address form: "vous". Overfitting is "surapprentissage", underfitting "sous-apprentissage". No money or units to change (°C, ice creams sold).'],
             "de": ['Address form: "du". "Overfitting", "Underfitting" and "Bias" stay in English (usual in German ML); variance is "Varianz".'],
             "ru": ['Address form: "вы". Overfitting is "переобучение", underfitting "недообучение", bias "смещение", variance "дисперсия". The letter U is spoken "у".']},
})
NOTES.update({
 "logreg": {"fr": {"s7.c12": '"Choose the cut-off by the cost of each mistake."', "s5.title": '"Punish self-assured mistakes."'},
            "de": {"s7.c12": '"Choose the cut-off by the cost of each mistake."', "s6.c10": '"Each extra metre multiplies the odds of a goal by 0.83."'},
            "ru": {"s7.c12": '"Choose the cut-off by the cost of each mistake."', "s7.c11": '"…shots from less than 11.2 metres count as goals."'}},
 "scaling": {"fr": {"s2.c4": '"…a thousand kilometres count a thousand times more than one year of age."', "linkedin.post": "Figures in kilometres: 5 steps instead of 224; a 500,000 km taxi."},
             "de": {"s2.c4": '"…a thousand kilometres count a thousand times as much as one year of age."', "linkedin.post": "Figures in kilometres: 5 steps instead of 224; a 500,000 km taxi."},
             "ru": {"s2.c4": '"…a thousand kilometres weigh a thousand times more than one year of age."', "s1.c2": 'Spoken "А или Бэ" (Russian letter names); the caption keeps "A или B" as on screen.', "linkedin.post": "Figures in kilometres: 5 steps instead of 224; a 500,000 km taxi."}},
 "overfit": {"de": {"axis.sales": '"Ice cream sales (portions)".', "axis.error": '"Error (portions)".'},
             "ru": {"axis.sales": '"Portions of ice cream sold."', "s5.c9": 'Caption keeps "U"; spoken "у".'}},
})

NOREF4 = "Pointers to other videos in the series are dropped in the translation (no references to other videos)."
HEAD.update({
 "knn": {"fr": ['Address form: "vous". k-nearest neighbours is "k plus proches voisins"; the playlists are "sport" and "détente". No money or units to change (bpm).', NOREF4 + ' s4.c7 drops "We covered this in feature scaling"; s5.c10 drops "coming up in this series".'],
         "de": ['Address form: "du". "Workout" and "Chill" stay as playlist names (usual in German streaming apps); "Overfitting" and "Underfitting" stay in English.', NOREF4 + ' s4.c7 drops "We covered this in feature scaling"; s5.c10 drops "coming up in this series".'],
         "ru": ['Address form: "вы". The playlists are "тренировка" (workout) and "отдых" (chill); tempo is in "уд/мин" (beats per minute). "k" is spoken "ка"; captions keep "k".', NOREF4 + ' s4.c7 drops "We covered this in feature scaling"; s5.c10 drops "coming up in this series".']},
 "forest": {"fr": ['Address form: "vous". Bootstrapping is "bootstrap"; the out-of-bag score keeps its English name, as is usual in French ML. A split is "coupure".', NOREF4 + ' s2.c4 says "That\'s high variance: the tree overfits" in place of "the same problem we saw in overfitting".'],
            "de": ['Address form: "du". "Random Forest", "Bootstrapping", "Split" and "Out-of-Bag" stay in English (usual in German ML).', NOREF4 + ' s2.c4 says "That\'s high variance: the tree overfits" in place of "the same problem we saw in overfitting".'],
            "ru": ['Address form: "вы". Random forest is "случайный лес", bootstrapping "бутстрэп", variance "дисперсия". Out-of-bag stays in Latin on screen and is spoken "аут-оф-бэг". Accuracy on the chart is "доля верных ответов", as in the precision and recall video.', NOREF4 + ' s2.c4 says "That\'s high variance: the tree overfits" in place of "the same problem we saw in overfitting".']},
 "cv": {"fr": ['Address form: "vous". Cross-validation is "validation croisée", a fold is "bloc", accuracy "exactitude". The SD marks on the dot plot are shown as σ.', NOREF4 + ' s7.c13 drops "as we saw in data leakage" (says "or there is leakage").'],
        "de": ['Address form: "du". Cross-validation is "Kreuzvalidierung"; "Fold" and "Split" stay in English (usual in German ML). The SD marks on the dot plot are shown as σ.', NOREF4 + ' s7.c13 drops "as we saw in data leakage" (says "or information seeps through").'],
        "ru": ['Address form: "вы". Cross-validation is "кросс-валидация", a fold is "фолд", accuracy "доля верных ответов". The SD marks on the dot plot are shown as σ. "k" is spoken "ка"; captions keep "k".', NOREF4 + ' s7.c13 drops "as we saw in data leakage" (says "or there will be leakage").']},
})
NOTES.update({
 "knn": {"fr": {"s4.c7": '"In raw units, tempo crushes energy, and the neighbours are not the right songs."'},
         "de": {"s4.c7": '"In raw units, tempo drowns out energy, and the neighbours are the wrong songs."'},
         "ru": {"s4.c7": '"In raw units, tempo drowns out energy, and the wrong songs turn out to be neighbours."'}},
 "forest": {"fr": {"s2.c4": '"That\'s high variance: the tree overfits."'}, "de": {"s2.c4": '"That\'s high variance: the tree overfits."'}, "ru": {"s2.c4": '"That\'s high variance: the tree overfits."'}},
 "cv": {"fr": {"s7.c13": '"For data over time, never shuffle. Train on the past and test on the future, or there is leakage."', "dp.lo": "σ (standard deviation) in place of SD."},
        "de": {"s7.c13": '"For data over time: never shuffle. Train on the past and test on the future, or information seeps through."', "dp.lo": "σ (standard deviation) in place of SD."},
        "ru": {"s7.c13": '"For data over time, never shuffle. Train on the past and test on the future, or there will be leakage."', "dp.lo": "σ (standard deviation) in place of SD."}},
})
HEAD.update({
 "cm": {"fr": ['Address form: "vous". Recall is "rappel", precision "précision", accuracy "exactitude". The animals (fox, badger, hedgehog) all live in France, so the camera-trap story stays.', NOREF4 + ' s7.c14 drops "as we did in precision and recall".'],
        "de": ['Address form: "du". "Recall" and "Precision" stay in English (usual in German ML); accuracy is "Genauigkeit". Camera traps are "Wildkameras".', NOREF4 + ' s7.c14 drops "as we did in precision and recall".'],
        "ru": ['Address form: "вы". The confusion matrix is "матрица ошибок" (the usual Russian term). Recall is "полнота", precision "точность", accuracy "доля верных ответов". The truth axis reads "ИСТИНА".', NOREF4 + ' s7.c14 drops "as we did in precision and recall".']},
 "gb": {"fr": ['Address form: "vous". "Gradient boosting" stays in English (usual in French ML); learning rate is "taux d\'apprentissage", early stopping "arrêt précoce". Already metric (kWh, °C): nothing to convert.', 'No references to other videos in this lesson. The learning rate in the equation is shown as 0,1.'],
        "de": ['Address form: "du". "Gradient Boosting", "Overfitting" and "Early Stopping" stay in English (usual in German ML); learning rate is "Lernrate". Already metric (kWh, °C).', 'No references to other videos in this lesson. The learning rate in the equation is shown as 0,1.'],
        "ru": ['Address form: "вы". Gradient boosting is "градиентный бустинг", learning rate "скорость обучения", early stopping "ранняя остановка". kWh is written "кВт·ч".', 'No references to other videos in this lesson. XGBoost and LightGBM are spoken "экс-джи-буст" and "лайт-джи-би-эм"; captions keep the Latin names.']},
 "neuron": {"fr": ['Address form: "vous". The grower is a woman ("une horticultrice"), as French needs a gender; the English leaves it open. Step activation is "marche", bias "biais". The equation shows 0,35 and 51,5.', 'No references to other videos in this lesson.'],
            "de": ['Address form: "du". The grower is "eine Gärtnerin" (German needs a gender). Perceptron is "Perzeptron", step "Stufe"; "Bias" and "ReLU" stay in English. The equation shows 0,35 and 51,5.', 'No references to other videos in this lesson.'],
            "ru": ['Address form: "вы". The grower is "тепличница" (Russian needs a gender); the vents are "форточки". Bias is "смещение", perceptron "перцептрон". ReLU is spoken "рэлу"; captions keep "ReLU".', 'No references to other videos in this lesson.']},
})
NOTES.update({
 "cm": {"fr": {"s7.c14": '"And it lets you weigh mistakes by their cost."'}, "de": {"s7.c14": '"And it lets you weigh mistakes by their cost."'}, "ru": {"s7.c14": '"And it lets you weigh mistakes by their cost."'}},
})
