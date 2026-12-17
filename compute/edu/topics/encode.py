"""Encoding categories lesson data.

Run:  python3 compute/run.py encode
Out:  data/generated/encode.json

Simulated job adverts at a recruitment agency: region, contract type, seniority, job title and
advertised salary. Salary = base + a region effect (no link to any numbering of the regions) +
a seniority step + a contract effect + a job-title effect (a rough pay tier plus noise) + noise. Job titles follow a long-tailed
spread, so many titles have only a handful of adverts.

Models are scikit-learn LinearRegression fits on 75% of the adverts, scored on the rest by mean
absolute error (MAE):
  * numbered: region as a code 1..12, seniority 1..3, contract one-hot;
  * one-hot: region one-hot instead;
  * + title: adds job title through scikit-learn's TargetEncoder (smooth = m), fitted on the
    training rows only; the leaky version computes the title averages on every row, test rows
    included, which makes the test score look better than it really is.
The shrunk title averages shown on screen use the same blend as TargetEncoder with a float smooth:
(n * title average + m * overall average) / (n + m).
"""
from __future__ import annotations

import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import KFold, train_test_split
from sklearn.preprocessing import OneHotEncoder, TargetEncoder

from edu.common import provenance

# Codes in the order an agency's system might have assigned them: no geographic or salary order.
REGIONS = [
    ("North East", "NE", -3500), ("London", "LDN", 9000), ("North West", "NW", -1000),
    ("Yorkshire", "YH", -2000), ("Scotland", "SCO", 0), ("East Midlands", "EM", -1500),
    ("Wales", "WAL", -3000), ("West Midlands", "WM", -500), ("South East", "SE", 4000),
    ("East of England", "EE", 2000), ("Northern Ireland", "NI", -4000), ("South West", "SW", -1000),
]
REGION_WEIGHTS = [4, 16, 10, 8, 8, 7, 4, 8, 12, 8, 3, 7]
SENIORITY = [("Junior", -7000), ("Mid", 0), ("Senior", 12000)]
SENIORITY_WEIGHTS = [3, 4, 3]
CONTRACTS = [("Permanent", 0), ("Fixed-term", -1500), ("Temporary", -3500)]
CONTRACT_WEIGHTS = [6, 2, 2]

TITLES = """Software Developer|Data Analyst|Accountant|Project Manager|Marketing Executive|Customer Service Adviser|
Sales Executive|HR Adviser|Business Analyst|Teaching Assistant|Payroll Officer|Recruitment Consultant|
Office Manager|Electrician|Quantity Surveyor|Civil Engineer|Graphic Designer|Warehouse Operative|
Account Manager|Data Engineer|Content Writer|Mechanical Engineer|Paralegal|Solicitor|IT Support Analyst|
Finance Analyst|Procurement Officer|Health and Safety Adviser|Chef|Event Coordinator|Social Media Manager|
Credit Controller|Planning Officer|Site Manager|Cyber Security Analyst|UX Designer|Product Manager|
Copywriter|Logistics Coordinator|Estimator|Building Surveyor|Tax Adviser|Compliance Officer|
Bookkeeper|Network Engineer|DevOps Engineer|Quality Engineer|Lab Technician|Translator|Buyer|
Fundraiser|Housing Officer|Facilities Manager|Store Manager|Barista|Plumber|Delivery Driver|
Interior Designer|Architect|Pharmacist|Investment Analyst|Actuary|Data Scientist|Machine Learning Engineer|
Cloud Architect|Test Engineer|Business Development Manager|Communications Officer|Policy Adviser|
Research Assistant|Librarian|Estate Agent|Mortgage Adviser|Insurance Underwriter|Claims Handler|
Training Coordinator|Operations Manager|Supply Chain Analyst|Merchandiser|Visual Merchandiser|
Sound Engineer|Video Editor|Photographer|Web Developer|Mobile Developer|Database Administrator|
Systems Administrator|Scrum Master|Technical Writer|Legal Secretary|Conveyancer|Audit Associate|
Risk Analyst|Energy Consultant|Sustainability Manager|Ecologist|Arborist|Landscape Architect|
Brewer|Sommelier|Hotel Receptionist|Travel Consultant|Air Traffic Assistant|Port Operative|
Rail Planner|Bus Scheduler|Fleet Manager|Locksmith|Glazier|Stonemason|Thatcher|Clock Repairer|
Organ Builder|Saddler|Cooper|Farrier|Taxidermist|Bookbinder|Falconer""".replace("\n", "")
# Rough pay tiers so title effects look plausible; the rest sit at 0. Each title also gets random noise.
HIGH = {"Software Developer", "Data Engineer", "Data Scientist", "Machine Learning Engineer", "Cloud Architect", "Solicitor",
        "Actuary", "Product Manager", "DevOps Engineer", "Cyber Security Analyst", "Architect", "Pharmacist",
        "Investment Analyst", "Quantity Surveyor", "Civil Engineer", "Project Manager", "Business Analyst", "Network Engineer",
        "Database Administrator", "Mobile Developer", "Risk Analyst", "Tax Adviser", "Site Manager"}
LOW = {"Customer Service Adviser", "Warehouse Operative", "Teaching Assistant", "Barista", "Chef", "Delivery Driver",
       "Hotel Receptionist", "Port Operative", "Legal Secretary", "Bookkeeper", "Lab Technician", "Claims Handler",
       "Travel Consultant", "Merchandiser", "Fundraiser", "Research Assistant", "Librarian", "Credit Controller"}

CONFIG = {
    "seed": 20261230,
    "n": 3000,
    "testShare": 0.25,
    "base": 36000,
    "titleSd": 2500,
    "tierStep": 7000,
    "tierLow": 5000,
    "noiseSd": 3500,
    "zipf": 0.95,           # title popularity ~ 1 / rank**zipf
    "smooth": 10,           # TargetEncoder smooth (m)
    "rareBelow": 10,        # "rare" = fewer adverts than this in training
    "feed": 6,
    "onehotRows": ["London", "Wales", "North East", "South West", "Scotland"],
    "newTitle": "Prompt Engineer",
}


def _round500(v: np.ndarray) -> np.ndarray:
    return np.round(v / 500) * 500


def _x(region_code, seniority, contract, region_mode, title_col=None):
    n = len(region_code)
    if region_mode == "numbered":
        reg = region_code.reshape(-1, 1).astype(float)
    else:
        reg = np.eye(len(REGIONS))[region_code - 1][:, 1:]  # drop one column (reference level)
    con = np.eye(len(CONTRACTS))[contract][:, 1:]
    cols = [reg, (seniority + 1).reshape(-1, 1).astype(float), con]
    if title_col is not None:
        cols.append(title_col.reshape(n, -1))
    return np.hstack(cols)


def build(config: dict = CONFIG) -> dict:
    rng = np.random.default_rng(config["seed"])
    titles = [t.strip() for t in TITLES.split("|")]
    n = config["n"]
    p_title = 1 / np.arange(1, len(titles) + 1) ** config["zipf"]
    p_title /= p_title.sum()
    tier = np.array([config["tierStep"] if t in HIGH else -config["tierLow"] if t in LOW else 0 for t in titles], float)
    title_eff = tier + rng.normal(0, config["titleSd"], len(titles))

    rw = np.array(REGION_WEIGHTS, float) / sum(REGION_WEIGHTS)
    sw = np.array(SENIORITY_WEIGHTS, float) / sum(SENIORITY_WEIGHTS)
    cw = np.array(CONTRACT_WEIGHTS, float) / sum(CONTRACT_WEIGHTS)
    region = rng.choice(len(REGIONS), n, p=rw)            # index 0..11; code = index + 1
    sen = rng.choice(3, n, p=sw)
    con = rng.choice(3, n, p=cw)
    tit = rng.choice(len(titles), n, p=p_title)
    salary = (config["base"] + np.array([r[2] for r in REGIONS])[region] + np.array([s[1] for s in SENIORITY])[sen]
              + np.array([c[1] for c in CONTRACTS])[con] + title_eff[tit] + rng.normal(0, config["noiseSd"], n))
    salary = _round500(np.maximum(salary, 23000))
    code = region + 1

    idx = np.arange(n)
    tr, te = train_test_split(idx, test_size=config["testShare"], random_state=0)

    def fit_score(Xtr, Xte):
        m = LinearRegression().fit(Xtr, salary[tr])
        return float(mean_absolute_error(salary[te], m.predict(Xte))), m

    maeNumbered, mNum = fit_score(_x(code[tr], sen[tr], con[tr], "numbered"), _x(code[te], sen[te], con[te], "numbered"))
    maeOnehot, _ = fit_score(_x(code[tr], sen[tr], con[tr], "onehot"), _x(code[te], sen[te], con[te], "onehot"))

    # Target encoding of job title, fitted on training rows only (cross-fitted inside the training set).
    te_enc = TargetEncoder(smooth=config["smooth"], target_type="continuous", cv=KFold(5, shuffle=True, random_state=0))
    t_tr = te_enc.fit_transform(tit[tr].reshape(-1, 1), salary[tr]).ravel()
    t_te = te_enc.transform(tit[te].reshape(-1, 1)).ravel()
    maeTitle, _ = fit_score(_x(code[tr], sen[tr], con[tr], "onehot", t_tr), _x(code[te], sen[te], con[te], "onehot", t_te))
    # Leaky: raw title averages from every row, test rows included.
    raw_all = np.array([salary[tit == k].mean() if (tit == k).any() else salary.mean() for k in range(len(titles))])
    maeLeaky, _ = fit_score(_x(code[tr], sen[tr], con[tr], "onehot", raw_all[tit[tr]]), _x(code[te], sen[te], con[te], "onehot", raw_all[tit[te]]))

    # Region bars by code, with the straight line a model fits through the codes.
    reg_rows = []
    for i, (name, short, _) in enumerate(REGIONS):
        reg_rows.append({"code": i + 1, "name": name, "short": short, "mean": float(salary[region == i].mean()),
                         "count": int((region == i).sum())})
    slope, icpt = np.polyfit(code.astype(float), salary, 1)
    reg_line = {"slope": float(slope), "intercept": float(icpt)}
    sen_rows = [{"code": i + 1, "name": SENIORITY[i][0], "mean": float(salary[sen == i].mean()), "count": int((sen == i).sum())}
                for i in range(3)]
    s_slope, s_icpt = np.polyfit((sen + 1).astype(float), salary, 1)

    # Title counts in training data, and shrunk averages.
    ytr = salary[tr]
    overall = float(ytr.mean())
    m = config["smooth"]
    cnt = np.bincount(tit[tr], minlength=len(titles))
    raw = np.array([ytr[tit[tr] == k].mean() if cnt[k] else overall for k in range(len(titles))])
    shrunk = (cnt * raw + m * overall) / (cnt + m)
    order = np.argsort(-cnt, kind="stable")
    nTitles = int((cnt > 0).sum())
    nRare = int(((cnt > 0) & (cnt < config["rareBelow"])).sum())
    # On-screen titles: two common, then rare titles whose raw average sits far from the overall average.
    common = [int(k) for k in order[:2]]
    rare_cand = [int(k) for k in order if 1 <= cnt[k] <= 3]
    rare_cand.sort(key=lambda k: -abs(raw[k] - overall))
    show = common + [int(order[8])] + rare_cand[:3]
    shrink_rows = [{"title": titles[k], "count": int(cnt[k]), "raw": float(raw[k]), "shrunk": float(shrunk[k])} for k in show]

    # A job title the encoder never saw falls back to the overall training average.
    full = TargetEncoder(smooth=m, target_type="continuous").fit(tit[tr].reshape(-1, 1), ytr)
    newTitleValue = float(full.target_mean_)
    cats = list(full.categories_[0])
    for r, k in zip(shrink_rows, show):
        r["sklearn"] = float(full.encodings_[0][cats.index(k)])

    # Advert cards for the opening and one-hot table.
    feed, used = [], set()
    for i in rng.permutation(n):
        if len(feed) >= config["feed"]:
            break
        key = (region[i], sen[i])
        if key in used or tit[i] in [f["titleIdx"] for f in feed] or cnt[tit[i]] < 15:
            continue
        used.add(key)
        feed.append({"titleIdx": int(tit[i]), "title": titles[tit[i]], "region": REGIONS[region[i]][0],
                     "contract": CONTRACTS[con[i]][0], "seniority": SENIORITY[sen[i]][0], "salary": float(salary[i])})
    for f in feed:
        del f["titleIdx"]
    onehot = OneHotEncoder(categories=[[r[0] for r in REGIONS]], sparse_output=False).fit_transform(
        np.array(config["onehotRows"]).reshape(-1, 1))
    onehot_rows = [{"region": r, "bits": [int(b) for b in row]} for r, row in zip(config["onehotRows"], onehot)]

    return {
        "provenance": provenance(),
        "config": config,
        "n": n, "nTrain": int(len(tr)), "nTest": int(len(te)),
        "nRegions": len(REGIONS),
        "regions": reg_rows, "regionLine": reg_line,
        "seniority": sen_rows, "seniorityLine": {"slope": float(s_slope), "intercept": float(s_icpt)},
        "regionShorts": [r[1] for r in REGIONS],
        "onehotRows": onehot_rows,
        "feed": feed,
        "nTitles": nTitles, "nRare": nRare, "rareBelow": config["rareBelow"],
        "titleCounts": [int(cnt[k]) for k in order if cnt[k] > 0],
        "overall": overall, "smooth": m,
        "shrink": shrink_rows,
        "newTitle": config["newTitle"], "newTitleValue": newTitleValue,
        "maeNumbered": maeNumbered, "maeOnehot": maeOnehot, "maeTitle": maeTitle, "maeLeaky": maeLeaky,
    }
