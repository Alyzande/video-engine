"""Correctness tests for the optimisers lesson: the valley's centre is the least-squares fit, the
contour ellipses are true level sets, and the momentum and Adam paths match scikit-learn's own
optimisers step for step."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest
from sklearn.linear_model import LinearRegression
from sklearn.neural_network._stochastic_optimizers import AdamOptimizer, SGDOptimizer

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import optim as topic  # noqa: E402

C = topic.CONFIG


@pytest.fixture(scope="module")
def d():
    return topic.build()


@pytest.fixture(scope="module")
def data():
    return topic.make_data(C)


def test_best_is_least_squares(d, data):
    X, y = data
    lr = LinearRegression(fit_intercept=False).fit(X, y)
    assert [d["best"]["x"], d["best"]["y"]] == pytest.approx(lr.coef_.tolist(), abs=1e-6)


def test_ellipses_are_level_sets(d, data):
    X, y = data
    v = d["valley"]
    th = np.radians(v["angle"])
    u = np.array([np.cos(th), np.sin(th)])
    n = np.array([-u[1], u[0]])
    c = np.array([v["cx"], v["cy"]])
    for e in v["ellipses"]:
        for phi in np.linspace(0, 2 * np.pi, 7):
            w = c + e["a"] * np.cos(phi) * u + e["b"] * np.sin(phi) * n
            assert topic.loss(X, y, w) - d["lossBest"] == pytest.approx(e["level"], rel=1e-6)


def _sklearn_path(opt, X, y, idx, steps):
    w = np.array(C["start"], float)
    params = [w]
    opt.params = params
    out = [w.copy()]
    for t in range(steps):
        g = topic.grad(X[idx[t]], y[idx[t]], params[0])
        opt.update_params(params, [g])
        out.append(params[0].copy())
    return np.array(out)


def test_matches_sklearn_optimisers(d, data):
    X, y = data
    steps = d["steps"]
    idx = topic.batches(len(y), C["batch"], steps, C["seed"] + 1)
    w0 = [np.array(C["start"], float)]
    mom = _sklearn_path(SGDOptimizer(w0, C["lrMom"], momentum=C["beta"], nesterov=False), X, y, idx, steps)
    adam = _sklearn_path(AdamOptimizer(w0, C["lrAdam"], C["beta1"], C["beta2"], C["eps"]), X, y, idx, steps)
    sgd = _sklearn_path(SGDOptimizer(w0, C["lrSgd"], momentum=0.0, nesterov=False), X, y, idx, steps)
    as_arr = lambda k: np.array([[p["x"], p["y"]] for p in d["paths"][k]])
    assert np.allclose(as_arr("momentum"), mom)
    assert np.allclose(as_arr("adam"), adam)
    assert np.allclose(as_arr("sgd"), sgd)


def test_story(d):
    assert d["conditionNumber"] > 100          # a long, narrow valley
    assert d["errSGD"] > d["errMomentum"] > d["errAdam"] > d["rmseBest"]
    assert d["errZig"] > d["errSGD"]           # a bigger learning rate does not help here
    dom = d["domain"]
    for k in ("gd", "sgdSmall", "sgd", "zig", "momentum", "adam"):
        for p in d["paths"][k]:
            assert dom["x"][0] <= p["x"] <= dom["x"][1] and dom["y"][0] <= p["y"] <= dom["y"][1]
