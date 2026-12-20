"""UK GDPR lesson data: a council's model to offer early help with council tax.

Run:  python3 compute/run.py gdpr
Out:  data/generated/gdpr.json

Simulated households with the fields a council might hold. Whether a household falls behind on council tax in
the next six months depends on a handful of them (missed payments, reminders, payment method, council tax
support, Universal Credit, a recent change in the household, time at the address, band); the rest add little or
nothing. The same gradient-boosted model is trained on all the fields and on the minimal set; the score is the
area under the ROC curve on held-out households.
"""
from __future__ import annotations

import numpy as np
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.metrics import roc_auc_score

from edu.common import provenance

CONFIG = {"seed": 3, "nTrain": 12000, "nTest": 8000}

MINIMAL = ["Missed payments", "Reminders sent", "Direct Debit", "Council Tax Support", "Universal Credit",
           "Household change", "Months at address", "Council tax band"]
EXTRA = ["Household size", "Tenure", "Single person discount", "Age of oldest resident", "Parking permit",
         "Garden waste", "Library card", "Electoral roll", "Contact centre calls", "Online account",
         "Housing repairs", "Bin collection day", "Ward", "Pets registered", "Blue Badge", "Children in school",
         "Leisure membership", "Email on file", "Paperless billing", "Postcode", "Disability", "Ethnicity"]


def simulate(n, rng):
    f = {}
    f["Missed payments"] = rng.poisson(0.6, n)
    f["Reminders sent"] = np.minimum(6, f["Missed payments"] + rng.poisson(0.4, n))
    f["Direct Debit"] = (rng.random(n) < 0.7).astype(float)
    f["Council Tax Support"] = (rng.random(n) < 0.2).astype(float)
    f["Universal Credit"] = ((rng.random(n) < 0.15) | (f["Council Tax Support"] * (rng.random(n) < 0.5) > 0)).astype(float)
    f["Household change"] = (rng.random(n) < 0.1).astype(float)
    f["Months at address"] = rng.gamma(2.0, 40, n).round()
    f["Council tax band"] = rng.integers(0, 8, n).astype(float)
    z = (-2.6 + 0.7 * f["Missed payments"] + 0.25 * f["Reminders sent"] - 0.9 * f["Direct Debit"]
         + 0.6 * f["Council Tax Support"] + 0.5 * f["Universal Credit"] + 0.8 * f["Household change"]
         - 0.006 * f["Months at address"] - 0.08 * f["Council tax band"])
    for k in EXTRA:
        f[k] = rng.normal(0, 1, n)
    # a few extra fields carry a faint echo of the drivers, as real ones do
    f["Household size"] = rng.poisson(2.3, n) + 0.0
    f["Contact centre calls"] = rng.poisson(0.5 + 0.4 * f["Missed payments"])
    f["Paperless billing"] = ((f["Direct Debit"] > 0) & (rng.random(n) < 0.6)).astype(float)
    f["Postcode"] = np.clip(f["Council tax band"] + rng.normal(0, 1.5, n), 0, 9).round()
    y = rng.random(n) < 1 / (1 + np.exp(-z))
    return f, y


def auc(fields, f_tr, y_tr, f_te, y_te):
    Xtr = np.c_[[f_tr[k] for k in fields]].T
    Xte = np.c_[[f_te[k] for k in fields]].T
    m = HistGradientBoostingClassifier(max_iter=200, learning_rate=0.05, max_depth=3, random_state=0).fit(Xtr, y_tr)
    return float(roc_auc_score(y_te, m.predict_proba(Xte)[:, 1]))


def build(config: dict = CONFIG) -> dict:
    rng = np.random.default_rng(config["seed"])
    f_tr, y_tr = simulate(config["nTrain"], rng)
    f_te, y_te = simulate(config["nTest"], rng)
    all_fields = MINIMAL + EXTRA
    return {
        "config": config,
        "provenance": provenance(),
        "fields": all_fields,
        "minimal": MINIMAL,
        "nAll": len(all_fields),
        "nMin": len(MINIMAL),
        "aucAll": auc(all_fields, f_tr, y_tr, f_te, y_te),
        "aucMin": auc(MINIMAL, f_tr, y_tr, f_te, y_te),
        "behindRate": float(np.mean(y_te)),
    }


if __name__ == "__main__":
    d = build()
    print({k: v for k, v in d.items() if k not in ("fields", "minimal", "config")})
