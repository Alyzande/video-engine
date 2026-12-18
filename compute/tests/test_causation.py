"""Correctness tests for the correlation-vs-causation lesson: the raw trend is positive, the trend
inside every visitor group and the adjusted coefficient are negative and close to the true effect,
and the randomised trial is balanced and recovers the true effect."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import causation as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_confounded_correlation_is_positive(d):
    b = d["branches"]
    s = np.array([x["s"] for x in b])
    c = np.array([x["c"] for x in b])
    v = np.array([x["v"] for x in b])
    assert d["n"] == len(b) == 90
    assert d["rNaive"] == pytest.approx(np.corrcoef(s, c)[0, 1], abs=0.005)
    assert d["rNaive"] > 0.5 and d["naive"]["slope"] > 1
    # visitors drive both
    assert np.corrcoef(v, s)[0, 1] > 0.5 and np.corrcoef(v, c)[0, 1] > 0.5


def test_like_with_like_flips_the_sign(d):
    for g in d["groups"]:
        assert g["slope"] < -0.5
    assert d["rate"]["slope"] < 0 and d["rate"]["r"] < 0
    assert d["coefStaff"] == pytest.approx(-d["trueEffect"], abs=0.1)
    assert d["effectAdj"] == pytest.approx(-round(d["coefStaff"], 1))


def test_adjusted_matches_least_squares(d):
    b = d["branches"]
    s = np.array([x["s"] for x in b])
    c = np.array([x["c"] for x in b])
    v = np.array([x["v"] for x in b])
    from sklearn.linear_model import LinearRegression
    m = LinearRegression().fit(np.c_[s, v], c)
    assert m.coef_[0] == pytest.approx(d["coefStaff"], abs=1e-3)
    rate = c / (v * 52 / 12) * 1000
    assert [x["rate"] for x in b] == pytest.approx(rate, abs=1e-3)


def test_trial_is_balanced_and_recovers_effect(d):
    t = d["trial"]
    assert t["nT"] == t["nC"] == d["n"] // 2 == sum(t["treated"])
    assert abs(t["visitsT"] - t["visitsC"]) / t["visitsC"] < 0.05
    assert t["effect"] == pytest.approx(-((t["afterT"] - t["beforeT"]) - (t["afterC"] - t["beforeC"])), abs=0.06)
    assert t["effect"] == pytest.approx(d["trueEffect"], abs=0.15)
