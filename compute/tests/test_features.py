"""Consistency tests for the feature engineering lesson."""
from __future__ import annotations

import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import features as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_engineered_features_lift_the_score(d):
    assert (d["aucRaw"], d["aucEng"]) == (0.78, 0.86)  # narration
    assert d["aucEngExact"] - d["aucRawExact"] > 0.05


def test_leaky_column_looks_brilliant(d):
    assert d["aucLeak"] >= 0.98 > d["aucEng"]


def test_engineered_signals_are_real(d):
    assert d["rateHighLtv"] < d["rateLowLtv"] / 2
    assert d["rateQuiet"] < d["rateActive"] / 2
    assert d["rateHighLti"] < d["rateLowLti"]


def test_ratio_example(d):
    assert round(d["exLtvA"], 2) == 0.95 and d["exLtvB"] == 0.4  # £200k loan on £210k vs £500k
