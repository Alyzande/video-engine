"""Consistency tests for the outliers lesson: the typo moves the mean much more than the median, the quartile rule
flags all planted outliers while the 3-SD rule misses most, and cleaning changes the fitted slope."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import outliers as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_mean_vs_median(d):
    assert d["meanShift"] > 10 * abs(d["medianShift"])
    prices = np.array([p["price"] for p in d["points"]])
    assert d["meanAfter"] == pytest.approx(prices.mean(), abs=1e-3)
    assert d["medianAfter"] == pytest.approx(np.median(prices))


def test_iqr_rule(d):
    prices = np.array([p["price"] for p in d["points"]])
    q1, q3 = np.percentile(prices, [25, 75])
    hi = q3 + 1.5 * (q3 - q1)
    assert d["iqrHi"] == pytest.approx(hi, abs=1e-3)
    assert d["nFlagged"] == int((prices > hi).sum() + (prices < d["iqrLo"]).sum())
    assert all(x["iqrFlag"] for x in d["decisions"])


def test_z_rule_masks(d):
    assert d["nZ"] < d["nFlagged"] / 2
    assert d["sd"] > 5 * d["sdWithout"]
    assert not next(x for x in d["decisions"] if x["kind"] == "racing")["zFlag"]


def test_cleaning(d):
    assert d["slopeClean"] < d["slopeRaw"] < 0
    assert {x["decision"] for x in d["decisions"]} == {"fix", "remove", "keep"}
