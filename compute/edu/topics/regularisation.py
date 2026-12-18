"""Regularisation lesson data.

Run:  python3 compute/run.py regularisation
Out:  data/generated/regularisation.json

Simulated building society: `nMonths` months of `nFeatures` economic indicators, and the money savers
deposited each month (£ million). The indicators move together (three shared economic factors plus
their own slow-moving noise). Only four of them matter: the society's own savings rate (+), rivals'
best rate (-), wage growth (+) and average house prices (+). The rest have no effect.

The first `nTrain` months train the models; the remaining months test them (errors are mean absolute
errors in £ million). Columns are standardised on the training months.
- Plain: ordinary least squares on every column.
- Ridge: squared-weight penalty, strength chosen by 5-fold cross-validation on the training months.
- Lasso: absolute-weight penalty, strength chosen the same way.
- Paths: the weights (and test error) across a grid of strengths, for the animations.
- Scaling: what the same-sized effect costs in penalty when the column is in percent (own savings
  rate) or in pounds (house prices).
"""
from __future__ import annotations

import numpy as np
from sklearn.linear_model import Lasso, LinearRegression, Ridge
from sklearn.model_selection import KFold, cross_val_score
from sklearn.preprocessing import StandardScaler

from edu.common import provenance

CONFIG = {
    "seed": 1,
    "nMonths": 72,
    "nTrain": 48,
    "nFeatures": 40,
    "beta": [4.0, -3.0, 2.5, 2.0],
    "base": 120.0,
    "noise": 3.0,
    "ridgeGrid": [-2.0, 3.0, 51],
    "lassoGrid": [-2.0, 1.0, 46],
    "folds": 5,
    # raw units for the scaling scene: own savings rate (%) and average house price (£)
    "rawOwn": [3.5, 0.6],
    "rawHouse": [285000.0, 8000.0],
}


def simulate(config: dict = CONFIG):
    r = np.random.default_rng(config["seed"])
    T, F = config["nMonths"], config["nFeatures"]
    f = np.zeros((T, 3))
    for t in range(1, T):
        f[t] = 0.9 * f[t - 1] + r.normal(0, 0.4, 3)
    load = r.normal(0, 1, (3, F))
    X = f @ load
    e = np.zeros((T, F))
    for t in range(1, T):
        e[t] = 0.7 * e[t - 1] + r.normal(0, 0.7, F)
    X = X + e
    beta = np.zeros(F)
    beta[: len(config["beta"])] = config["beta"]
    y = config["base"] + X @ beta + r.normal(0, config["noise"], T)
    return X, y, beta


def mae(model, X, y) -> float:
    return float(np.abs(model.predict(X) - y).mean())


def cv_errors(make, alphas, X, y, folds):
    cv = KFold(folds, shuffle=True, random_state=0)
    return np.array([-cross_val_score(make(a), X, y, cv=cv, scoring="neg_mean_absolute_error").mean() for a in alphas])


def build(config: dict = CONFIG) -> dict:
    X, y, beta = simulate(config)
    n = config["nTrain"]
    sc = StandardScaler().fit(X[:n])
    A, B = sc.transform(X[:n]), sc.transform(X[n:])
    ytr, yte = y[:n], y[n:]

    ols = LinearRegression().fit(A, ytr)

    rg = np.logspace(*config["ridgeGrid"][:2], int(config["ridgeGrid"][2]))
    make_ridge = lambda a: Ridge(alpha=a)  # noqa: E731
    ridge_cv = cv_errors(make_ridge, rg, A, ytr, config["folds"])
    ib = int(np.argmin(ridge_cv))
    ridge = make_ridge(rg[ib]).fit(A, ytr)
    ridge_path = [make_ridge(a).fit(A, ytr) for a in rg]

    lg = np.logspace(*config["lassoGrid"][:2], int(config["lassoGrid"][2]))
    make_lasso = lambda a: Lasso(alpha=a, max_iter=100000)  # noqa: E731
    lasso_cv = cv_errors(make_lasso, lg, A, ytr, config["folds"])
    il = int(np.argmin(lasso_cv))
    lasso = make_lasso(lg[il]).fit(A, ytr)
    lasso_path = [make_lasso(a).fit(A, ytr) for a in lg]
    kept = [int(i) for i in np.flatnonzero(np.abs(lasso.coef_) > 1e-9)]

    # Penalty illustration, as ridge minimises it: fit error (sum of squared errors) + strength x sum of squared weights.
    def parts(m):
        sse = float(np.sum((m.predict(A) - ytr) ** 2))
        size = float(np.sum(m.coef_**2))
        return {"fit": round(sse, 1), "size": round(size, 1), "penalty": round(float(rg[ib]) * size, 1)}

    # Scaling: the same effect (the ridge model's change in deposits for a typical, one-standard-deviation move)
    # needs a much bigger weight when the column is in small units, so it pays a much bigger penalty.
    own_sd, house_sd = config["rawOwn"][1], config["rawHouse"][1]
    w_own, w_house = float(ridge.coef_[0]) / own_sd, float(ridge.coef_[3]) / house_sd

    r2 = lambda v: [round(float(x), 3) for x in v]  # noqa: E731
    return {
        "nMonths": config["nMonths"],
        "nTrain": n,
        "nTest": config["nMonths"] - n,
        "nFeatures": config["nFeatures"],
        "nTrue": len(config["beta"]),
        "trueBeta": r2(beta),
        "deposits": r2(y),
        "trainErr": round(mae(ols, A, ytr), 1),
        "testErr": round(mae(ols, B, yte), 1),
        "testErrMean": round(float(np.abs(yte - ytr.mean()).mean()), 1),
        "trainErrRidge": round(mae(ridge, A, ytr), 1),
        "testErrRidge": round(mae(ridge, B, yte), 1),
        "testErrLasso": round(mae(lasso, B, yte), 1),
        "pred": {k: [round(float(v), 2) for v in m.predict(np.r_[A, B])] for k, m in (("ols", ols), ("ridge", ridge), ("lasso", lasso))},
        "olsW": r2(ols.coef_),
        "ridgeW": r2(ridge.coef_),
        "lassoW": r2(lasso.coef_),
        "olsMaxW": round(float(np.abs(ols.coef_).max()), 1),
        "penalty": {"ols": parts(ols), "ridge": parts(ridge), "alpha": round(float(rg[ib]), 2)},
        "ridgePath": {"logAlpha": r2(np.log10(rg)), "w": [r2(m.coef_) for m in ridge_path],
                      "test": [round(mae(m, B, yte), 2) for m in ridge_path], "cv": [round(float(v), 2) for v in ridge_cv], "best": ib},
        "lassoPath": {"logAlpha": r2(np.log10(lg)), "w": [r2(m.coef_) for m in lasso_path],
                      "nonzero": [int(np.sum(np.abs(m.coef_) > 1e-9)) for m in lasso_path],
                      "test": [round(mae(m, B, yte), 2) for m in lasso_path], "cv": [round(float(v), 2) for v in lasso_cv], "best": il},
        "nKept": len(kept),
        "kept": kept,
        "keptTrue": int(sum(1 for i in kept if i < len(config["beta"]))),
        "scaling": {"effectOwn": round(float(ridge.coef_[0]), 2), "effectHouse": round(float(ridge.coef_[3]), 2),
                    "sdOwn": own_sd, "sdHouse": house_sd, "wOwn": round(w_own, 3), "wHouse": float(f"{w_house:.3g}"),
                    "penOwn": round(w_own**2, 2), "penHouse": float(f"{w_house**2:.3g}")},
        "config": config,
        "provenance": provenance(),
    }
