"""Random forests lesson data.

Run:  python3 compute/run.py forest
Out:  data/generated/forest.json

Synthetic flights: departure hour (6 to 22), wind speed (km/h) and how busy the airport was
(departures in that hour); label = delayed (1) or on time (0). Delays build up through the day, and
are more likely in strong wind and at busy times, with plenty of noise. Trees and forests are grown
with scikit-learn (fixed random_state) so anyone can reproduce them:

- three depth-2 trees grown on three bootstrap samples, to show one tree is fragile;
- a fully grown single tree vs a forest of 100 trees (two features tried at each split), on a large
  test set of new flights; accuracy as trees are added (votes averaged over the first m trees);
- the vote of every tree for one new flight; the out-of-bag accuracy;
- a 12-row illustration of bootstrapping (three bags of 12 draws with replacement).
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {
    "seed": 20261216,
    "nTrain": 300,
    "nTest": 3000,
    "hour": [6, 22], "wind": [0, 60], "busy": [5, 45],
    "logit": {"base": -1.1, "evening": 3.125, "eveningFrom": 17, "wind": 0.1125, "windFrom": 32, "busy": 0.105, "busyFrom": 28,
              "stormBusy": 1.8},
    "nTrees": 100, "maxFeatures": 2, "forestSeed": 7,
    "fragileSeeds": [11, 13, 18], "fragileDepth": 2,
    "curveAt": [1, 2, 3, 5, 8, 12, 20, 30, 45, 60, 80, 100],
    "board": 7,  # rows on the departures board
    "bagRows": 12, "bagSeed": 3, "bags": 3, "pickSeed": 3,
}


def make(rng, n, c):
    h = rng.integers(c["hour"][0], c["hour"][1] + 1, n)
    w = rng.integers(c["wind"][0], c["wind"][1] + 1, n)
    b = rng.integers(c["busy"][0], c["busy"][1] + 1, n)
    L = c["logit"]
    z = (L["base"] + L["evening"] * (h >= L["eveningFrom"]) + L["wind"] * (w - L["windFrom"]) + L["busy"] * (b - L["busyFrom"])
         + L["stormBusy"] * ((w > 40) & (b > 30)))
    y = (rng.uniform(size=n) < 1 / (1 + np.exp(-z))).astype(int)
    return np.column_stack([h, w, b]).astype(float), y


def tree_nodes(sk):
    """Nodes in the TreeDiagram format (id, n, late = delayed count, depth, path, leaf, feature, threshold, ...)."""
    tr = sk.tree_
    out = []

    def walk(k, depth, path):
        n = int(tr.n_node_samples[k])
        frac = tr.value[k][0] / tr.value[k][0].sum()
        node = {"id": int(k), "n": n, "late": int(round(frac[1] * n)), "depth": depth, "path": list(path)}
        if tr.children_left[k] == -1:
            node.update({"leaf": True, "predict": int(np.argmax(frac))})
        else:
            node.update({"leaf": False, "feature": int(tr.feature[k]), "threshold": float(tr.threshold[k]),
                         "left": int(tr.children_left[k]), "right": int(tr.children_right[k])})
            walk(tr.children_left[k], depth + 1, path + ("L",))
            walk(tr.children_right[k], depth + 1, path + ("R",))
        out.append(node)

    walk(0, 0, ())
    return sorted(out, key=lambda n: n["id"])


def build(config: dict = CONFIG) -> dict:
    from sklearn.ensemble import RandomForestClassifier
    from sklearn.tree import DecisionTreeClassifier

    rng = np.random.default_rng(config["seed"])
    X, y = make(rng, config["nTrain"], config)
    Xt, yt = make(rng, config["nTest"], config)

    # One tree vs the forest.
    tree = DecisionTreeClassifier(random_state=0).fit(X, y)
    forest = RandomForestClassifier(n_estimators=config["nTrees"], max_features=config["maxFeatures"], oob_score=True,
                                    random_state=config["forestSeed"]).fit(X, y)
    accTree = float((tree.predict(Xt) == yt).mean())
    accForest = float((forest.predict(Xt) == yt).mean())

    # Accuracy as trees are added: average the first m trees' probabilities, as the forest does.
    probs = np.array([e.predict_proba(Xt)[:, 1] for e in forest.estimators_])
    curve = [[m, float(((probs[:m].mean(0) > 0.5).astype(int) == yt).mean())] for m in config["curveAt"]]

    # Fragile trees: depth-2 trees on bootstrap samples of the same training data.
    fragile = []
    for s in config["fragileSeeds"]:
        idx = np.random.default_rng(s).integers(0, len(X), len(X))
        sk = DecisionTreeClassifier(max_depth=config["fragileDepth"], random_state=0).fit(X[idx], y[idx])
        fragile.append(tree_nodes(sk))

    # One new flight: every tree's vote. Pick a delayed test flight with a clear but not unanimous vote.
    votes = np.array([e.predict(Xt) for e in forest.estimators_]).astype(int)  # trees × flights
    share = votes.mean(0)
    cand = [i for i in range(len(yt)) if yt[i] == 1 and 0.68 <= share[i] <= 0.78]
    q = int(cand[0])
    qVotes = votes[:, q]

    # Bootstrapping, illustrated on 12 rows.
    br = np.random.default_rng(config["bagSeed"])
    bags = [sorted(br.integers(0, config["bagRows"], config["bagRows"]).tolist()) for _ in range(config["bags"])]
    outOfBag = [sorted(set(range(config["bagRows"])) - set(b)) for b in bags]

    # Which features each split may try (two of three), illustrated for four splits.
    pr = np.random.default_rng(config["pickSeed"])
    picks = [sorted(pr.choice(3, config["maxFeatures"], replace=False).tolist()) for _ in range(4)]

    # Departures board: the first rows of the training data, sorted by hour.
    board = sorted(range(config["board"]), key=lambda i: (X[i, 0], i))
    return {
        "provenance": provenance(),
        "config": config,
        "n": len(X), "nTest": len(Xt), "X": X, "y": y,
        "board": [{"hour": int(X[i, 0]), "wind": int(X[i, 1]), "busy": int(X[i, 2]), "delayed": int(y[i])} for i in board],
        "delayRate": float(y.mean()),
        "accTree": accTree, "accForest": accForest, "oobAcc": float(forest.oob_score_),
        "treeTrain": float((tree.predict(X) == y).mean()), "treeLeaves": int(tree.get_n_leaves()),
        "curve": curve,
        "fragile": fragile,
        "nTrees": config["nTrees"],
        "query": {"x": Xt[q], "truth": int(yt[q]), "votes": qVotes, "delayed": int(qVotes.sum()), "onTime": int(len(qVotes) - qVotes.sum())},
        "picks": picks,
        "bags": bags, "outOfBag": outOfBag,
        "oobShare": float(np.mean([len(o) for o in outOfBag]) / config["bagRows"]),
    }
