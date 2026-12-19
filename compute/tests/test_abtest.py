"""Consistency tests for the A/B testing lesson: the final estimate is the last day's running estimate, its interval
excludes zero, day 3 looked like a big win and day 6 a loss, week one's lift is about twice the final figure,
guardrails held, one of twenty null measures came up "significant", and daily peeking inflates false wins."""
from __future__ import annotations

import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import abtest as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_final_estimate(d):
    last = d["daily"][-1]
    assert d["lift"] == last["diff"] and d["lo"] == last["lo"] and d["hi"] == last["hi"]
    assert 0 < d["lo"] < d["lift"] < d["hi"]
    assert len(d["daily"]) == d["days"] == 7 * d["weeks"]


def test_wobble(d):
    assert d["day3"]["today"] > 2 * d["lift"]
    assert d["day6"]["today"] < 0


def test_novelty(d):
    assert round(d["noveltyRatio"]) == 2
    assert d["weekly"][0] > d["weekly"][-1]


def test_guardrails_and_metrics(d):
    assert all(g["lo"] < 0 < g["hi"] for g in d["guard"])
    assert len(d["metrics"]) == 20 and d["nSignificant"] == 1


def test_peeking(d):
    assert d["peekWin"] > 2 * d["endWin"]
    assert abs(d["endWin"] - 0.05) < 0.015
