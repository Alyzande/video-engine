"""Correctness tests for the naive Bayes lesson: the hand-added word contributions match
scikit-learn's MultinomialNB, and the smoothing numbers follow add-one smoothing."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import nbayes as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_example_adds_up(d):
    total = d["priorLogOdds"] + sum(c["llr"] for c in d["contrib"])
    assert d["cumLogOdds"][-1] == pytest.approx(total)
    assert d["pFault"] == pytest.approx(1 / (1 + np.exp(-total)))
    assert d["pFault"] == pytest.approx(d["pFaultModel"], abs=1e-6)
    assert d["pFault"] > 0.5  # fault wins
    w = {c["word"]: c["llr"] for c in d["contrib"]}
    assert w["charged"] < 0 < w["router"] and w["dropping"] > 0  # charged → billing, router/dropping → fault
    assert w["router"] + w["dropping"] > -w["charged"]


def test_word_shares(d):
    assert d["pRefundBilling"] > 3 * d["pRefundFault"]
    for b in d["bars"]:
        assert 0 <= b["billing"] <= 1 and 0 <= b["fault"] <= 1


def test_smoothing(d):
    s = d["smooth"]
    assert s["countBilling"] == 0 and s["rawBilling"] == 0
    assert s["smoothBilling"] == pytest.approx(1 / (s["totalBilling"] + s["vocab"]))
    assert s["smoothFault"] == pytest.approx((s["countFault"] + 1) / (s["totalFault"] + s["vocab"]))
    assert s["smoothBilling"] > 0


def test_accuracy_and_naive(d):
    assert 0.88 < d["accuracy"] < 0.99  # mixed messages can't all be routed right
    assert d["accuracyClear"] > d["accuracy"]
    assert d["pDropGivenRouter"] > d["pDrop"]  # words aren't independent: the "naive" assumption
    assert len(d["feed"]) == topic.CONFIG["feed"]
    assert len({f["text"] for f in d["feed"]}) == len(d["feed"])
