"""Correctness tests for the gradient descent lesson data: every path is checked against
the loss it claims to descend, computed directly from the data."""
from __future__ import annotations

import subprocess
import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import gd as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def xy(d):
    p = np.asarray(d["points"])
    return p[:, 0], p[:, 1]


def mse_line(x, y, b, a):
    return float(((y - (a + b * x)) ** 2).mean())


def test_loss_curve_is_the_profile_loss(d):
    """L(b) equals the MSE of the best line with slope b, and its minimum is the OLS slope."""
    x, y = xy(d)
    p = d["curve"]["parabola"]
    for b in np.linspace(*d["curve"]["domain"]["x"], 9):
        a_best = y.mean() - b * x.mean()
        assert p["min"] + p["k"] * (b - p["centre"]) ** 2 == pytest.approx(mse_line(x, y, b, a_best), rel=1e-9)
        # the pivot intercept really is the best one for that slope
        for da in (-5.0, 5.0):
            assert mse_line(x, y, b, a_best + da) > mse_line(x, y, b, a_best)
    assert p["centre"] == pytest.approx(np.polyfit(x, y, 1)[0], rel=1e-9)


def test_steps_are_gradient_descent(d):
    """Each step is b − η·dL/db with dL/db from a numerical derivative of the true MSE."""
    x, y = xy(d)
    c = d["curve"]

    def L(b):
        return mse_line(x, y, b, y.mean() - b * x.mean())

    for name, run in c["rateRuns"].items():
        eta = c["eta"][name]
        for b, nxt in zip(run, run[1:]):
            g = (L(b + 1e-4) - L(b - 1e-4)) / 2e-4
            assert nxt == pytest.approx(b - eta * g, rel=1e-6, abs=1e-6)
    assert c["steps"][1:] == pytest.approx(c["rateRuns"]["good"][1:] + c["steps"][len(c["rateRuns"]["good"]):], rel=1e-12)
    assert c["startGradient"] == pytest.approx((L(c["start"] + 1e-4) - L(c["start"] - 1e-4)) / 2e-4, rel=1e-6)


def test_learning_rate_behaviour(d):
    runs = d["curve"]["rateRuns"]
    centre = d["curve"]["parabola"]["centre"]
    dist = {k: [abs(b - centre) for b in v] for k, v in runs.items()}
    assert dist["small"][-1] > 0.6 * dist["small"][0]  # creeps
    assert dist["good"][-1] < 0.01 * dist["good"][0]  # settles
    assert dist["large"][-1] > dist["large"][0]  # flies off
    lo, hi = d["curve"]["domain"]["x"]
    assert not all(lo <= b <= hi for b in runs["large"])  # leaves the plotted valley


def test_bowl_matches_formula(d):
    x, y = xy(d)
    b = d["bowl"]
    sx = x.std()
    assert b["centre"][0] / sx == pytest.approx(d["fit"]["slope"], rel=1e-9)
    assert b["centre"][1] == pytest.approx(y.mean(), rel=1e-12)
    assert b["slopeGap"] < 0.01 <= abs(np.asarray(b["path"])[-2][0] - b["centre"][0]) / sx
    assert abs(b["finalSlope"] - b["exactSlope"]) == pytest.approx(b["slopeGap"], rel=1e-9)


def test_contours_are_level_sets(d):
    """Points on each drawn ellipse have exactly the stated extra loss (centred features)."""
    x, y = xy(d)
    floor = np.asarray(d["scaling"]["floor"])
    F = np.column_stack([x, floor])
    Fc = F - F.mean(0)
    yc = y - y.mean()
    for key, feats in (("unscaled", Fc), ("scaled", Fc / Fc.std(0))):
        case = d["scaling"][key]
        w0 = np.asarray(case["centre"])
        L = lambda w: float(((yc - feats @ w) ** 2).mean())  # noqa: E731
        for e in case["ellipses"]:
            t = np.radians(e["angle"])
            u, v = np.array([np.cos(t), np.sin(t)]), np.array([-np.sin(t), np.cos(t)])
            for ang in np.linspace(0, 2 * np.pi, 7):
                p = w0 + e["rx"] * np.cos(ang) * u + e["ry"] * np.sin(ang) * v
                assert L(p) - L(w0) == pytest.approx(e["level"], rel=1e-6)
    assert d["scaling"]["unscaled"]["condition"] > 5 * d["scaling"]["scaled"]["condition"]
    assert d["scaling"]["unscaled"]["finalDistance"] > 0.1 > d["scaling"]["scaled"]["finalDistance"]


def test_minibatch_is_noisy_but_heads_down(d):
    m = np.asarray(d["minibatch"]["path"])
    full = np.asarray(d["minibatch"]["fullBatchPath"])
    c = np.asarray(d["bowl"]["centre"])
    assert np.linalg.norm(m[-1] - c) < 0.25 * np.linalg.norm(m[0] - c)
    assert np.abs(m - full).max() > 1.0  # visibly different from the smooth path


def test_generated_file_is_current():
    r = subprocess.run([sys.executable, str(ROOT / "compute" / "run.py"), "gd", "--check"], capture_output=True, text=True)
    assert r.returncode == 0, r.stdout + r.stderr
