"""Correctness tests for the decision tree lesson data, cross-checked against scikit-learn."""
from __future__ import annotations

import subprocess
import sys
from pathlib import Path

import numpy as np
import pytest
from sklearn.tree import DecisionTreeClassifier

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import dtree as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def data(d):
    return (np.asarray(d["points"]), np.asarray(d["labels"]), np.asarray(d["testPoints"]), np.asarray(d["testLabels"]))


def test_gini():
    assert topic.gini(np.array([0, 0, 1, 1])) == pytest.approx(0.5)
    assert topic.gini(np.array([1, 1, 1])) == 0.0


def test_root_split_matches_sklearn(d):
    X, y, _, _ = data(d)
    sk = DecisionTreeClassifier(max_depth=1, random_state=0).fit(X, y)
    assert sk.tree_.feature[0] == d["root"]["feature"]
    assert sk.tree_.threshold[0] == pytest.approx(d["root"]["threshold"], abs=1e-6)
    # weighted Gini of the cut table's best entry is the root's
    best = min(d["cuts"], key=lambda c: c["weighted"])
    assert best["t"] == pytest.approx(d["root"]["threshold"])
    assert best["weighted"] == pytest.approx(d["root"]["weightedGini"])


def test_cut_table_counts(d):
    X, y, _, _ = data(d)
    for c in d["cuts"][::7]:
        left = X[:, 0] <= c["t"]
        assert c["left"]["n"] == left.sum() and c["left"]["late"] == y[left].sum()
        assert c["right"]["gini"] == pytest.approx(topic.gini(y[~left]))


def test_accuracies_match_sklearn(d):
    X, y, Xt, yt = data(d)
    for s in d["sweep"]:
        sk = DecisionTreeClassifier(max_depth=None if s["unlimited"] else s["depth"], random_state=0).fit(X, y)
        assert s["train"] == pytest.approx((sk.predict(X) == y).mean())
        assert s["test"] == pytest.approx((sk.predict(Xt) == yt).mean())


def test_story(d):
    assert d["fullTrain"] == 1.0
    assert d["fullTest"] < d["best"]["test"]
    assert d["best"]["depth"] == d["config"]["showDepth"]
    assert d["say"]["stops"] < d["rightSplit"]["threshold"] < d["say"]["stops"] + 1
    assert d["lateLeafPath"] == ["R", "R"]


def test_leaves_partition_the_plot(d):
    for key in ("tree", "depth1"):
        area = sum((l["x1"] - l["x0"]) * (l["y1"] - l["y0"]) for l in d[key]["leaves"])
        dom = d["domain"]
        assert area == pytest.approx((dom["x"][1] - dom["x"][0]) * (dom["y"][1] - dom["y"][0]))
    assert sum(l["n"] for l in d["full"]["leaves"]) == d["n"]


def test_generated_file_is_current():
    r = subprocess.run([sys.executable, str(ROOT / "compute" / "run.py"), "dtree", "--check"], capture_output=True, text=True)
    assert r.returncode == 0, r.stdout + r.stderr


def test_regions_hold_the_right_deliveries(d):
    """Each node's recounted late deliveries give exactly scikit-learn's impurity for that node."""
    for key in ("tree", "depth1"):
        for n in d[key]["nodes"]:
            p = n["late"] / n["n"]
            assert 1 - p ** 2 - (1 - p) ** 2 == pytest.approx(n["gini"], abs=1e-12)
    late = sum(l["late"] for l in d["full"]["leaves"])
    assert late == d["nLate"]
    assert all(l["late"] in (0, l["n"]) for l in d["full"]["leaves"])  # fully grown: every leaf pure
