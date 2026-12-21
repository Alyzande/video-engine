import json
en = json.load(open("i18n/en/kmeans.json")); ru = json.load(open("i18n/ru/kmeans.json"))
NOTES = {
 "category": 'Literally "learning without a teacher", the standard Russian term.',
 "thumb.tagline": '"Machine learning, visually".',
 "hud.labels": '"МЕТКИ" means "labels"; "НЕТ" means "none".',
 "step.assign": 'Noun forms: "Assignment" and "Update".',
 "badge.converged": '"Converged" (masculine, agreeing with "алгоритм").',
 "axis.spend": "Currency changed to roubles (₽). The chart has no money values, so no figures change.",
 "seg.occasional": 'Literally "infrequent guests".',
 "seg.loyal": 'Literally "regular customers".',
 "seg.highSpender": 'Literally "big buyers".',
 "s3.title": 'Imperative, "вы" form: "Place K centroids".',
 "s4.title": '"The nearest wins".',
 "s5.title": '"Heading for the mean".',
 "s6.title": '"Until nothing changes".',
 "s8.title": '"Elbow method", the standard Russian term; "локоть" = elbow.',
 "s10.title": '"Scale the features" ("вы" form). Russian ML says "признаки" for features.',
 "s10.unscaled": '"AS IS" (raw).', "s10.scaled": '"SCALE" (short, to fit the panel heading).',
 "s11.title": '"K-means in brief".',
 "s11.i5": '"Scale first; the elbow is only a guide".',
 "linkedin.post": 'Last paragraph: "Two rules: scale your features first, and treat the elbow method as a guide, not a rule." Russian hashtags added: #МашинноеОбучение (machine learning), #АнализДанных (data analysis).',
 "s1.c1": '"Here are 60 data points. None of them has a label."',
 "s2.c1": '"K-means splits the data into K clusters; each has a centre, called a centroid."',
 "s3.c1": 'Adds "the number of clusters" after K, so "K" is not heard as the Russian particle "-ка". Says "First, choose K, the number of clusters. Here K equals 3."',
 "s3.c2": '"3 центроида" uses the form for 2–4; correct for K = 3 only. If this lesson\'s K ever changed, this line would need rewording.',
 "s3.c3": '"Libraries start smarter, with k-means++, but a random start also shows the idea."',
 "s6.c2": '"With each round, fewer and fewer points move."',
 "s6.c3": '"At iteration 4 nothing changes any more: the algorithm has converged."',
 "s7.c2": 'Reworded: "Here is the same data: from one to six clusters." (no lone K; see s3.c1).',
 "s7.c3": '"The more clusters, the tighter the fit, so the smallest distance is not the answer."',
 "s8.c2": '"It falls sharply, then levels off."',
 "s8.c3": '"The bend, or elbow, at K equal to 3, is a good choice."',
 "s8.c4": '"Real data is rarely this tidy: treat the elbow as a guide, not a rule."',
 "s9.c1": '"In practice, group customers by visits per month and spend per visit,"',
 "s10.c1": '"A trap: K-means compares distances as they are."',
 "s10.c2": '"Without scaling, spend in roubles drowns out visits, and the segments come out wrong. Standardise first, and they are found." (pounds → roubles)',
 "s10.c4": '"K-means is also sensitive to outliers, and expects round clusters of similar size."',
 "s11.c1": '"So: choose K, assign, update, and repeat until nothing changes."',
 "s11.c2": 'Reworded: "Scale the features, and choose the number of clusters thoughtfully." (no lone K; see s3.c1).',
 "s11.c3": '"Subscribe to see machine learning, visually."',
}
def text(v):
    if isinstance(v, dict):
        s = v["say"]; c = v.get("caption")
        return s if not c or c == s else f"{c}  \n  _Spoken:_ {s}"
    return ", ".join(v) if isinstance(v, list) else v
out = ["# Back-translation: K-means (1r, Russian)", "",
       'Each line: the Russian text, then the English it was translated from. Notes give a literal back-translation where the wording differs. Russian uses "вы" (polite and plural) throughout, and the rouble (₽).', "",
       'Spoken text: the letter K is said "ка" and the name K-means "кей-минс"; captions and subtitles keep the Latin "K". Where "ка" would follow a verb it could be heard as the particle "-ка", so those lines are reworded.', ""]
for k in en:
    if k in ("_meta", "linkedin.post"): continue
    out.append(f"- **{k}**: {text(ru[k])}  \n  _EN:_ {text(en[k])}")
    if k in NOTES: out.append(f"  \n  **Note:** {NOTES[k]}")
out += ["", "**linkedin.post**", "", "Russian:", ""] + ["> " + l for l in ru["linkedin.post"].rstrip().split("\n")]
out += ["", "English:", ""] + ["> " + l for l in en["linkedin.post"].rstrip().split("\n")]
out += ["", f"**Note:** {NOTES['linkedin.post']}", ""]
open("review/kmeans/ru/back-translation.md", "w").write("\n".join(out))
