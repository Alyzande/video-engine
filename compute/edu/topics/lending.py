"""Lending lesson data: credit scoring, accuracy against fairness.

Run:  python3 compute/run.py lending
Out:  data/generated/lending.json

Simulated: personal-loan applicants with income, debt-to-income, missed payments, credit use, length of credit
history, years with their current employer, and whether they work part-time. Women are more likely to work
part-time and to have had a career break, so more of them have short time with their current employer. In the
simulation, short time with an employer is a real risk sign when it comes from frequent job changes (which the lender
can't see directly), but not after a career break. Sex is never a model feature.

Real calculations, on applicants the model never saw (the simulation knows every applicant's outcome):
- the cut-off that maximises expected profit, one cut-off for everyone;
- Gini (2 × AUC − 1) and a calibration table;
- approval rates by sex, and approval among applicants who repaid;
- candidate models: all features; without part-time; without part-time or employer tenure; with "years in work out
  of the last ten" added (a feature that tells a career break from job-hopping); and the first model trained with
  extra weight on women who repaid, at several strengths. For each: profit and the gap in approval among repayers.
"""
from __future__ import annotations

import numpy as np
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.metrics import roc_auc_score

from edu.common import provenance

CONFIG = {"seed": 5, "nTrain": 60000, "nValid": 40000, "nTest": 40000, "hopShare": 0.2, "hopEffect": 1.6, "base": -2.9, "nApps": 10000, "profitGood": 600, "lossBad": 4000,
          "weights": [1.0, 2.0, 3.0, 4.0], "maxGap": 0.02}

ALL = ["income", "dti", "missed", "util", "history", "tenure", "partTime"]
FEATS = {"all": ALL, "noPartTime": [f for f in ALL if f != "partTime"],
         "noProxies": [f for f in ALL if f not in ("partTime", "tenure")], "workYears": ALL + ["workYears"]}


def simulate(n, rng, c):
    woman = rng.random(n) < 0.5
    part = rng.random(n) < np.where(woman, 0.35, 0.10)
    brk = rng.random(n) < np.where(woman, 0.30, 0.06)
    hop = rng.random(n) < c["hopShare"]                                      # frequent job changes: unseen by the lender
    income = np.exp(rng.normal(np.log(31000), 0.35, n)) * np.where(part, 0.6, 1.0)
    tenure = rng.exponential(6, n) + 0.3
    tenure = np.where(brk, rng.uniform(0.3, 3, n), tenure)
    tenure = np.where(hop, rng.uniform(0.2, 1.8, n), tenure)
    work = np.clip(np.where(brk, 10 - rng.uniform(1, 5, n), 10 - rng.exponential(0.4, n)), 0, 10)
    history = np.clip(rng.normal(9, 4, n), 0.5, 30)
    util = np.clip(rng.beta(2, 3, n) + 0.15 * hop, 0, 1)
    dti = np.clip(rng.gamma(4, 0.07, n) + 4000 / income * rng.uniform(0.3, 1.5, n), 0.02, 1.2)
    missed = rng.poisson(0.25 + 0.5 * hop)
    z = (c["base"] + 3.0 * (dti - 0.35) + 0.55 * missed + 1.3 * (util - 0.4) - 0.04 * (history - 9)
         + c["hopEffect"] * hop - 0.35 * np.log(income / 31000) + rng.normal(0, 0.5, n))
    default = rng.random(n) < 1 / (1 + np.exp(-z))
    X = {"income": income, "dti": dti, "missed": missed, "util": util, "history": history, "tenure": tenure,
         "partTime": part.astype(float), "workYears": work}
    return X, default, woman


def matrix(X, cols):
    return np.c_[tuple(X[c] for c in cols)]


def fit(X, y, cols, w=None):
    return HistGradientBoostingClassifier(max_iter=250, learning_rate=0.05, max_depth=4, min_samples_leaf=100,
                                          random_state=0).fit(matrix(X, cols), y, sample_weight=w)


def best_cut(c, pd, y):
    order = np.argsort(pd)
    prof = np.cumsum(np.where(y[order], -c["lossBad"], c["profitGood"]))
    return float(pd[order][int(np.argmax(prof))])


def evaluate(c, pd, y, woman, cut):
    """At one cut-off on default risk (chosen on validation data): profit, approvals, the gap among repayers."""
    ok = pd <= cut
    tpr_w, tpr_m = ok[~y & woman].mean(), ok[~y & ~woman].mean()
    profit = float(np.where(y[ok], -c["lossBad"], c["profitGood"]).sum())
    return {"cut": cut, "profit": profit, "approve": float(ok.mean()),
            "rateWomen": float(ok[woman].mean()), "rateMen": float(ok[~woman].mean()),
            "tprWomen": float(tpr_w), "tprMen": float(tpr_m), "gap": float(tpr_m - tpr_w),
            "badRate": float(y[ok].mean()), "gini": float(2 * roc_auc_score(y, pd) - 1)}


def build(config: dict = CONFIG) -> dict:
    c = config
    rng = np.random.default_rng(c["seed"])
    Xtr, ytr, wtr = simulate(c["nTrain"], rng, c)
    Xva, yva, _ = simulate(c["nValid"], rng, c)
    Xte, yte, wte = simulate(c["nTest"], rng, c)

    def run(m, cols):
        cut = best_cut(c, m.predict_proba(matrix(Xva, cols))[:, 1], yva)
        return evaluate(c, m.predict_proba(matrix(Xte, cols))[:, 1], yte, wte, cut)

    models = {}
    for name, cols in FEATS.items():
        for wt in c["weights"]:
            m = fit(Xtr, ytr, cols, np.where(wtr & ~ytr, wt, 1.0))
            models[(name, wt)] = (m, cols, run(m, cols))

    base = models[("all", 1.0)][2]
    m0 = models[("all", 1.0)][0]
    pd0 = m0.predict_proba(matrix(Xte, ALL))[:, 1]
    # calibration: predicted against actual default rate, by band of predicted risk
    edges = np.array([0, 0.02, 0.04, 0.06, 0.08, 0.12, 0.2, 1.0])
    band = np.digitize(pd0, edges[1:-1])
    calib = {"predicted": [float(pd0[band == i].mean()) for i in range(len(edges) - 1)],
             "actual": [float(yte[band == i].mean()) for i in range(len(edges) - 1)],
             "count": [int((band == i).sum()) for i in range(len(edges) - 1)]}
    near5 = (pd0 > 0.04) & (pd0 < 0.06)

    # profit against cut-off, as approval share, for the chart
    order = np.argsort(pd0)
    prof = np.cumsum(np.where(yte[order], -c["lossBad"], c["profitGood"]))
    shares = np.linspace(0.05, 1.0, 40)
    curve = [float(prof[int(s * len(prof)) - 1]) for s in shares]
    scale = c["nApps"] / c["nTest"]

    cands = [{"features": k[0], "weight": k[1], **{kk: v[2][kk] for kk in ("profit", "gap", "gini", "approve")}}
             for k, v in models.items()]
    fair = [k for k, v in models.items() if abs(v[2]["gap"]) <= c["maxGap"]]
    ck = max(fair, key=lambda k: models[k][2]["profit"])
    chosen = {"features": ck[0], "weight": ck[1], **models[ck][2]}
    drop = models[("noProxies", 1.0)][2]

    return {
        "config": c,
        "provenance": provenance(),
        "nApps": c["nApps"], "profitGood": c["profitGood"], "lossBad": c["lossBad"],
        "defaultRate": float(yte.mean()),
        "approveRate": base["approve"], "badRateApproved": base["badRate"],
        "profitCurve": {"approve": np.round(shares, 3), "profit": np.round(np.array(curve) * scale, 0)},
        "bestApprove": base["approve"], "bestProfitMonth": base["profit"] * scale,
        "gini": float(np.round(base["gini"], 2)), "giniExact": base["gini"],
        "calibration": calib, "near5": float(yte[near5].mean()), "near5Pred": float(pd0[near5].mean()),
        "rateWomen": base["rateWomen"], "rateMen": base["rateMen"],
        "tprWomen": base["tprWomen"], "tprMen": base["tprMen"],
        "gapBefore": float(np.round(base["gap"] * 100)), "gapBeforeExact": base["gap"] * 100,
        "candidates": cands,
        "chosen": chosen,
        "gapAfter": float(np.round(chosen["gap"] * 100)), "gapAfterExact": chosen["gap"] * 100,
        "profitCost": float(1 - chosen["profit"] / base["profit"]),
        "dropProxies": {"gap": drop["gap"], "profitCost": float(1 - drop["profit"] / base["profit"])},
        "candidateProfitRel": [float(x["profit"] / base["profit"]) for x in cands],
    }


if __name__ == "__main__":
    d = build()
    for kk, vv in d.items():
        if kk not in ("config", "profitCurve", "provenance"):
            print(kk, vv)
