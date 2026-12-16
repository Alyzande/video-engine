"""Correctness tests for the gradient boosting lesson data."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest
from sklearn.tree import DecisionTreeRegressor

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import gb as topic  # noqa: E402

C = topic.CONFIG


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_days_plausible(d):
    P = np.asarray(d["points"])
    assert len(P) == C["nTrain"]
    assert P[:, 0].min() >= C["temp"][0] and P[:, 0].max() <= C["temp"][1]
    assert P[:, 1].min() > 0 and P[:, 1].max() < C["domain"]["y"][1]
    assert d["mean"] == pytest.approx(P[:, 1].mean())


def test_each_round_adds_a_fraction_of_a_tree(d):
    """curve[m] = curve[m-1] + learning rate × the tree fitted to the errors left after round m-1."""
    lr = d["learningRate"]
    curves = [np.asarray(c)[:, 1] for c in d["curves"]]
    assert np.allclose(curves[0], d["mean"])
    for m, r in enumerate(d["rounds"], start=1):
        assert np.allclose(curves[m], curves[m - 1] + lr * np.asarray(r["tree"]), atol=1e-5)


def test_first_tree_fits_the_errors(d):
    """Round 1's tree is a regression tree on (temperature → error from the average)."""
    P = np.asarray(d["points"])
    res = P[:, 1] - P[:, 1].mean()
    assert np.allclose(d["rounds"][0]["residuals"], res, atol=1e-5)
    tree = DecisionTreeRegressor(max_depth=C["maxDepth"], random_state=0).fit(P[:, :1], res)
    assert np.allclose(tree.predict(np.asarray(d["grid"])[:, None]), d["rounds"][0]["tree"], atol=1e-5)
    # Cold days use more than average: the tree's correction is positive at the cold end, negative when mild.
    t = np.asarray(d["rounds"][0]["tree"])
    assert t[0] > 0 and t[len(t) // 2] < 0


def test_errors_and_early_stopping(d):
    tr, va = np.asarray(d["trainErr"]), np.asarray(d["valErr"])
    assert len(tr) == C["nRounds"] + 1
    # Each round lowers squared error; mean absolute error (shown) can tick up slightly, but keeps falling overall.
    assert tr[-1] < tr[len(tr) // 2] < tr[30] < tr[0] and np.diff(tr).max() < 0.01
    b = d["bestRounds"]
    assert b == int(np.argmin(va)) and 10 < b < 100
    assert d["valEnd"] > d["valBest"] + 0.1  # keep going and new days get worse
    assert d["errEnd"] == pytest.approx(tr[b]) and d["errStart"] == pytest.approx(tr[0])
    assert d["errStart"] > 2 * d["errEnd"]
