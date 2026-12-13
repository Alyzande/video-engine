"""Correctness tests for the overfitting / bias–variance lesson data, cross-checked against scikit-learn."""
from __future__ import annotations

import json
import sys
from pathlib import Path

import numpy as np
import pytest
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import FunctionTransformer, PolynomialFeatures

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import overfit as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def sk_rmse(deg, t, y, tv, yv):
    c = topic.CONFIG
    m = make_pipeline(FunctionTransformer(lambda x: (x - c["centre"]) / c["scale"]), PolynomialFeatures(deg), LinearRegression()).fit(t[:, None], y)
    return (np.sqrt(mean_squared_error(y, m.predict(t[:, None]))), np.sqrt(mean_squared_error(yv, m.predict(tv[:, None]))))


def test_errors_match_sklearn(d):
    tr, va = np.asarray(d["train"]), np.asarray(d["val"])
    for deg in (1, 2, 5, 10):
        a, b = sk_rmse(deg, tr[:, 0], tr[:, 1], va[:, 0], va[:, 1])
        assert d["trainErr"][deg - 1] == pytest.approx(a, rel=1e-5)
        assert d["valErr"][deg - 1] == pytest.approx(b, rel=1e-5)


def test_story(d):
    tr, va = d["trainErr"], d["valErr"]
    assert all(tr[i + 1] <= tr[i] + 1e-9 for i in range(len(tr) - 1))  # training error never rises
    best = d["best"]
    assert va[best - 1] == min(va) and 1 < best < d["config"]["high"]
    m = d["models"]
    assert m["high"]["train"] < 0.3 * m["simple"]["train"]  # flexible model hugs the training days
    assert m["high"]["val"] > m["best"]["val"] and m["simple"]["val"] > m["best"]["val"]
    assert d["big"]["val"] < m["high"]["val"]  # more data calms the flexible model


def test_variance_vs_bias(d):
    grid = np.asarray(d["refits"]["simple"][0])[:, 0]
    true = topic.truth(grid)
    simple = np.array([np.asarray(c)[:, 1] for c in d["refits"]["simple"]])
    high = np.array([np.asarray(c)[:, 1] for c in d["refits"]["high"]])
    # variance: spread between refits; bias: average miss from the true pattern
    assert high.std(axis=0).mean() > 1.5 * simple.std(axis=0).mean()
    assert np.abs(simple.mean(axis=0) - true).mean() > np.abs(high.mean(axis=0) - true).mean()


def test_on_screen(d):
    lo, hi = d["domain"]["y"]
    for c in [m["curve"] for m in d["models"].values()] + [d["big"]["curve"], d["truth"]]:
        y = np.asarray(c)[:, 1]
        assert lo <= y.min() and y.max() <= hi


def test_file_current(d):
    saved = json.loads((ROOT / "data" / "generated" / "overfit.json").read_text())
    assert saved["config"] == json.loads(json.dumps(topic.CONFIG))
