"""Correctness tests for the backpropagation lesson: gradients vs finite differences, and training
cross-checked with scikit-learn's MLPClassifier."""
from __future__ import annotations

import sys
import warnings
from pathlib import Path

import numpy as np
import pytest
from sklearn.neural_network import MLPClassifier

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import backprop as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def _P(flat, H):
    return {"W1": np.asarray(flat["W1"]).reshape(2, H), "b1": np.asarray(flat["b1"]),
            "W2": np.asarray(flat["W2"]).reshape(H, 1), "b2": np.asarray(flat["b2"])}


def test_gradients_match_finite_differences(d):
    H = d["nHidden"]
    P = _P(d["P0"], H)
    x = np.asarray(d["example"]["x"])[None, :]
    y = np.array([[1.0]])
    G = _P(d["G"], H)
    eps = 1e-6
    for k in P:
        for idx in np.ndindex(P[k].shape):
            Pp = {kk: v.copy() for kk, v in P.items()}
            Pm = {kk: v.copy() for kk, v in P.items()}
            Pp[k][idx] += eps
            Pm[k][idx] -= eps
            num = (topic.loss(topic.forward(Pp, x)[1], y) - topic.loss(topic.forward(Pm, x)[1], y)) / (2 * eps)
            assert G[k][idx] == pytest.approx(num, abs=1e-6)


def test_one_update(d):
    assert d["p1"] > d["p0"]
    assert d["loss1"] < d["loss0"]
    assert d["loss0"] == pytest.approx(-np.log(d["p0"]), rel=1e-5)
    H = d["nHidden"]
    P0, G, P1 = _P(d["P0"], H), _P(d["G"], H), _P(d["P1"], H)
    for k in P0:
        assert np.allclose(P1[k], P0[k] - topic.CONFIG["lrExample"] * G[k], atol=1e-5)


def test_training(d):
    assert d["lossEnd"] < 0.7 * d["lossStart"]
    assert d["accuracy"] > d["baseRate"] + 0.15
    L = [p[1] for p in d["lossPlot"]]
    assert all(b <= a + 1e-9 for a, b in zip(L, L[1:]))  # full-batch descent with a modest step: monotone here
    assert d["nWeights"] == 9


def test_sklearn_reaches_similar_accuracy(d):
    X, y = np.asarray(d["_X"]), np.asarray(d["_y"])
    with warnings.catch_warnings():
        warnings.simplefilter("ignore")
        m = MLPClassifier(hidden_layer_sizes=(3,), activation="logistic", solver="lbfgs", max_iter=2000, random_state=0).fit(X, y)
    assert abs(m.score(X, y) - d["accuracy"]) < 0.06
