"""Consistency tests for the (illustrative) RAG lesson: scores follow from map distances and are ranked,
the question retrieves the deferral section, the resit-cost question retrieves the wrong chunk, and the
parking question falls below the threshold."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import rag as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_scores_from_distance(d):
    pos = {c["id"]: (c["x"], c["y"]) for c in d["chunks"]}
    for t in d["top"]:
        assert t["s"] == pytest.approx(topic.similarity(d["query"], pos[t["id"]], d["config"]["scale"]), abs=0.01)
    s = [t["s"] for t in d["top"]]
    assert s == sorted(s, reverse=True) and len(s) == d["config"]["topK"]


def test_right_answer(d):
    assert d["top"][0]["id"] == "defer" and d["topSection"] == "4.3"
    assert "10 working days" in next(c["text"] for c in d["chunks"] if c["id"] == "defer")


def test_failure_and_threshold(d):
    assert d["fail"][0]["id"] == "fines"
    assert "resitfee" in [f["id"] for f in d["fail"]]
    assert d["nTestsOk"] == sum(t["ok"] for t in d["tests"]) == len(d["tests"]) - 1
    assert d["noneBest"]["s"] < d["config"]["threshold"] < d["top"][0]["s"]


def test_chunks(d):
    assert d["nChunks"] == len(d["chunks"]) and len({c["id"] for c in d["chunks"]}) == d["nChunks"]
    assert all(0 <= c["x"] <= 1 and 0 <= c["y"] <= 1 for c in d["chunks"])
