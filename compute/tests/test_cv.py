"""Correctness tests for the cross-validation lesson data, cross-checked with scikit-learn's helpers."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest
from sklearn.model_selection import KFold, StratifiedKFold, TimeSeriesSplit, cross_val_score

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import cv as topic  # noqa: E402

C = topic.CONFIG


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_members(d):
    assert d["n"] == C["n"] and d["nTest"] == 50 and d["nDev"] == 200
    X = np.asarray(d["X"])
    assert X[:, 0].min() >= 0 and X[:, 0].max() <= 20 and X[:, 1].min() >= 1 and X[:, 1].max() <= 36
    assert 0.15 < d["cancelRate"] < 0.4


def test_single_splits_vary(d):
    for r in d["splitRoles"]:
        assert len(r) == d["nDev"] and r.count("V") == 40
    assert d["accMax"] - d["accMin"] >= 0.15  # one split can be lucky or unlucky


def test_cv_matches_sklearn(d):
    X, y = np.asarray(d["X"]), np.asarray(d["y"])
    kf = KFold(n_splits=C["folds"], shuffle=True, random_state=C["foldSeed"])
    sc = cross_val_score(topic.model(C["k"]), X, y, cv=kf)
    assert np.allclose(sc, d["cvScores"])
    assert np.mean(sc) == pytest.approx(d["cvMean"]) and np.std(sc, ddof=1) == pytest.approx(d["cvSd"])
    for f, r in enumerate(d["foldRoles"]):  # every row is in the test fold exactly once
        assert r.count("V") == d["nDev"] // C["folds"]
    cols = np.array([list(r) for r in d["foldRoles"]])
    assert ((cols == "V").sum(0) == 1).all()


def test_tuning(d):
    X, y = np.asarray(d["X"]), np.asarray(d["y"])
    kf = KFold(n_splits=C["folds"], shuffle=True, random_state=C["foldSeed"])
    curve = {k: cross_val_score(topic.model(k), X, y, cv=kf).mean() for k in C["kGrid"]}
    best = max(curve.values())
    assert curve[d["kBest"]] == pytest.approx(best) and d["kBest"] % 2 == 1
    assert d["kBest"] == min(k for k, v in curve.items() if abs(v - best) < 1e-9)
    assert 0 < d["testAcc"] <= 1


def test_stratified(d):
    X, y = np.asarray(d["X"]), np.asarray(d["y"])
    skf = StratifiedKFold(n_splits=C["folds"], shuffle=True, random_state=C["foldSeed"])
    shares = [1 - y[te].mean() for _, te in skf.split(X, y)]
    assert np.allclose(shares, d["stratShare"])
    assert max(shares) - min(shares) <= 0.03  # every fold keeps the same mix


def test_time_rows(d):
    """Each round trains only on the past and tests on the next block, like TimeSeriesSplit."""
    B, per = C["timeBlocks"], 8
    tss = TimeSeriesSplit(n_splits=B - 1).split(np.zeros((B * per, 1)))
    for row, (tr, te) in zip(d["timeRows"], tss):
        assert set(i for i, c in enumerate(row) if c == "T") == set(tr)
        assert set(i for i, c in enumerate(row) if c == "V") == set(te)
