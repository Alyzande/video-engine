EUR = "Setting: euros (€) with the same figures as the English pounds; rents of about €15 per m² a month are realistic in large French and German cities."
RUB = "Setting: roubles (₽). The Russian video uses its own copy of the data with every money amount ×100 (same flats, same fit, R² unchanged), and shows whole roubles where English shows pence. Axis ticks show the number only; the axis title gives the currency (₽)."
HEAD = {
 "linreg": {"fr": [EUR, 'Address form: "vous". "R squared" is said "R carré".'], "de": [EUR, 'Address form: "du". "R squared" is said "R-Quadrat".'],
            "ru": [RUB, 'Address form: "вы". "R squared" is said "эр квадрат".']},
 "gd": {"fr": [EUR, 'Address form: "vous". "Mini-batch" is "mini-lot".'], "de": [EUR, 'Address form: "du". "Mini-Batch" is kept (usual in German ML), explained once as "kleiner Zufallsstapel".'],
        "ru": [RUB, 'Address form: "вы". "Mini-batch" is "мини-батч" (usual in Russian ML), explained once as "небольшая случайная выборка".']},
 "pr": {"fr": ['Address form: "vous". Accuracy is "exactitude", precision "précision", recall "rappel"; the grid uses the French abbreviations VP, FP, FN, VN.'],
        "de": ['Address form: "du". Accuracy is "Genauigkeit"; "Precision" and "Recall" stay in English, as is usual in German ML (they are easily confused in translation).'],
        "ru": ['Address form: "вы". Precision is "точность", recall "полнота" (the standard Russian terms). Because "точность" is taken, accuracy is said "доля верных ответов" (share of correct answers) and kept as "ACCURACY" on screen. F1 is said "эф-один".']},
}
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
