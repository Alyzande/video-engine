"""Consistency tests for the deploying models lesson (batch vs real-time)."""
from __future__ import annotations

import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import deploying as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_batch(d):
    assert d["nChunks"] * d["config"]["chunk"] >= d["nCustomers"]
    assert abs(d["chunkCum"][-1] * 60 - d["batchSecExact"]) < 1
    assert 0 < d["nFlagged"] < d["nCustomers"]


def test_latency_story(d):
    lat, heavy = d["lat"], d["heavy"]
    assert lat["median"] < lat["mean"] < lat["p95"] < lat["p99"] < lat["max"]
    assert lat["p95"] < d["budget"] < heavy["p95"]
    assert 0 < lat["overBudget"] < 0.01 < heavy["overBudget"]
    assert sum(d["hist"]) == d["config"]["nRequests"] == sum(d["heavyHist"])
