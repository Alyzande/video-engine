"""Missing data lesson data.

Run:  python3 compute/run.py missing
Out:  data/generated/missing.json

Simulated car insurance applications: age, car value (£), area and annual income (£). Income is
linked to age and car value. Applicants skip the income question more often the more they earn
(the reason for a blank is linked to the missing value itself), so we know the true values the
blanks hide and can compare what each fix does:

- drop rows with a blank;
- fill each blank with the average of the answers given;
- predict each blank from similar applicants (scikit-learn's KNNImputer on age and car value,
  standardised), the "imputation" in the script;
- a missing-value flag, and the claim rate with and without a blank (claims depend on age and car
  value, which differ between the two groups);
- fit the fill-in values on training rows only, then apply them to the test rows.
"""
from __future__ import annotations

import numpy as np
from sklearn.impute import KNNImputer, SimpleImputer
from sklearn.model_selection import train_test_split

from edu.common import provenance

CONFIG = {
    "seed": 20261221,
    "n": 1000,
    "age": [18, 80],
    "income": {"median": 31000, "sigma": 0.42, "ageSlope": 0.012, "ageCurve": -0.0004},
    "car": {"median": 12000, "incomeLink": 0.85, "sigma": 0.3},
    "skip": {"base": -1.55, "slope": 1.5},  # P(blank) = sigmoid(base + slope · z-score of log income)
    "claim": {"base": -2.2, "age": -0.035, "car": 1.6},
    "knn": 10,
    "testShare": 0.2,
    "bins": {"from": 0, "to": 100000, "width": 5000},
    "tableRows": 10,
}

AREAS = ["Urban", "Town", "Rural"]


def _sig(x):
    return 1 / (1 + np.exp(-x))


def build(config: dict = CONFIG) -> dict:
    rng = np.random.default_rng(config["seed"])
    n = config["n"]
    age = rng.integers(config["age"][0], config["age"][1] + 1, n)
    ic = config["income"]
    a0 = age - 45
    z = rng.normal(0, 1, n)
    logInc = np.log(ic["median"]) + ic["ageSlope"] * a0 + ic["ageCurve"] * a0 ** 2 / 10 + ic["sigma"] * z
    income = np.round(np.exp(logInc), -2)
    cc = config["car"]
    logCar = np.log(cc["median"]) + cc["incomeLink"] * (logInc - np.log(ic["median"])) + cc["sigma"] * rng.normal(0, 1, n)
    car = np.round(np.exp(logCar), -2)
    area = rng.integers(0, 3, n)
    zInc = (logInc - logInc.mean()) / logInc.std()
    pSkip = _sig(config["skip"]["base"] + config["skip"]["slope"] * zInc)
    missing = rng.uniform(0, 1, n) < pSkip
    cl = config["claim"]
    pClaim = _sig(cl["base"] + cl["age"] * a0 + cl["car"] * (logCar - np.log(cc["median"])))
    claim = rng.uniform(0, 1, n) < pClaim

    obs = np.where(missing, np.nan, income)
    meanTrue = float(income.mean())
    meanAnswered = float(np.nanmean(obs))
    # Fill with the average of the answers given.
    filled = np.where(missing, meanAnswered, income)
    # Predict from similar applicants: KNN on standardised age and car value (and income where known).
    X = np.column_stack([age, car, obs]).astype(float)
    mu = np.nanmean(X, 0)
    sd = np.nanstd(X, 0)
    Xs = (X - mu) / sd
    imp = KNNImputer(n_neighbors=config["knn"]).fit_transform(Xs)
    imputed = imp[:, 2] * sd[2] + mu[2]

    def corr(v):
        return float(np.corrcoef(np.log(v), np.log(car))[0, 1])

    b = config["bins"]
    edges = np.arange(b["from"], b["to"] + b["width"], b["width"])

    def hist(v):
        return np.histogram(np.clip(v, edges[0], edges[-1] - 1), edges)[0].tolist()

    # Table rows: the first rows, with at least three blanks among them.
    k = config["tableRows"]
    idx = list(range(k))
    blanks = [i for i in range(n) if missing[i]]
    for j in blanks:
        if sum(missing[idx]) >= 3:
            break
        if j >= k:
            idx[[i for i in range(k) if not missing[idx[i]]][-1]] = j
            idx = sorted(idx)
    rows = [{"age": int(age[i]), "car": int(car[i]), "area": AREAS[area[i]], "income": int(income[i]), "missing": bool(missing[i]),
             "mean": int(round(meanAnswered, -2)), "imputed": int(round(imputed[i], -2))} for i in idx]

    # Training rows only for the fill-in values.
    tr, te = train_test_split(np.arange(n), test_size=config["testShare"], random_state=0)
    trainMean = float(SimpleImputer(strategy="mean").fit(obs[tr, None]).statistics_[0])
    allMean = meanAnswered

    return {
        "provenance": provenance(),
        "config": config,
        "n": n,
        "nMissing": int(missing.sum()),
        "missingShare": float(missing.mean()),
        "nKept": int((~missing).sum()),
        "meanTrue": round(meanTrue, -2),
        "meanAnswered": round(meanAnswered, -2),
        "meanMissingTrue": round(float(income[missing].mean()), -2),
        "meanImputedBlanks": round(float(imputed[missing].mean()), -2),
        "meanImputed": round(float(imputed.mean()), -2),
        "sdTrue": round(float(income.std()), -2),
        "sdFilled": round(float(filled.std()), -2),
        "sdImputed": round(float(imputed.std()), -2),
        "corrTrue": corr(income),
        "corrFilled": corr(filled),
        "corrImputed": corr(imputed),
        "maeMean": round(float(np.abs(meanAnswered - income[missing]).mean()), -2),
        "maeImputed": round(float(np.abs(imputed[missing] - income[missing]).mean()), -2),
        "edges": edges.tolist(),
        "histTrue": hist(income),
        "histAnswered": hist(income[~missing]),
        "histFilled": hist(filled),
        "histImputed": hist(imputed),
        "rows": rows,
        "claimRateMissing": float(claim[missing].mean()),
        "claimRateAnswered": float(claim[~missing].mean()),
        "nTrain": int(len(tr)), "nTest": int(len(te)),
        "trainMean": round(trainMean, -2),
        "allMean": round(allMean, -2),
        # for tests
        "_income": income.tolist(), "_missing": missing.astype(int).tolist(), "_age": age.tolist(), "_car": car.tolist(),
        "_claim": claim.astype(int).tolist(), "_imputed": np.round(imputed, 2).tolist(),
    }
