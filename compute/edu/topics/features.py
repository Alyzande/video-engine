"""Feature engineering lesson data: which mortgage applications will complete.

Run:  python3 compute/run.py features
Out:  data/generated/features.json

Simulated: a mortgage lender's applications. Raw columns: application date, last contact date, date scored (day
numbers), property price, loan amount and applicant income. Whether an application completes depends on the
loan-to-value ratio (high above 85%), the loan-to-income ratio (above 4.2) and whether the applicant has gone quiet
(more than 14 days since last contact). The same gradient-boosted tree model is trained on the raw columns and on
the raw columns plus engineered ones (loan-to-value, loan-to-income, days since last contact, application age, day
of the week). The model's score is the area under the ROC curve on held-out applications. A leaky column (completion
fee paid, known only after completion) shows how leakage inflates the score.
"""
from __future__ import annotations

import numpy as np
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.metrics import roc_auc_score

from edu.common import provenance

CONFIG = {"seed": 2, "nTrain": 2400, "nTest": 3000, "medianPrice": 290000, "priceSigma": 0.55, "ltvBeta": [5, 2],
          "ltiMean": 3.9, "ltiSd": 0.8, "maxQuiet": 40, "quietDays": 14, "highLtv": 0.85, "highLti": 4.2, "k": 2.2,
          "feeNoise": 0.03, "example": {"loan": 200000, "priceA": 210000, "priceB": 500000}}


def simulate(config, rng):
    n = config["nTrain"] + config["nTest"]
    price = np.exp(rng.normal(np.log(config["medianPrice"]), config["priceSigma"], n)).round(-3)
    ltv = np.clip(rng.beta(*config["ltvBeta"], n), 0.3, 0.95)
    loan = (price * ltv).round(-3)
    lti = np.clip(rng.normal(config["ltiMean"], config["ltiSd"], n), 1.5, 5.5)
    income = (loan / lti).round(-2)
    scored = rng.integers(0, 365, n)
    quiet = rng.integers(0, config["maxQuiet"], n)
    last = scored - quiet
    applied = last - rng.integers(0, 40, n)
    ltv, lti = loan / price, loan / income
    k = config["k"]
    z = k * (1.0 - 1.6 * (ltv > config["highLtv"]) - 0.8 * np.maximum(0, lti - config["highLti"]) - 1.6 * (quiet > config["quietDays"])) + 0.6
    y = rng.random(n) < 1 / (1 + np.exp(-z))
    return dict(price=price, loan=loan, income=income, applied=applied, last=last, scored=scored, y=y)


def raw_matrix(c):
    return np.c_[c["applied"], c["last"], c["scored"], c["price"], c["loan"], c["income"]]


def engineered_matrix(c):
    return np.c_[raw_matrix(c), c["loan"] / c["price"], c["loan"] / c["income"], c["scored"] - c["last"],
                 c["scored"] - c["applied"], c["scored"] % 7]


def score(Xtr, ytr, Xte, yte):
    m = HistGradientBoostingClassifier(max_iter=150, learning_rate=0.05, random_state=0).fit(Xtr, ytr)
    return float(roc_auc_score(yte, m.predict_proba(Xte)[:, 1]))


def build(config: dict = CONFIG) -> dict:
    rng = np.random.default_rng(config["seed"])
    c = simulate(config, rng)
    y = c["y"]
    tr = np.arange(len(y)) < config["nTrain"]
    raw, eng = raw_matrix(c), engineered_matrix(c)
    auc_raw = score(raw[tr], y[tr], raw[~tr], y[~tr])
    auc_eng = score(eng[tr], y[tr], eng[~tr], y[~tr])
    # Leakage: completion fee paid is recorded only once an application completes (a few clerical errors).
    fee = np.where(rng.random(len(y)) < config["feeNoise"], ~y, y).astype(float)
    leak = np.c_[eng, fee]
    auc_leak = score(leak[tr], y[tr], leak[~tr], y[~tr])

    ltv = c["loan"] / c["price"]
    lti = c["loan"] / c["income"]
    quiet = c["scored"] - c["last"]
    rate = lambda m: float(y[m].mean())
    ex = config["example"]
    return {
        "config": config,
        "provenance": provenance(),
        "nApps": int(len(y)),
        "completeRate": float(y.mean()),
        "aucRawExact": auc_raw,
        "aucEngExact": auc_eng,
        "aucLeakExact": auc_leak,
        "aucRaw": round(auc_raw, 2),
        "aucEng": round(auc_eng, 2),
        "aucLeak": round(auc_leak, 2),
        "rateHighLtv": rate(ltv > config["highLtv"]),
        "rateLowLtv": rate(ltv <= config["highLtv"]),
        "rateQuiet": rate(quiet > config["quietDays"]),
        "rateActive": rate(quiet <= config["quietDays"]),
        "rateHighLti": rate(lti > config["highLti"]),
        "rateLowLti": rate(lti <= config["highLti"]),
        "exLoan": ex["loan"], "exPriceA": ex["priceA"], "exPriceB": ex["priceB"],
        "exLtvA": ex["loan"] / ex["priceA"], "exLtvB": ex["loan"] / ex["priceB"],
        "rows": [{"applied": int(c["applied"][i]), "last": int(c["last"][i]), "scored": int(c["scored"][i]), "price": float(c["price"][i]),
                  "loan": float(c["loan"][i]), "income": float(c["income"][i]), "complete": bool(y[i])} for i in range(5)],
    }


if __name__ == "__main__":
    d = build()
    print({k: v for k, v in d.items() if k not in ("config", "provenance", "rows")})
