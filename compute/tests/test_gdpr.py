"""Consistency tests for the UK GDPR lesson (data minimisation)."""
from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import gdpr as topic  # noqa: E402


def test_minimal_set_scores_as_well():
    d = topic.build()
    assert d["nAll"] == len(d["fields"]) == 30 and d["nMin"] == len(d["minimal"]) == 8
    assert set(d["minimal"]) <= set(d["fields"])
    assert d["aucMin"] >= d["aucAll"] - 0.01
    assert 0.7 < d["aucMin"] < 0.9
