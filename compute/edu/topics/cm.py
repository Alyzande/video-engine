"""Confusion matrix lesson data.

Run:  python3 compute/run.py cm
Out:  data/generated/cm.json

Simulated camera-trap photos from one week: fox, badger, hedgehog, or empty (most frames). A model's
predictions are drawn from a fixed table of "what each true class gets called" (badgers are often
mistaken for hedgehogs at night), with a fixed seed, so the counts are exact and reproducible.
Rows = true class, columns = predicted class (scikit-learn's convention). A lazy model that always
answers "empty" is scored on the same photos.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CLASSES = ["fox", "badger", "hedgehog", "empty"]
CONFIG = {
    "seed": 20261217,
    "counts": {"fox": 40, "badger": 30, "hedgehog": 30, "empty": 900},
    # P(predicted | true), rows in CLASSES order.
    "calledAs": [
        [0.85, 0.05, 0.02, 0.08],
        [0.05, 0.55, 0.30, 0.10],
        [0.02, 0.12, 0.76, 0.10],
        [0.010, 0.005, 0.015, 0.970],
    ],
    "gridTiles": 100,
}


def build(config: dict = CONFIG) -> dict:
    rng = np.random.default_rng(config["seed"])
    K = len(CLASSES)
    y_true, y_pred = [], []
    for i, c in enumerate(CLASSES):
        n = config["counts"][c]
        row = rng.multinomial(n, config["calledAs"][i])
        for j in range(K):
            y_true += [i] * int(row[j])
            y_pred += [j] * int(row[j])
    y_true, y_pred = np.array(y_true), np.array(y_pred)
    M = np.zeros((K, K), dtype=int)
    for t, p in zip(y_true, y_pred):
        M[t, p] += 1
    n = int(M.sum())
    acc = float(np.trace(M) / n)
    recall = M.diagonal() / M.sum(1)
    precision = M.diagonal() / np.maximum(M.sum(0), 1)
    rowPct = M / M.sum(1, keepdims=True)

    E = CLASSES.index("empty")
    lazy = np.zeros_like(M)
    lazy[:, E] = M.sum(1)
    lazyAcc = float(lazy[E, E] / n)

    # Photo grid for scene 1: 100 tiles in proportion to the classes, shuffled with a fixed seed.
    tiles = []
    for i, c in enumerate(CLASSES):
        tiles += [i] * int(round(config["gridTiles"] * config["counts"][c] / n))
    tiles = np.random.default_rng(config["seed"] + 1).permutation(tiles)

    B, H = CLASSES.index("badger"), CLASSES.index("hedgehog")
    return {
        "provenance": provenance(),
        "config": config,
        "classes": CLASSES,
        "n": n, "matrix": M, "rowPct": rowPct,
        "accuracy": acc, "recall": recall, "precision": precision,
        "badgerAsHedgehog": int(M[B, H]), "nBadger": int(M[B].sum()),
        "badgerRecall": float(recall[B]), "hedgehogPrecision": float(precision[H]),
        "hedgehogCalled": int(M[:, H].sum()), "hedgehogRight": int(M[H, H]),
        "emptyShare": float(M[E].sum() / n),
        "lazy": lazy, "lazyAccuracy": lazyAcc, "lazyRecall": [0.0] * (K - 1) + [1.0],
        "tiles": tiles,
        "yTrue": y_true, "yPred": y_pred,
    }
