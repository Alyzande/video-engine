"""Imbalanced classes lesson data.

Run:  python3 compute/run.py imbalance
Out:  data/generated/imbalance.json

Simulated rail track sections. Each has sensor readings (vibration, gauge deviation, temperature
swing), its age and the tonnage it carries. Faults are drawn from a logistic model of those columns,
tuned so that about 2% of sections have a fault.

Half the sections train the models (stratified), the other half test them. Every number on screen
is counted on the test half.
- "Lazy" model: says every section is fine.
- Usual model: logistic regression (standardised inputs), default 0.5 threshold.
- Weighted model: the same with class_weight="balanced", so each fault counts (fine / faults) times
  as much as a fine section in training.
- Lower threshold: the usual model's threshold lowered until it finds as many faults as the weighted
  model.

Scene 7 compares an ordinary 5-fold split with a stratified one on a small sample of 500 sections.
"""
from __future__ import annotations

import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, precision_score, recall_score
from sklearn.model_selection import KFold, StratifiedKFold, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

from edu.common import provenance

CONFIG = {
    "seed": 0,
    "n": 10000,
    "intercept": -12.0,
    "strength": 1.4,
    "gridCols": 40,
    "gridRows": 25,
    "binWidth": 0.05,
    "grid": 201,
    "splitSample": 500,
    "folds": 5,
}


def simulate(config: dict = CONFIG):
    r = np.random.default_rng(config["seed"])
    n = config["n"]
    vib = r.gamma(2, 1, n)
    gauge = np.abs(r.normal(0, 2, n))
    swing = r.normal(25, 6, n)
    age = r.uniform(0, 40, n)
    tons = r.gamma(3, 10, n)
    k = config["strength"]
    logit = config["intercept"] + k * (0.8 * vib + 0.5 * gauge + 0.05 * (swing - 25) + 0.05 * age + 0.025 * tons)
    y = (r.uniform(size=n) < 1 / (1 + np.exp(-logit))).astype(int)
    return np.c_[vib, gauge, swing, age, tons], y


def scores(Xtr, ytr, Xte, weight=None):
    m = make_pipeline(StandardScaler(), LogisticRegression(class_weight=weight, max_iter=2000)).fit(Xtr, ytr)
    return m.predict_proba(Xte)[:, 1]


def metrics(y, pred):
    return {"recall": float(recall_score(y, pred)), "precision": float(precision_score(y, pred, zero_division=0)),
            "accuracy": float(accuracy_score(y, pred)), "alarms": int(pred.sum()), "found": int((pred & y).sum())}


def build(config: dict = CONFIG) -> dict:
    X, y = simulate(config)
    Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.5, random_state=0, stratify=y)
    sPlain = scores(Xtr, ytr, Xte)
    sWeighted = scores(Xtr, ytr, Xte, "balanced")
    lazy = metrics(yte, np.zeros_like(yte))
    plain = metrics(yte, (sPlain >= 0.5).astype(int))
    weighted = metrics(yte, (sWeighted >= 0.5).astype(int))
    weight = float((ytr == 0).sum() / (ytr == 1).sum())

    # Lower threshold on the usual model: the highest cut-off that finds at least as many faults as the weighted model.
    cands = np.sort(np.unique(sPlain))[::-1]
    thrLow = next(float(t) for t in cands if recall_score(yte, (sPlain >= t).astype(int)) >= weighted["recall"])
    lowered = metrics(yte, (sPlain >= thrLow).astype(int))

    # Score histogram and cut-offs for the usual model (share of each group, as in ScoreHist).
    nT = len(yte)
    pos, neg = sPlain[yte == 1], sPlain[yte == 0]
    edges = np.arange(0, 1 + config["binWidth"] / 2, config["binWidth"])
    hPos, _ = np.histogram(pos, bins=edges)
    hNeg, _ = np.histogram(neg, bins=edges)
    order = np.sort(sPlain)[::-1]
    grid = []
    for q in np.linspace(0, 1, config["grid"]):
        m = int(round(q * nT))
        thr = float(order[m - 1]) if m > 0 else 1.0
        sent = sPlain >= thr if m > 0 else np.zeros(nT, bool)
        grid.append({"q": float(q), "thr": thr, "tpr": float((sent & (yte == 1)).sum() / len(pos)),
                     "fpr": float((sent & (yte == 0)).sum() / len(neg))})
    q05 = float(np.mean(sPlain >= 0.5))
    qLow = float(np.mean(sPlain >= thrLow))

    # A stretch of the test sections for the grid view.
    k = config["gridCols"] * config["gridRows"]
    stretch = [int(v) for v in yte[:k]]

    # Splits on a small sample: an ordinary shuffled split can leave a part with no faults.
    ys = y[:config["splitSample"]]
    Xs = np.zeros((len(ys), 1))
    plainFolds, seedUsed = None, None
    for s in range(100):
        counts = [int(ys[te].sum()) for _, te in KFold(config["folds"], shuffle=True, random_state=s).split(Xs)]
        if min(counts) == 0:
            plainFolds, seedUsed = counts, s
            break
    stratFolds = [int(ys[te].sum()) for _, te in StratifiedKFold(config["folds"], shuffle=True, random_state=0).split(Xs, ys)]

    return {
        "provenance": provenance(),
        "config": config,
        "n": int(len(y)), "nFault": int(y.sum()), "rate": float(y.mean()),
        "nTest": int(nT), "nTestFault": int(yte.sum()), "nTestFine": int(nT - yte.sum()),
        "weight": weight,
        "lazy": lazy, "plain": plain, "weighted": weighted, "lowered": lowered, "thrLow": thrLow,
        "accLazy": lazy["accuracy"],
        "meanScoreWeighted": float(sWeighted.mean()), "meanScorePlain": float(sPlain.mean()), "testRate": float(yte.mean()),
        "hist": {"edges": [float(e) for e in edges], "posShare": [float(c / len(pos)) for c in hPos],
                 "negShare": [float(c / len(neg)) for c in hNeg]},
        "grid": grid, "q05": q05, "qLow": qLow,
        "stretch": stretch, "stretchFaults": int(sum(stretch)),
        "split": {"n": int(len(ys)), "faults": int(ys.sum()), "plain": plainFolds, "plainSeed": seedUsed, "stratified": stratFolds},
    }
