"""Consistency tests for the confidence intervals lesson: the t-interval matches its formula, about 95 of 100
repeated intervals contain the true average, width halves when the sample quadruples, and the biased sample misses."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import confint as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_interval_formula(d):
    x = np.array(d["sample"])
    ci = d["ci"]
    assert ci["mean"] == pytest.approx(x.mean())
    assert ci["se"] == pytest.approx(x.std(ddof=1) / np.sqrt(len(x)))
    assert ci["lo"] == pytest.approx(ci["mean"] - ci["t"] * ci["se"])
    assert 1.9 < ci["t"] < 2.1
    assert ci["lo"] <= d["trueMean"] <= ci["hi"]


def test_coverage(d):
    assert d["nCover"] == sum(r["lo"] <= d["trueMean"] <= r["hi"] for r in d["repeats"])
    assert 90 <= d["nCover"] <= 99


def test_width_halves(d):
    w = [x["width"] for x in d["widths"]]
    for a, b in zip(w, w[1:]):
        assert 1.9 < a / b < 2.4
    assert d["narrowPence"] < 100


def test_biased_misses(d):
    b = d["biased"]
    assert d["biasedMisses"] and b["hi"] < d["trueMean"]
    assert b["hi"] - b["lo"] < d["ci"]["hi"] - d["ci"]["lo"]
    assert d["maxSpend"] > 3 * d["ci"]["hi"]
