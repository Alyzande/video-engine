"""Precision and recall lesson data: every count, rate and curve in the video comes from here.

Run:  python3 compute/run.py pr
Out:  data/generated/pr.json

Synthetic card payments: 1,000 payments, 10 of them fraud. A model gives each a risk score in [0, 1]
(good payments mostly low, fraud mostly high, overlapping). Payments scoring at or above the cut-off
are flagged. Counts, precision, recall and F1 are computed from these scores and cross-checked against
scikit-learn in the tests. Score curves are Gaussian kernel density estimates of the same scores.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {
    "seed": 20261215,
    "n": 1000,
    "fraud": 10,
    "goodScores": {"a": 2.0, "b": 9.0},  # Beta distribution for good payments
    "fraudScores": {"a": 5.0, "b": 2.6},  # Beta distribution for fraud
    "threshold": 0.5,  # the cut-off used in scenes 2-4 and 8
    "sweep": [0.5, 0.35, 0.72, 0.5],  # scene 5: lower it, raise it, back
    "kde": {"grid": 201, "bwGood": 0.035, "bwFraud": 0.07},
    "gridCols": 40,
}


def counts(y: np.ndarray, s: np.ndarray, t: float) -> dict:
    flag = s >= t
    tp = int((flag & y).sum())
    fp = int((flag & ~y).sum())
    fn = int((~flag & y).sum())
    tn = int((~flag & ~y).sum())
    p = tp / (tp + fp) if tp + fp else 1.0
    r = tp / (tp + fn) if tp + fn else 0.0
    f1 = 2 * p * r / (p + r) if p + r else 0.0
    return {"threshold": t, "tp": tp, "fp": fp, "fn": fn, "tn": tn, "flagged": tp + fp, "positives": tp + fn,
            "precision": p, "recall": r, "f1": f1, "accuracy": (tp + tn) / len(y)}


def kde(values: np.ndarray, grid: np.ndarray, bw: float) -> np.ndarray:
    """Gaussian KDE, reflected at 0 and 1 so the density stays on the score range."""
    d = np.zeros_like(grid)
    for v in values:
        for m in (v, -v, 2 - v):
            d += np.exp(-0.5 * ((grid - m) / bw) ** 2)
    return d / (len(values) * bw * np.sqrt(2 * np.pi))


def build(config: dict = CONFIG) -> dict:
    rng = np.random.default_rng(config["seed"])
    n, nf = config["n"], config["fraud"]
    g, f = config["goodScores"], config["fraudScores"]
    scores_good = rng.beta(g["a"], g["b"], n - nf)
    scores_fraud = rng.beta(f["a"], f["b"], nf)
    # Shuffle positions in the grid so fraud is scattered, not clumped.
    order = rng.permutation(n)
    s = np.empty(n)
    y = np.zeros(n, dtype=bool)
    s[order[:nf]] = scores_fraud
    y[order[:nf]] = True
    s[order[nf:]] = scores_good
    s = np.round(s, 4)

    t = config["threshold"]
    main = counts(y, s, t)
    baseline = counts(y, s, 1.01)  # "never fraud"

    # Threshold table: every distinct cut-off between scores, for exact readouts at any slider position.
    cuts = np.unique(np.concatenate([[0.0], s, [1.0]]))
    table = [counts(y, s, float(c)) for c in cuts]
    k = config["kde"]
    grid = np.linspace(0, 1, k["grid"])
    dens_good = kde(s[~y], grid, k["bwGood"])
    dens_fraud = kde(s[y], grid, k["bwFraud"])
    # PR curve points from high cut-off to low (recall rising).
    pr_curve = [[c["recall"], c["precision"], c["threshold"]] for c in reversed(table) if c["flagged"] > 0]

    return {
        "provenance": provenance(),
        "config": config,
        "n": n,
        "isFraud": y.astype(int),
        "scores": s,
        "fraudIndices": np.flatnonzero(y),
        "flaggedIndices": np.flatnonzero(s >= t),
        "baseline": baseline,
        "main": main,
        "sweep": [counts(y, s, c) for c in config["sweep"]],
        "table": {"threshold": [c["threshold"] for c in table], "precision": [c["precision"] for c in table],
                  "recall": [c["recall"] for c in table], "flagged": [c["flagged"] for c in table]},
        "density": {"grid": grid, "good": dens_good, "fraud": dens_fraud},
        "prCurve": pr_curve,
        "fraudScores": np.sort(s[y]),
    }
