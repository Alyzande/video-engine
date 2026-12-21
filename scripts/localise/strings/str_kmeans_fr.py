import json, re
en = json.load(open("i18n/en/kmeans.json"))
S = {
 "_meta": {"language": "fr-FR", "status": "draft-for-review", "reviewedBy": None, "lessonVersion": 1, "translatedFrom": "en-GB"},
 "lesson.title": "Clustering K-means", "lesson.titleHighlight": "Clustering",
 "category": "Apprentissage non supervisé",
 "thumb.title": "Comment K-means trouve des groupes", "thumb.highlight": "K-means",
 "thumb.tagline": "Machine learning, visualisé",
 "obj.1": "Expliquer ce que K-means optimise.",
 "obj.2": "Suivre les étapes d'affectation et de mise à jour jusqu'à la convergence.",
 "obj.3": "Choisir K avec la méthode du coude et connaître les limites de K-means.",
 "stage.hook": "La question", "stage.definition": "L'idée", "stage.principle": "L'objectif",
 "stage.mechanism": "Comment ça marche", "stage.configuration": "Choisir K", "stage.application": "En pratique",
 "stage.limitations": "Limites", "stage.summary": "Récapitulatif",
 "hud.points": "POINTS", "hud.labels": "ÉTIQUETTES", "hud.none": "AUCUNE", "hud.iteration": "ITÉRATION", "hud.wcss": "Σd²",
 "step.assign": "Affecter", "step.update": "Mettre à jour", "badge.converged": "Convergé", "eq.minimise": "minimiser",
 "axis.k": "K (nombre de clusters)", "axis.visits": "Visites par mois", "axis.spend": "Dépense par visite (€)",
 "seg.occasional": "Visiteurs occasionnels", "seg.loyal": "Habitués fidèles", "seg.highSpender": "Gros dépensiers",
 "s2.label": "L'objectif", "s2.title": "Regrouper les données en K clusters", "s2.highlight": "K clusters",
 "s3.label": "Initialiser", "s3.title": "Placer K centroïdes", "s3.highlight": "K centroïdes",
 "s4.label": "Affecter", "s4.title": "Le plus proche l'emporte", "s4.highlight": "plus proche",
 "s5.label": "Mettre à jour", "s5.title": "Cap sur la moyenne", "s5.highlight": "moyenne",
 "s6.label": "Répéter", "s6.title": "Jusqu'à ce que rien ne change", "s6.highlight": "rien ne change",
 "s7.label": "Choisir K", "s7.title": "Combien de clusters ?", "s7.highlight": "Combien",
 "s8.label": "Choisir K", "s8.title": "La méthode du coude", "s8.highlight": "coude", "s8.elbowLabel": "coude",
 "s9.label": "En pratique", "s9.title": "Segmentation client", "s9.highlight": "Segmentation",
 "s10.label": "Limites", "s10.title": "Mettez vos variables à l'échelle", "s10.highlight": "à l'échelle",
 "s10.unscaled": "BRUT", "s10.scaled": "À L'ÉCHELLE",
 "s11.label": "Récapitulatif", "s11.title": "K-means en bref", "s11.highlight": "en bref",
 "s11.i1": "Choisissez K et placez K centroïdes",
 "s11.i2": "Affectez chaque point au centroïde le plus proche",
 "s11.i3": "Déplacez chaque centroïde vers la moyenne de ses points",
 "s11.i4": "Répétez jusqu'à ce qu'aucun point ne change de cluster",
 "s11.i5": "Mettez à l'échelle d'abord ; le coude n'est qu'un repère",
 "linkedin.post": ("Le clustering K-means, visualisé étape par étape.\n\n"
   "L'algorithme alterne deux étapes simples :\n"
   "1. Affecter chaque point au centroïde le plus proche\n"
   "2. Déplacer chaque centroïde vers la moyenne de ses points\n\n"
   "Il recommence jusqu'à ce qu'aucun point ne change de cluster. Chaque chiffre de cette vidéo vient d'une vraie exécution de l'algorithme.\n\n"
   "Deux choses à retenir : mettez vos variables à l'échelle d'abord, et prenez la méthode du coude comme un repère, pas comme une règle.\n\n"
   "#MachineLearning #DataScience #Clustering #KMeans #IntelligenceArtificielle #Formation"),
 "sf.intro.caption": "Un algorithme peut-il trouver des groupes que personne n'a étiquetés ?", "sf.intro.emphasis": ["groupes"],
 "sf.assign.label": "Affecter", "sf.assign.title": "Le plus proche l'emporte", "sf.assign.highlight": "plus proche",
 "sf.assign.caption": "Chaque point rejoint le centroïde dont il est le plus proche.", "sf.assign.emphasis": ["le plus proche"],
 "sf.converged.label": "Répéter", "sf.converged.title": "Jusqu'à ce que rien ne change", "sf.converged.highlight": "rien ne change",
 "sf.converged.caption": "Aucun point n'a changé de cluster : l'algorithme a convergé.", "sf.converged.emphasis": ["convergé"],
 "s1.c1": {"say": "Voici {n} points de données. Aucun n'a d'étiquette.", "emphasis": ["étiquette"]},
 "s1.c2": {"say": "Un algorithme peut-il trouver les groupes tout seul ?", "emphasis": ["groupes"]},
 "s2.c1": {"say": "K-means répartit les données en K clusters, chacun avec un centre, appelé centroïde.", "emphasis": ["centroïde"]},
 "s2.c3": {"say": "L'objectif : garder chaque point près de son centroïde, en minimisant la somme des distances au carré.",
           "caption": "L'objectif : garder chaque point près de son centroïde, en minimisant la somme des distances au carré, Σd².",
           "emphasis": ["Σd²"]},
 "s3.c1": {"say": "D'abord, choisissez K. Ici, K vaut {k}.", "emphasis": ["choisissez K"]},
 "s3.c2": {"say": "Puis placez {k} centroïdes au hasard.", "emphasis": ["au hasard"]},
 "s3.c3": {"say": "Les bibliothèques utilisent un départ plus malin, K-means plus plus, mais le hasard suffit à montrer l'idée.",
           "caption": "Les bibliothèques utilisent un départ plus malin, k-means++, mais le hasard suffit à montrer l'idée.", "emphasis": ["k-means++"]},
 "s4.c1": {"say": "Étape un, l'affectation : chaque point rejoint le centroïde le plus proche.", "emphasis": ["le plus proche"]},
 "s4.c2": {"say": "Les pointillés marquent le territoire de chaque centroïde.", "emphasis": ["territoire"]},
 "s5.c1": {"say": "Étape deux, la mise à jour : chaque centroïde se déplace vers la moyenne de ses points.", "emphasis": ["moyenne"]},
 "s5.c2": {"say": "La somme des distances au carré passe de {a} à {b}.", "caption": "Σd² passe de {a} à {b}.", "emphasis": ["{b}"]},
 "s6.c1": {"say": "Puis on répète : des points changent de cluster, et les centroïdes suivent.", "emphasis": ["changent de cluster"]},
 "s6.c2": {"say": "À chaque tour, moins de points bougent.", "emphasis": ["moins"]},
 "s6.c3": {"say": "Au tour {r}, plus rien ne change : l'algorithme a convergé.", "emphasis": ["convergé"]},
 "s7.c1": {"say": "Mais comment choisir K ?", "emphasis": ["choisir K"]},
 "s7.c2": {"say": "Voici les mêmes données, avec K de un à six.", "emphasis": ["un à six"]},
 "s7.c3": {"say": "Plus il y a de clusters, plus l'ajustement est serré : la plus petite distance n'est donc pas la réponse.", "emphasis": ["pas la réponse"]},
 "s8.c1": {"say": "Tracez la somme des distances au carré pour chaque K.", "caption": "Tracez Σd² pour chaque K.", "emphasis": ["chaque K"]},
 "s8.c2": {"say": "Elle chute fortement, puis se stabilise.", "emphasis": ["se stabilise"]},
 "s8.c3": {"say": "La cassure, ou coude, à K égal {k}, est un bon choix.",
           "caption": "La cassure, ou coude, à K = {k}, est un bon choix.", "emphasis": ["coude"]},
 "s8.c4": {"say": "Les vraies données sont rarement aussi nettes : prenez le coude comme un repère, pas comme une règle.", "emphasis": ["un repère, pas comme une règle"]},
 "s9.c1": {"say": "En pratique, regroupez des clients selon leurs visites par mois et leur dépense par visite,", "emphasis": ["clients"]},
 "s9.c2": {"say": "et trois segments apparaissent : visiteurs occasionnels, habitués fidèles et gros dépensiers.", "emphasis": ["trois segments"]},
 "s10.c1": {"say": "Un piège : K-means compare des distances brutes.", "emphasis": ["distances brutes"]},
 "s10.c2": {"say": "Sans mise à l'échelle, la dépense en euros écrase les visites, et les segments sont faux. Standardisez d'abord, et on les retrouve.",
            "emphasis": ["sont faux", "Standardisez"]},
 "s10.c4": {"say": "K-means est aussi sensible aux valeurs aberrantes, et suppose des clusters ronds de taille similaire.", "emphasis": ["valeurs aberrantes", "clusters ronds"]},
 "s11.c1": {"say": "En résumé : choisir K, affecter, mettre à jour, et répéter jusqu'à ce que rien ne change.", "emphasis": ["répéter"]},
 "s11.c2": {"say": "Mettez vos variables à l'échelle, et choisissez K avec soin.", "emphasis": ["à l'échelle"]},
 "s11.c3": {"say": "Abonnez-vous pour plus de machine learning, visualisé.", "emphasis": ["visualisé"]},
}
assert set(S) - {"_meta"} == set(en) - {"_meta"}, (set(en) ^ set(S))
NB = "\u00a0"
def typo(s):  # French spacing: non-breaking space before : ; ? !
    return re.sub(r" ([:;?!])", NB + r"\1", s)
def walk(v):
    if isinstance(v, str): return typo(v)
    if isinstance(v, list): return [walk(x) for x in v]
    if isinstance(v, dict): return {k: walk(x) for k, x in v.items()}
    return v
S = {k: (v if k == "_meta" else walk(v)) for k, v in S.items()}
json.dump(S, open("i18n/fr/kmeans.json", "w"), indent=1, ensure_ascii=False); open("i18n/fr/kmeans.json", "a").write("\n")
