"""Correctness tests for the random forests lesson data."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest
from sklearn.ensemble import RandomForestClassifier
from sklearn.tree import DecisionTreeClassifier

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import forest as topic  # noqa: E402

C = topic.CONFIG


@pytest.fixture(scope="module")
def d():
    return topic.build()


@pytest.fixture(scope="module")
def data():
    rng = np.random.default_rng(C["seed"])
    X, y = topic.make(rng, C["nTrain"], C)
    Xt, yt = topic.make(rng, C["nTest"], C)
    return X, y, Xt, yt


def test_flights_plausible(d):
    X = np.asarray(d["X"])
    assert len(X) == d["n"] == C["nTrain"]
    assert X[:, 0].min() >= 6 and X[:, 0].max() <= 22
    assert X[:, 1].min() >= 0 and X[:, 1].max() <= 60
    assert 0.3 < d["delayRate"] < 0.5


def test_forest_beats_tree(d, data):
    X, y, Xt, yt = data
    tree = DecisionTreeClassifier(random_state=0).fit(X, y)
    rf = RandomForestClassifier(n_estimators=C["nTrees"], max_features=C["maxFeatures"], oob_score=True, random_state=C["forestSeed"]).fit(X, y)
    assert (tree.predict(Xt) == yt).mean() == pytest.approx(d["accTree"])
    assert (rf.predict(Xt) == yt).mean() == pytest.approx(d["accForest"])
    assert rf.oob_score_ == pytest.approx(d["oobAcc"])
    assert d["accForest"] - d["accTree"] > 0.05
    assert abs(d["oobAcc"] - d["accForest"]) < 0.03  # the free check is close to the real test score
    assert d["treeTrain"] == 1.0  # the single tree memorises its training flights


def test_curve_levels_off(d):
    acc = [a for _, a in d["curve"]]
    assert d["curve"][-1][0] == C["nTrees"]
    assert acc[-1] == pytest.approx(d["accForest"])  # the full forest's vote
    assert acc[0] < acc[-1] - 0.05
    late = acc[len(acc) // 2:]
    assert max(late) - min(late) < 0.015


def test_fragile_trees_differ(d):
    roots = [t[0]["feature"] for t in d["fragile"]]
    assert len(set(roots)) == 3  # three bootstrap samples, three different first questions


def test_vote(d, data):
    q = d["query"]
    assert q["delayed"] + q["onTime"] == C["nTrees"] == len(q["votes"])
    assert q["delayed"] > q["onTime"] and q["truth"] == 1


def test_bags(d):
    for bag, oob in zip(d["bags"], d["outOfBag"]):
        assert len(bag) == C["bagRows"]
        assert set(bag) | set(oob) == set(range(C["bagRows"])) and not set(bag) & set(oob)
    assert d["oobShare"] == pytest.approx(1 / 3, abs=0.1)  # about (1 - 1/n)^n ≈ 37% left out
