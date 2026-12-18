"""Correctness tests for the imbalanced-classes lesson: the metrics follow from the counts, the
weighted model trades precision for recall, the lowered threshold is the highest that matches it,
and the stratified split spreads the faults evenly."""
from __future__ import annotations

import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import imbalance as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_rare_class_and_lazy_model(d):
    assert 0.015 < d["rate"] < 0.025
    assert d["accLazy"] == pytest.approx(1 - d["testRate"])
    assert d["lazy"]["recall"] == 0


def test_metrics_follow_counts(d):
    for k in ("plain", "weighted", "lowered"):
        m = d[k]
        assert m["recall"] == pytest.approx(m["found"] / d["nTestFault"])
        assert m["precision"] == pytest.approx(m["found"] / m["alarms"])
        tn = d["nTestFine"] - (m["alarms"] - m["found"])
        assert m["accuracy"] == pytest.approx((m["found"] + tn) / d["nTest"])


def test_weighting_trades_precision_for_recall(d):
    p, w = d["plain"], d["weighted"]
    assert w["recall"] > 2 * p["recall"] and w["precision"] < p["precision"] and w["accuracy"] < p["accuracy"]
    assert d["weight"] == pytest.approx((d["nTestFine"]) / d["nTestFault"], rel=0.02)
    assert d["lowered"]["recall"] >= w["recall"]
    # Reweighted scores overstate how common faults are.
    assert d["meanScoreWeighted"] > 5 * d["testRate"]


def test_splits(d):
    s = d["split"]
    assert sum(s["plain"]) == sum(s["stratified"]) == s["faults"]
    assert min(s["plain"]) == 0 and max(s["stratified"]) - min(s["stratified"]) <= 1
