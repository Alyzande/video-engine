"""Correctness tests for the normal-distribution lesson: the loaf weights (sums of uniform nudges)
are close to normal, the 68-95-99.7 shares hold, and the tail shares follow the fitted curve."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest
from scipy import stats

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import normal as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_sum_of_nudges_is_near_normal(d):
    assert d["ksPvalue"] > 0.05
    assert d["sd"] == pytest.approx(d["sdTheory"], rel=0.08)
    assert abs(d["mean"] - d["target"]) < 1
    assert sum(d["hist"]["counts"]) == d["n"]
    # Each walk ends at its loaf's weight.
    for walk, wt in zip(d["walks"], d["weights"]):
        assert walk[-1] == pytest.approx(wt, abs=0.051)
        assert len(walk) == d["nudges"] + 1


def test_rule_68_95_997(d):
    for got, want in ((d["within1"], 0.6827), (d["within2"], 0.9545), (d["within3"], 0.9973)):
        assert got == pytest.approx(want, abs=0.02)


def test_tail_shares(d):
    w = np.array(d["weights"])
    assert d["shareUnder"] == pytest.approx(np.mean(w < d["limit"]))
    assert d["shareUnder"] == pytest.approx(d["shareUnderCurve"], abs=0.015)
    assert d["newShareUnder"] == pytest.approx(stats.norm.cdf((d["limit"] - d["newMean"]) / d["sd"]))
    assert d["newShareUnder"] < 0.01


def test_skewed_waits_break_the_bell(d):
    w = d["waits"]
    assert w["skew"] > 1
    assert w["overData"] > 4 * w["overCurve"]
    assert w["belowZeroCurve"] > 0.03       # the bell even predicts negative waits
