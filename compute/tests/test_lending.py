"""Consistency tests for the credit scoring lesson."""
from __future__ import annotations

import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import lending as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_score_quality(d):
    assert 0.4 < d["giniExact"] < 0.6
    assert abs(d["near5"] - 0.05) < 0.01


def test_gap_by_sex(d):
    assert d["rateWomen"] < d["rateMen"] and d["tprWomen"] < d["tprMen"]
    assert d["gapBeforeExact"] > 4


def test_chosen_model_narrows_gap_at_small_cost(d):
    assert abs(d["gapAfterExact"]) <= 2 and 0 < d["profitCost"] < 0.05
    assert d["dropProxies"]["profitCost"] > 3 * d["profitCost"]   # dropping features outright costs far more


def test_profit_peak_is_interior(d):
    p = d["profitCurve"]["profit"]
    i = max(range(len(p)), key=lambda k: p[k])
    assert 0 < i < len(p) - 1
