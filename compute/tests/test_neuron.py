"""Correctness tests for the neuron lesson data, cross-checked with scikit-learn."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest
from sklearn.linear_model import Perceptron

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import neuron as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def _xy(d, key="points"):
    P = np.asarray(d[key])
    return P[:, :2], np.where(P[:, 2] > 0, 1, -1)


def test_perceptron_matches_sklearn(d):
    X, y = _xy(d)
    Z = (X - X.mean(0)) / X.std(0)
    clf = Perceptron(eta0=1.0, penalty=None, shuffle=False, max_iter=d["epochs"], tol=None, random_state=0)
    import warnings
    with warnings.catch_warnings():
        warnings.simplefilter("ignore")
        clf.fit(Z, y)
    assert np.allclose(clf.coef_[0], d["wStd"])
    assert clf.intercept_[0] == pytest.approx(d["bStd"])
    assert clf.score(Z, y) == pytest.approx(d["accuracy"])


def test_line_in_original_units_matches(d):
    X, y = _xy(d)
    a, c, e = d["lineFinal"]
    pred = np.where(X @ np.array([a, c]) + e > 0, 1, -1)
    assert (pred != y).sum() == d["errorsFinal"]
    assert d["snapWrong"][-1] == d["errorsFinal"]
    assert d["accuracy"] == pytest.approx(1 - d["errorsFinal"] / d["n"])
    assert sum(d["mistakesPerEpoch"][:1]) == d["firstEpochUpdates"]


def test_learning_improves(d):
    assert d["snapWrong"][-1] < d["snapWrong"][0] / 5
    assert d["mistakesPerEpoch"][-1] < d["mistakesPerEpoch"][0]
    assert 0.9 < d["accuracy"] < 1.0  # the grower's exceptions can't all be fitted by one line


def test_diagram_example_consistent(d):
    g = d["diagram"]
    s = g["wTemp"] * g["example"]["temp"] + g["wHum"] * g["example"]["hum"] + g["bias"]
    assert s == pytest.approx(g["sum"])
    a, c, e = d["lineFinal"]
    # The rounded diagram neuron makes the same call as the trained one for the example hour,
    # and on (nearly) all the hours.
    assert (s > 0) == (a * g["example"]["temp"] + c * g["example"]["hum"] + e > 0)
    X, _ = _xy(d)
    same = (X @ np.array([g["wTemp"], g["wHum"]]) + g["bias"] > 0) == (X @ np.array([a, c]) + e > 0)
    assert same.mean() >= 0.97


def test_xor(d):
    X, y = _xy(d, "xorPoints")
    a, c, e = d["xorBestLine"]
    acc = (np.where(X @ np.array([a, c]) + e > 0, 1, -1) == y).mean()
    assert acc == pytest.approx(d["xorBestLineAccuracy"])
    assert d["xorBestLineAccuracy"] <= 0.8
    assert d["xorNetAccuracy"] >= 0.95
