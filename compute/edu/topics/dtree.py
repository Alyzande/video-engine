"""Decision tree lesson data: every split, impurity, region and accuracy in the video comes from here.

Run:  python3 compute/run.py dtree
Out:  data/generated/dtree.json

Synthetic parcel deliveries: route distance (km) and number of stops on the van's route; label = late.
Late deliveries are far more likely on long routes with many stops. Trees are grown with scikit-learn (Gini, random_state 0) so anyone can reproduce them; the scene 2 cut
sweep and impurities are also computed directly here and cross-checked in the tests. Training data is what the video plots; a separate test set measures
accuracy on new deliveries.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {
    "seed": 20261287,
    "nTrain": 120,
    "nTest": 400,
    "distance": [1.0, 60.0],  # km
    "stops": [5, 60],
    # P(late): long AND busy routes are usually late; long OR busy sometimes; short and quiet rarely.
    "pLate": {"both": 0.85, "longOnly": 0.22, "busyOnly": 0.15, "neither": 0.05},
    "longKm": 30.0,
    "busyStops": 35,
    "maxDepthSweep": 10,
    "showDepth": 2,  # the tree drawn and read in scenes 4-5
}


def gini(y: np.ndarray) -> float:
    if len(y) == 0:
        return 0.0
    p = y.mean()
    return float(1 - p ** 2 - (1 - p) ** 2)


def best_split(X: np.ndarray, y: np.ndarray):
    """Best (feature, threshold) by weighted Gini; None if no split reduces impurity."""
    n = len(y)
    best = None
    parent = gini(y)
    for f in range(X.shape[1]):
        vals = np.unique(X[:, f])
        for a, b in zip(vals, vals[1:]):
            t = (a + b) / 2
            left = X[:, f] <= t
            w = (left.sum() * gini(y[left]) + (~left).sum() * gini(y[~left])) / n
            if w < parent - 1e-12 and (best is None or w < best[2] - 1e-12):
                best = (f, float(t), float(w))
    return best


def fit(X, y, max_depth, bounds):
    """Grow a CART tree with scikit-learn (Gini, random_state 0, so anyone can reproduce it) and read
    out its nodes (for the diagram) and leaf rectangles (for the plot)."""
    from sklearn.tree import DecisionTreeClassifier

    sk = DecisionTreeClassifier(max_depth=max_depth, random_state=0).fit(X, y)
    tr = sk.tree_
    nodes, leaves = [], []

    def walk(k, depth, b, path):
        idx = [i for i in range(len(X)) if inside(X[i], b)]
        yk = y[idx]
        node = {"id": k, "n": int(tr.n_node_samples[k]), "late": int(yk.sum()), "gini": float(tr.impurity[k]),
                "depth": depth, "path": list(path)}
        nodes.append(node)
        if tr.children_left[k] == -1:
            node["leaf"] = True
            node["predict"] = int(np.argmax(tr.value[k][0]))
            leaves.append({"x0": b[0], "x1": b[1], "y0": b[2], "y1": b[3], "predict": node["predict"], "n": node["n"], "late": node["late"]})
            return
        f, t = int(tr.feature[k]), float(tr.threshold[k])
        node.update({"leaf": False, "feature": f, "threshold": t, "left": int(tr.children_left[k]), "right": int(tr.children_right[k])})
        lb, rb = list(b), list(b)
        if f == 0:
            lb[1], rb[0] = t, t
        else:
            lb[3], rb[2] = t, t
        walk(tr.children_left[k], depth + 1, lb, path + ("L",))
        walk(tr.children_right[k], depth + 1, rb, path + ("R",))

    def inside(x, b):
        # A split sends x ≤ t left and x > t right, so a region is (lo, hi] (closed below at the plot edge).
        def ok(v, lo, hi, edge):
            return (v > lo or lo == edge) and v <= hi
        return ok(x[0], b[0], b[1], bounds[0]) and ok(x[1], b[2], b[3], bounds[2])

    walk(0, 0, list(bounds), ())
    nodes.sort(key=lambda n: n["id"])
    return nodes, leaves, sk


def make(rng, n, c):
    d = np.round(rng.uniform(*c["distance"], n), 1)
    s = rng.integers(c["stops"][0], c["stops"][1] + 1, n).astype(float)
    long_, busy = d > c["longKm"], s > c["busyStops"]
    p = np.where(long_ & busy, c["pLate"]["both"], np.where(long_, c["pLate"]["longOnly"],
                 np.where(busy, c["pLate"]["busyOnly"], c["pLate"]["neither"])))
    y = (rng.uniform(size=n) < p).astype(int)
    return np.column_stack([d, s]), y


def build(config: dict = CONFIG) -> dict:
    rng = np.random.default_rng(config["seed"])
    X, y = make(rng, config["nTrain"], config)
    Xt, yt = make(rng, config["nTest"], config)
    bounds = [0.0, 62.0, 0.0, 64.0]

    # Scene 2: weighted Gini for every vertical cut on distance (the root's feature).
    vals = np.unique(X[:, 0])
    cuts = [(a + b) / 2 for a, b in zip(vals, vals[1:])]
    def side(mask):
        return {"n": int(mask.sum()), "late": int(y[mask].sum()), "gini": gini(y[mask])}
    cut_table = []
    for t in cuts:
        left = X[:, 0] <= t
        cut_table.append({"t": float(t), "left": side(left), "right": side(~left),
                          "weighted": (left.sum() * gini(y[left]) + (~left).sum() * gini(y[~left])) / len(y)})

    sweep = []
    for d in list(range(1, config["maxDepthSweep"] + 1)) + [None]:
        nodes, leaves, sk = fit(X, y, d, bounds)
        sweep.append({"depth": d if d is not None else int(sk.get_depth()),
                      "unlimited": d is None,
                      "train": float((sk.predict(X) == y).mean()), "test": float((sk.predict(Xt) == yt).mean()),
                      "leaves": len(leaves)})
    limited = [s for s in sweep if not s["unlimited"]]
    best = max(limited, key=lambda s: (s["test"], -s["depth"]))
    full_nodes, full_leaves, _ = fit(X, y, None, bounds)
    show_nodes, show_leaves, _ = fit(X, y, config["showDepth"], bounds)
    d1_nodes, d1_leaves, _ = fit(X, y, 1, bounds)
    root = show_nodes[0]
    right = show_nodes[root["right"]]

    return {
        "provenance": provenance(),
        "config": config,
        "points": X, "labels": y, "n": int(len(y)), "nLate": int(y.sum()),
        "testPoints": Xt, "testLabels": yt,
        "domain": {"x": bounds[:2], "y": bounds[2:]},
        "cuts": cut_table,
        "root": {"threshold": root["threshold"], "feature": root["feature"],
                 "weightedGini": (show_nodes[root["left"]]["n"] * show_nodes[root["left"]]["gini"]
                                  + show_nodes[root["right"]]["n"] * show_nodes[root["right"]]["gini"]) / root["n"],
                 "giniBefore": root["gini"]},
        "rightSplit": {"feature": right.get("feature"), "threshold": right.get("threshold")},
        "depth1": {"nodes": d1_nodes, "leaves": d1_leaves},
        "tree": {"nodes": show_nodes, "leaves": show_leaves},
        "full": {"nodes": len(full_nodes), "leaves": full_leaves, "depth": max(n["depth"] for n in full_nodes)},
        "sweep": sweep,
        "fullTrain": sweep[-1]["train"], "fullTest": sweep[-1]["test"],
        "best": best,
        "curves": {"train": [[s["depth"], s["train"]] for s in limited], "test": [[s["depth"], s["test"]] for s in limited]},
        # Spoken thresholds: stops are whole numbers, so "≤ 35.5" means "more than 35" on the other side.
        "say": {"km": root["threshold"], "stops": int(np.floor(right["threshold"]))},
        "lateLeaf": next({"n": n["n"], "late": n["late"]} for n in show_nodes if n.get("leaf") and n["predict"] == 1),
        "lateLeafIndex": next(i for i, l in enumerate(show_leaves) if l["predict"] == 1),
        "lateLeafPath": next(n["path"] for n in show_nodes if n.get("leaf") and n["predict"] == 1),
    }
