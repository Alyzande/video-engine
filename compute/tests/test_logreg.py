"""Correctness tests for the logistic regression lesson data, cross-checked against scikit-learn."""
from __future__ import annotations

import json
import sys
import warnings
from pathlib import Path

import numpy as np
import pytest
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import log_loss

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import logreg as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def sk_fit(X, y):
    with warnings.catch_warnings():
        warnings.simplefilter("ignore")
        m = LogisticRegression(C=1e12, tol=1e-12, max_iter=10000).fit(X, y)
    return m


def test_fit_matches_sklearn(d):
    x, y = np.asarray(d["distance"]), np.asarray(d["scored"])
    m = sk_fit(x[:, None], y)
    assert d["fit"]["w"] == pytest.approx(m.coef_[0][0], rel=1e-4)
    assert d["fit"]["b"] == pytest.approx(m.intercept_[0], rel=1e-4)
    assert d["fit"]["logLoss"] == pytest.approx(log_loss(y, m.predict_proba(x[:, None])[:, 1]), rel=1e-6)


def test_derived_numbers(d):
    f = d["fit"]
    assert f["oddsRatio"] == pytest.approx(np.exp(f["w"]))
    # odds really do multiply by the ratio per metre
    odds = lambda x: np.exp(f["b"] + f["w"] * x)
    assert odds(13.0) / odds(12.0) == pytest.approx(f["oddsRatio"])
    assert topic.sigmoid(f["b"] + f["w"] * f["boundary"]) == pytest.approx(0.5)
    r = d["read"]
    assert r["p"] == pytest.approx(topic.sigmoid(f["b"] + f["w"] * r["x"]))
    c = np.asarray(d["curve"])
    assert c[:, 1].min() > 0 and c[:, 1].max() < 1


def test_straight_line_goes_below_zero(d):
    x, y = np.asarray(d["distance"]), np.asarray(d["scored"])
    w, b = np.polyfit(x, y, 1)
    assert d["line"]["slope"] == pytest.approx(w) and d["line"]["intercept"] == pytest.approx(b)
    assert d["line"]["zeroAt"] < d["domain"]["x"][1] and d["line"]["atMax"] < 0
    assert d["domain"]["y"][0] < d["line"]["atMax"]  # visible on the chart


def test_loss_path(d):
    loss = np.asarray(d["path"]["loss"])
    assert loss[0] == pytest.approx(np.log(2)) and loss[-1] == pytest.approx(d["fit"]["logLoss"])
    assert np.all(np.diff(loss) <= 1e-12)
    pen = np.asarray(d["penalty"])
    assert pen.mean() == pytest.approx(d["fit"]["logLoss"])


def test_two_inputs(d):
    t = d["two"]
    X = np.column_stack([t["distance"], t["angle"]])
    m = sk_fit(X, np.asarray(t["scored"]))
    assert [t["wd"], t["wa"]] == pytest.approx(m.coef_[0].tolist(), rel=1e-4)
    assert t["b"] == pytest.approx(m.intercept_[0], rel=1e-4)
    bd = t["boundary"]
    for dist in (5.0, 10.0, 15.0):
        a = bd["intercept"] + bd["slope"] * dist
        assert t["b"] + t["wd"] * dist + t["wa"] * a == pytest.approx(0, abs=1e-9)


def test_file_current(d):
    saved = json.loads((ROOT / "data" / "generated" / "logreg.json").read_text())
    assert saved["config"] == json.loads(json.dumps(topic.CONFIG))
