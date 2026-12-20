"""Consistency tests for the ML pipelines lesson (motor pricing)."""
from __future__ import annotations

import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import pipelines as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_pinned_rebuild_is_exact(d):
    assert d["pinnedDiff"] == 0.0


def test_unpinned_rebuild_differs(d):
    assert d["maxDiff"] > 0.3 and d["seedOnlyMax"] > 0.1
    assert sum(d["diffHist"]) == d["panel"]


def test_gate(d):
    runs = d["runs"]
    jul = runs[6]
    assert jul["month"] == "Jul" and not jul["promoted"] and jul["maxChange"] > d["gateLimit"]
    assert all(r["promoted"] for i, r in enumerate(runs) if i != 6)
    assert len({r["data"] for r in runs}) == len(runs)


def test_skew(d):
    assert abs(d["skew"]["diff"]) > 0.05
