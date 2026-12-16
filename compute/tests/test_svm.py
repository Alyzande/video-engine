"""Correctness tests for the support vector machine lesson data, cross-checked with scikit-learn."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest
from sklearn.preprocessing import StandardScaler
from sklearn.svm import LinearSVC, SVC

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import svm as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def _xy(d, key):
    P = np.asarray(d[key])
    return P[:, :2], np.where(P[:, 2] > 0, 1, -1)


def _f(line, X):
    a, c, e = line
    return X @ np.array([a, c]) + e


def test_hard_margin(d):
    X, y = _xy(d, "points")
    f = _f(d["f"], X)
    assert (y * f >= 1 - 1e-3).all()  # nothing inside the street, all on the right side
    assert np.allclose(np.abs(f[d["sv"]]), 1, atol=1e-3)  # support vectors sit on its edges
    others = np.setdiff1d(np.arange(len(X)), d["sv"])
    assert (np.abs(f[others]) > 1 + 1e-3).all()
    # Same line from an independent fit through a scikit-learn pipeline.
    sc = StandardScaler().fit(X)
    m = SVC(kernel="linear", C=1e6).fit(sc.transform(X), y)
    assert np.allclose(m.decision_function(sc.transform(X)), f, atol=1e-3)


def test_candidates_separate_but_narrower(d):
    X, y = _xy(d, "points")
    Z = (X - d["mean"]) / np.asarray(d["std"])
    assert len(d["candidates"]) == 3
    for line in d["candidates"]:
        f = _f(line, X)
        assert (np.sign(f) == y).all()
        # The gap either side of this line (in standardised units) is less than the SVM's.
        a, c, _ = line
        wz = np.array([a * d["std"][0], c * d["std"][1]])
        gap = np.min(np.abs(f)) / np.linalg.norm(wz)
        assert 2 * gap < d["margin"]


def test_moving_points(d):
    assert np.allclose(d["fAfterA"], d["f"], atol=1e-4)  # moving a non-support point: no change
    assert not np.allclose(d["fMoved"], d["f"], atol=1e-2)  # moving a support vector: the street moves


def test_soft_margin(d):
    X, y = _xy(d, "overlapPoints")
    for k in ("high", "low"):
        f = _f(d[k]["f"], X)
        assert (np.sign(f) != y).sum() == d[k]["trainErrors"]
        assert (y * f < 1).sum() == d[k]["inside"]
    assert d["low"]["width"] > 3 * d["high"]["width"]
    assert d["low"]["inside"] > d["high"]["inside"]
    assert d["high"]["trainErrors"] <= d["low"]["trainErrors"]


def test_ring(d):
    U, y = _xy(d, "ringPoints")
    c = d["ringCircle"]
    inside = np.hypot(U[:, 0] - c["cx"], U[:, 1] - c["cy"]) < c["r"]
    assert (np.where(inside, -1, 1) == y).all()
    assert d["ringLiftAccuracy"] == 1.0
    assert d["ringBestLineAccuracy"] <= 0.8
    assert d["ringRbfAccuracy"] >= 0.95
    # A linear SVM on the lifted points (u, v, u²+v²) also separates them perfectly.
    L = np.column_stack([U, (U ** 2).sum(1)])
    assert LinearSVC(C=100, max_iter=100000).fit(L, y).score(L, y) == 1.0
