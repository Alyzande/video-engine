"""Correctness tests for the hypothesis-test lesson: the shuffle distribution is centred on zero and
counts every shuffle, the permutation p-value agrees with the z-test and with the histogram tails, the
interval matches the lift, one of the A/A tests is a false alarm, and the small test is not significant."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import hypothesis as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_counts_and_gap(d):
    assert d["buyA"] / d["nEach"] == pytest.approx(d["rateA"])
    assert d["gap"] == pytest.approx((d["rateB"] - d["rateA"]) * 100)
    h = d["shuffles"]
    assert sum(h["counts"]) == d["nShuffles"]
    c = np.array(h["centres"]); n = np.array(h["counts"])
    assert abs((c * n).sum() / n.sum()) < 0.02  # centred on zero


def test_p_value(d):
    h = d["shuffles"]
    c = np.array(h["centres"]); n = np.array(h["counts"])
    tail = n[np.abs(c) >= d["gap"] - 1e-9].sum() / n.sum()
    assert tail == pytest.approx(d["p"], abs=0.001)
    assert d["p"] == pytest.approx(d["pZ"], abs=0.006)
    assert d["p"] < d["alpha"]


def test_interval(d):
    assert d["lift"] == pytest.approx(d["gap"] * 10)
    assert d["ciLo"] > 0 and d["ciHi"] > d["lift"]


def test_many_and_small_tests(d):
    assert len(d["aa"]) == 20 and d["aaSig"] == 1
    assert d["smallA"] / d["nSmall"] == pytest.approx(d["rateA"])
    assert d["gapSmall"] == pytest.approx(d["gap"])
    assert d["pSmall"] > 0.3
