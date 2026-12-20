"""Consistency tests for the wholesale churn lesson."""
from __future__ import annotations

import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import churn as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_call_list_beats_random(d):
    assert d["expectedLost"] > 4 * d["randomLostExact"]
    assert d["expectedLost"] <= d["lostThisWindow"]


def test_value_ranking(d):
    assert 0 < d["valueShare"] < 1 and d["valueShare"] >= d["riskOnlyValueShare"]


def test_calls_help(d):
    assert d["ratesCalled"] < d["ratesHeld"] and d["saved"] > 0
    assert d["nHeld"] > 150


def test_examples(d):
    assert d["examples"]["weekly"]["since"] == d["examples"]["monthly"]["since"] == 3
