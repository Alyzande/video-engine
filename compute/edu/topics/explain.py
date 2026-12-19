"""Explainability lesson data: which columns a vet practice's no-show model relies on.

Run:  python3 compute/run.py explain
Out:  data/generated/explain.json

Simulated appointment bookings with seven columns (days booked ahead, past missed appointments, reminder sent,
appointment type, day of week, distance, travel time). Distance and travel time carry the same information.
Reminders go mostly to clients with no missed visits, so their link with attendance is partly about who gets them.
A random forest predicts no-shows. The lesson shows:
- permutation importance on held-out bookings (drop in AUC when one column is shuffled);
- shuffling the top column vs a column the model ignores;
- a second model with a meaningless pet ID number added: built-in (impurity) importance ranks it high, permutation
  importance gives it about nothing;
- distance and travel time shuffled one at a time vs together (shared credit);
- exact Shapley-style contributions for one booking (interventional, over a background sample), so the
  contributions add up to this booking's prediction minus the average prediction.
"""
from __future__ import annotations

from itertools import combinations
from math import factorial

import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import roc_auc_score
from sklearn.model_selection import train_test_split

from edu.common import provenance

CONFIG = {"seed": 3, "n": 6000, "trees": 300, "minLeaf": 3, "repeats": 10, "background": 150}

FEATURES = ["daysAhead", "pastMissed", "reminder", "apptType", "weekday", "distance", "travelTime"]
TYPES = ["vaccination", "check-up", "follow-up", "surgery"]


def simulate(config):
    rng = np.random.default_rng(config["seed"])
    n = config["n"]
    days = np.minimum(rng.gamma(1.6, 9.0, n).round(), 70)
    past = np.minimum(rng.poisson(0.55, n), 5)
    reminder = (rng.random(n) < np.where(past == 0, 0.75, 0.35)).astype(float)
    appt = rng.choice(4, n, p=[0.35, 0.3, 0.2, 0.15]).astype(float)
    weekday = rng.integers(0, 6, n).astype(float)  # Monday..Saturday
    distance = np.round(np.exp(rng.normal(1.4, 0.7, n)), 1)  # km
    travel = np.round(4 + distance * 2.4 + rng.normal(0, 2.0, n))  # minutes
    logit = (-3.0 + 0.045 * days + 0.75 * past - 0.45 * reminder
             + np.array([0.3, 0.0, 0.1, -1.4])[appt.astype(int)]
             + np.where(weekday == 0, 0.35, 0.0) + np.where(weekday == 5, 0.2, 0.0)
             + 0.07 * distance)
    y = (rng.random(n) < 1 / (1 + np.exp(-logit))).astype(int)
    X = np.column_stack([days, past, reminder, appt, weekday, distance, travel])
    pet_id = rng.permutation(n).astype(float) + 10000
    return X, y, pet_id, rng


def forest(config, X, y, seed):
    m = RandomForestClassifier(n_estimators=config["trees"], min_samples_leaf=config["minLeaf"], random_state=seed, n_jobs=-1)
    return m.fit(X, y)


def perm_drop(model, X, y, cols, rng, repeats):
    base = roc_auc_score(y, model.predict_proba(X)[:, 1])
    drops = []
    for _ in range(repeats):
        Xs = X.copy()
        idx = rng.permutation(len(X))
        Xs[:, cols] = X[idx][:, cols]  # shuffle the columns together (same order), breaking their link with y
        drops.append(base - roc_auc_score(y, model.predict_proba(Xs)[:, 1]))
    return base, float(np.mean(drops))


def shapley(model, x, background):
    """Exact Shapley values of the predicted probability, with absent features drawn from the background rows."""
    k = len(x)
    cache = {}

    def v(S):
        if S not in cache:
            Z = background.copy()
            if S:
                Z[:, list(S)] = x[list(S)]
            cache[S] = float(model.predict_proba(Z)[:, 1].mean())
        return cache[S]

    phi = np.zeros(k)
    for i in range(k):
        others = [j for j in range(k) if j != i]
        for r in range(k):
            w = factorial(r) * factorial(k - r - 1) / factorial(k)
            for S in combinations(others, r):
                phi[i] += w * (v(tuple(sorted(S + (i,)))) - v(S))
    return phi, v(()), v(tuple(range(k)))


def build(config: dict = CONFIG) -> dict:
    X, y, pet_id, rng = simulate(config)
    Xtr, Xte, ytr, yte, idtr, idte = train_test_split(X, y, pet_id, test_size=0.3, random_state=config["seed"], stratify=y)
    model = forest(config, Xtr, ytr, config["seed"])
    perm = []
    for i, f in enumerate(FEATURES):
        base, drop = perm_drop(model, Xte, yte, [i], rng, config["repeats"])
        perm.append({"feature": f, "drop": drop})
    order = sorted(perm, key=lambda p: -p["drop"])
    top = FEATURES.index(order[0]["feature"])
    Xs = Xte.copy()
    Xs[:, top] = rng.permutation(Xte[:, top])
    shuffled = float(roc_auc_score(yte, model.predict_proba(Xs)[:, 1]))
    low = FEATURES.index(order[-1]["feature"])
    Xs = Xte.copy()
    Xs[:, low] = rng.permutation(Xte[:, low])
    shuffledLow = float(roc_auc_score(yte, model.predict_proba(Xs)[:, 1]))

    # pet ID trap
    Xtr2, Xte2 = np.column_stack([Xtr, idtr]), np.column_stack([Xte, idte])
    model2 = forest(config, Xtr2, ytr, config["seed"])
    names2 = FEATURES + ["petId"]
    builtin = [{"feature": f, "imp": float(v)} for f, v in zip(names2, model2.feature_importances_)]
    perm2 = [{"feature": f, "drop": perm_drop(model2, Xte2, yte, [i], rng, config["repeats"])[1]} for i, f in enumerate(names2)]
    builtinOrder = [b["feature"] for b in sorted(builtin, key=lambda b: -b["imp"])]
    permOrder2 = [p["feature"] for p in sorted(perm2, key=lambda p: -p["drop"])]

    # shared credit
    di, ti = FEATURES.index("distance"), FEATURES.index("travelTime")
    both = perm_drop(model, Xte, yte, [di, ti], rng, config["repeats"])[1]
    corr = float(np.corrcoef(X[:, di], X[:, ti])[0, 1])

    # one booking
    p = model.predict_proba(Xte)[:, 1]
    cand = np.flatnonzero((Xte[:, 1] == 2) & (Xte[:, 2] == 0) & (Xte[:, 3] != 3) & (Xte[:, 0] <= 45))
    pick = int(cand[np.argmax(p[cand])])
    bg = Xtr[rng.choice(len(Xtr), config["background"], replace=False)]
    phi, avg, fx = shapley(model, Xte[pick], bg)

    # display rows: the chosen booking among five others (lowest to highest risk spread), and a distance/travel sample
    others = rng.choice(np.setdiff1d(np.arange(len(Xte)), [pick]), 5, replace=False)
    rows = [{"values": Xte[i].tolist(), "prob": float(p[i]), "actual": int(yte[i])} for i in list(others[:3]) + [pick] + list(others[3:])]
    some = rng.choice(np.flatnonzero(Xte[:, 1] > 0), 3, replace=False)
    none = rng.choice(np.flatnonzero(Xte[:, 1] == 0), 3, replace=False)
    sh = [int(i) for pair in zip(some, none) for i in pair]
    shuffleRows = [{"past": int(Xte[i, 1]), "actual": int(yte[i])} for i in sh]
    shuffleOrder = [int(i) for i in rng.permutation(6)]
    sc = rng.choice(len(X), 160, replace=False)
    scatter = [[float(X[i, di]), float(X[i, ti])] for i in sc]

    return {
        "rows": rows, "scatter": scatter, "shuffleRows": shuffleRows, "shuffleOrder": shuffleOrder,
        "features": FEATURES, "types": TYPES, "nBookings": len(y), "noShowRate": float(y.mean()),
        "base": float(base), "perm": perm, "order": [o["feature"] for o in order],
        "shuffled": shuffled, "shuffledLow": shuffledLow, "lowFeature": FEATURES[low],
        "builtin": builtin, "perm2": perm2, "builtinOrder": builtinOrder, "permOrder2": permOrder2,
        "idRank": builtinOrder.index("petId") + 1, "nFeatures": len(names2),
        "idPermDrop": next(q["drop"] for q in perm2 if q["feature"] == "petId"),
        "distanceDrop": perm[di]["drop"], "travelDrop": perm[ti]["drop"], "bothDrop": both, "distTravelCorr": corr,
        "booking": {"values": Xte[pick].tolist(), "prob": float(fx), "avg": avg, "contrib": phi.tolist(), "actual": int(yte[pick])},
        "days": int(Xte[pick][0]),
        "config": config, "provenance": provenance(),
    }


if __name__ == "__main__":
    d = build()
    print("rate", round(d["noShowRate"], 3), "base", round(d["base"], 3), "shuffled", round(d["shuffled"], 3), "low", d["lowFeature"], round(d["shuffledLow"], 3))
    for q in sorted(d["perm"], key=lambda q: -q["drop"]):
        print("  perm", q["feature"], round(q["drop"], 4))
    print("builtin", d["builtinOrder"], "idRank", d["idRank"])
    print("perm2", d["permOrder2"], "idPerm", round(d["idPermDrop"], 4))
    print("dist", round(d["distanceDrop"], 4), "travel", round(d["travelDrop"], 4), "both", round(d["bothDrop"], 4), "corr", round(d["distTravelCorr"], 2))
    b = d["booking"]
    print("booking", b["values"], round(b["prob"], 3), round(b["avg"], 3), [round(c, 3) for c in b["contrib"]], b["actual"])
