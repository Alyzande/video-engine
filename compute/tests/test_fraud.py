"""Consistency tests for the card fraud lesson."""
from __future__ import annotations

import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import fraud as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_accuracy_trap(d):
    assert d["accNever"] == 1 - 1 / d["fraudOneIn"]


def test_threshold_and_bands(d):
    assert 0.8 < d["recall"] < 1 and d["fpPer10k"] < 10
    b = d["bands"]
    assert b["lo"] < b["hi"] and b["stopped"] > d["recall"]
    assert b["costPerDay"] < d["costPerDayBest"]


def test_drift_and_retrain(d):
    assert d["driftRecall"][-1] < d["driftRecall"][0] - 0.3
    assert d["retrainedRecall"][-1] > d["driftRecall"][-1] + 0.2
    assert 0.3 < d["knownTwoWeeks"] < 0.7
