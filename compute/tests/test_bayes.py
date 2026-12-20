"""Consistency tests for the Bayes lesson: the counts, Bayes' theorem and a simulation agree."""
from __future__ import annotations

import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import bayes as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_counts(d):
    assert d["nFaulty"] + d["nGood"] == d["bars"]
    assert d["nCaught"] + d["nFalse"] == d["nFlagged"]
    assert d["nCaught"] / d["nFlagged"] == pytest.approx(d["posterior"])


def test_formula(d):
    assert d["posterior"] == pytest.approx(d["sensitivity"] * d["prior"] / d["pFlag"])
    assert d["pFlag"] == pytest.approx(d["nFlagged"] / d["bars"])


def test_simulation(d):
    assert abs(d["simPosterior"] - d["posterior"]) < 0.01


def test_update_and_base_rate(d):
    assert d["posterior"] < d["posterior2"] and d["posterior2Pct"] == 74
    assert d["posteriorRare"] < 0.01 and d["posteriorPct"] == 11
