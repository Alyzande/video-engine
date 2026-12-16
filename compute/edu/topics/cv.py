"""Cross-validation lesson data.

Run:  python3 compute/run.py cv
Out:  data/generated/cv.json

Synthetic gym members: visits per month and months since joining; label = renewed (1) or cancelled
(0). Members who visit more, and who have been members longer, renew more often, with plenty of
noise. The model is k-nearest neighbours on standardised features (scikit-learn pipeline).

- A final test set (20%) is locked away first; everything else uses the remaining "development" rows.
- Five random 80/20 splits of the development rows give five different test accuracies (k = 15).
- 5-fold cross-validation (shuffled, fixed seed) gives five fold scores, their mean and spread.
- Cross-validated accuracy for odd k from 1 to 41 picks the best k; that model, refitted on all
  development rows, is scored once on the locked test set.
- Stratified folds keep the same share of cancellations; time-series folds train on the past only.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {
    "seed": 20261216,
    "n": 250, "testShare": 0.2,
    "visits": [0, 20], "months": [1, 36],
    "logit": {"base": -2.0, "visits": 0.28, "months": 0.06},
    "k": 15, "folds": 5, "splitSeeds": [1, 2, 3, 4, 5], "foldSeed": 0,
    "kGrid": list(range(1, 42, 2)),
    "timeBlocks": 6,
    "zY": [-2.0, 2.0], "plotAspect": 788 / 470,
}


def make(rng, n, c):
    v = rng.integers(c["visits"][0], c["visits"][1] + 1, n)
    m = rng.integers(c["months"][0], c["months"][1] + 1, n)
    L = c["logit"]
    z = L["base"] + L["visits"] * v + L["months"] * m
    y = (rng.uniform(size=n) < 1 / (1 + np.exp(-z))).astype(int)
    return np.column_stack([v, m]).astype(float), y


def model(k):
    from sklearn.neighbors import KNeighborsClassifier
    from sklearn.pipeline import make_pipeline
    from sklearn.preprocessing import StandardScaler

    return make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=k))


def build(config: dict = CONFIG) -> dict:
    from sklearn.model_selection import KFold, StratifiedKFold, train_test_split

    rng = np.random.default_rng(config["seed"])
    X, y = make(rng, config["n"], config)
    n = len(y)
    nTest = int(round(n * config["testShare"]))
    locked = np.arange(n - nTest, n)  # rows are already in random order: lock the last fifth
    dev = np.arange(n - nTest)
    Xd, yd = X[dev], y[dev]
    nd = len(dev)

    # Five random splits of the development rows.
    splits = []
    for s in config["splitSeeds"]:
        tr, te = train_test_split(np.arange(nd), test_size=config["testShare"], random_state=s)
        acc = float((model(config["k"]).fit(Xd[tr], yd[tr]).predict(Xd[te]) == yd[te]).mean())
        roles = np.array(["T"] * nd)
        roles[te] = "V"
        splits.append({"roles": "".join(roles), "acc": acc})
    accs = [s["acc"] for s in splits]

    # 5-fold cross-validation. For drawing, rows are ordered by fold, so each fold is one block.
    kf = KFold(n_splits=config["folds"], shuffle=True, random_state=config["foldSeed"])
    fold_of = np.empty(nd, dtype=int)
    for f, (_, te) in enumerate(kf.split(Xd)):
        fold_of[te] = f
    order = np.argsort(fold_of, kind="stable")
    folds = []
    for f, (tr, te) in enumerate(kf.split(Xd)):
        acc = float((model(config["k"]).fit(Xd[tr], yd[tr]).predict(Xd[te]) == yd[te]).mean())
        roles = np.where(fold_of[order] == f, "V", "T")
        folds.append({"roles": "".join(roles), "acc": acc})
    cvScores = [f["acc"] for f in folds]
    cvMean, cvSd = float(np.mean(cvScores)), float(np.std(cvScores, ddof=1))

    # Tuning k by cross-validated accuracy (same folds for every k).
    curve = []
    for k in config["kGrid"]:
        sc = [float((model(k).fit(Xd[tr], yd[tr]).predict(Xd[te]) == yd[te]).mean()) for tr, te in kf.split(Xd)]
        curve.append([k, float(np.mean(sc))])
    kBest = int(max(curve, key=lambda p: (round(p[1], 9), -p[0]))[0])
    best = model(kBest).fit(Xd, yd)
    testAcc = float((best.predict(X[locked]) == y[locked]).mean())

    # Final-test picture: locked rows on the left, then the fold blocks.
    lockRows = ["L" * nTest + f["roles"] for f in folds]

    # Stratified folds: each fold's members sorted by class (c = cancelled, r = renewed).
    skf = StratifiedKFold(n_splits=config["folds"], shuffle=True, random_state=config["foldSeed"])
    strat, stratShare = [], []
    for _, te in skf.split(Xd, yd):
        yy = np.sort(yd[te])
        strat.append("".join("c" if v == 0 else "r" for v in yy))
        stratShare.append(float(1 - yy.mean()))

    # Time-series folds: blocks of time; round i trains on blocks 0..i and tests on block i + 1.
    B = config["timeBlocks"]
    per = 8
    timeRows = []
    for i in range(B - 1):
        timeRows.append("T" * (per * (i + 1)) + "V" * per + "." * (per * (B - i - 2)))

    Z = (X[dev] - X[dev].mean(0)) / X[dev].std(0)
    half = (config["zY"][1] - config["zY"][0]) * config["plotAspect"] / 2
    cx = (Z[:, 0].min() + Z[:, 0].max()) / 2

    return {
        "provenance": provenance(),
        "zDomain": {"x": [cx - half, cx + half], "y": config["zY"]},
        "config": config,
        "n": n, "nDev": nd, "nTest": nTest,
        # Display only: visits and months are whole numbers, so a small jitter stops members hiding behind each other.
        "allJitter": X + np.random.default_rng(config["seed"] + 1).uniform(-0.38, 0.38, X.shape), "all": X, "series": np.where(y == 1, 0, 1), "nRenewed": int(y.sum()), "nCancelled": int(n - y.sum()),
        "domain": {"x": [-1.0, 21.0], "y": [0.0, 38.0]},
        "X": X[dev], "y": y[dev], "cancelRate": float(1 - y.mean()),
        "mean": X[dev].mean(0), "sd": X[dev].std(0),
        "z": Z,
        "splits": splits, "splitRoles": [s["roles"] for s in splits], "splitAcc": accs,
        "accMin": float(min(accs)), "accMax": float(max(accs)),
        "folds": config["folds"], "foldRoles": [f["roles"] for f in folds], "cvScores": cvScores,
        "cvScoresPct": [100 * s for s in cvScores], "splitAccPct": [100 * a for a in accs],
        "cvMean": cvMean, "cvSd": cvSd, "cvMeanPct": 100 * cvMean, "cvLoPct": 100 * (cvMean - cvSd), "cvHiPct": 100 * (cvMean + cvSd),
        "curve": curve, "kBest": kBest, "kMax": config["kGrid"][-1],
        "bestCv": float(dict((int(k), a) for k, a in curve)[kBest]),
        "testAcc": testAcc,
        "lockRows": lockRows,
        "strat": strat, "stratShare": stratShare,
        "timeRows": timeRows,
        "modelsTrained": {"x": [0, 1, 2, 3, 4], "y": [1, 2, 3, 4, 5]},
    }
