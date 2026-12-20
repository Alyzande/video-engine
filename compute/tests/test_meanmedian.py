"""Consistency tests for the mean, median and spread lesson."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import meanmedian as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_town_stats(d):
    p = np.array(d["prices"])
    assert d["stats"]["mean"] == pytest.approx(p.mean())
    assert d["stats"]["median"] == pytest.approx(np.median(p))
    assert d["stats"]["sd"] == pytest.approx(p.std())
    assert d["mean"] > d["median"] and d["gap"] == d["mean"] - d["median"]
    assert p.max() == d["bigSale"]


def test_robustness(d):
    p = np.array(d["prices"])
    without = p[p < d["bigSale"]]
    assert p.mean() - without.mean() > 5000
    assert abs(np.median(p) - np.median(without)) < 2000


def test_same_median_different_spread(d):
    assert abs(d["tightStats"]["median"] - d["stats"]["median"]) <= 500
    assert d["tightStats"]["sd"] < d["stats"]["sd"] / 3


def test_real_figures(d):
    r = d["real"]
    assert r["mean"] > r["median"] and 0.6 < r["shareBelowMean"] < 0.7
    assert d["realMean"] == 373000 and d["realMedian"] == 300000
