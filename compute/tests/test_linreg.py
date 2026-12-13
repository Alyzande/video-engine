"""Correctness tests for the linear regression lesson data."""
from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.common import to_jsonable  # noqa: E402
from edu.topics import linreg as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def xy(d):
    p = np.asarray(d["points"])
    return p[:, 0], p[:, 1]


def test_fit_matches_numpy_and_sklearn(d):
    from sklearn.linear_model import LinearRegression
    from sklearn.metrics import r2_score

    x, y = xy(d)
    slope, intercept = np.polyfit(x, y, 1)
    assert d["fit"]["slope"] == pytest.approx(slope, rel=1e-10)
    assert d["fit"]["intercept"] == pytest.approx(intercept, rel=1e-10)
    m = LinearRegression().fit(x[:, None], y)
    assert d["fit"]["slope"] == pytest.approx(m.coef_[0], rel=1e-10)
    assert d["fit"]["r2"] == pytest.approx(r2_score(y, m.predict(x[:, None])), rel=1e-10)


def test_sums_of_squares_are_consistent(d):
    f = d["fit"]
    assert f["sst"] == pytest.approx(f["sse"] + f["ssr"])
    assert f["r2"] == pytest.approx(f["ssr"] / f["sst"])
    assert abs(float(np.sum(f["residuals"]))) < 1e-6  # OLS residuals sum to zero
    assert 0.6 < f["r2"] < 0.95  # teaching target: "most, but not all"


def test_best_line_minimises_squared_error(d):
    x, y = xy(d)
    f = d["fit"]
    rng = np.random.default_rng(0)
    for _ in range(200):
        b = f["slope"] + rng.normal(0, 3)
        a = f["intercept"] + rng.normal(0, 150)
        assert topic.sse(x, y, b, a) >= f["sse"] - 1e-6
    curve = np.asarray(d["sseCurve"])
    assert curve[np.argmin(curve[:, 1]), 0] == pytest.approx(f["slope"], abs=0.31)  # grid step 0.3
    assert d["search"][-1]["sse"] == pytest.approx(f["sse"])
    assert all(s["sse"] > f["sse"] for s in d["search"][:-1])


def test_prediction_reads_the_line(d):
    f, p = d["fit"], d["predict"]
    assert p["y"] == pytest.approx(f["intercept"] + f["slope"] * p["x"])
    x, _ = xy(d)
    assert x.min() < p["x"] < x.max()  # interpolation, not extrapolation


def test_limitations_examples_show_the_problem(d):
    lim = d["limits"]
    assert lim["outlier"]["slopeChange"] < -1.0  # one bad point visibly drags the slope
    assert lim["extrapolate"]["x"] > 2 * lim["extrapolate"]["dataMaxX"]
    c = np.asarray(lim["curve"]["points"])
    resid = c[:, 1] - (lim["curve"]["intercept"] + lim["curve"]["slope"] * c[:, 0])
    # A straight line misses a curve systematically: residuals are positive at both ends, negative in the middle.
    n = len(resid) // 4
    assert resid[:n].mean() > 0 and resid[-n:].mean() > 0 and resid[n:-n].mean() < 0


def test_deterministic_and_committed_json_up_to_date(d):
    again = topic.build()
    assert json.dumps(to_jsonable(again)) == json.dumps(to_jsonable(d))
    r = subprocess.run([sys.executable, str(ROOT / "compute/run.py"), "linreg", "--check"], capture_output=True, text=True)
    assert r.returncode == 0, r.stdout + r.stderr


def test_sse_parabola_identity():
    d = to_jsonable(topic.build())
    f = d["fit"]
    for s in d["search"]:
        assert s["sse"] == pytest.approx(f["sse"] + f["sxx"] * (s["slope"] - f["slope"]) ** 2, rel=1e-9)
    assert len(d["limits"]["outlier"]["points"]) == d["n"] + 1
