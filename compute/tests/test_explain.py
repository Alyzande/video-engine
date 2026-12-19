"""Consistency tests for the explainability lesson. The narration names the top three columns and the pet ID's
built-in rank, so these tests pin them: if the data changes, the strings must be checked."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import explain as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_top_three_named_in_script(d):
    assert d["order"][:3] == ["pastMissed", "daysAhead", "apptType"]
    assert d["base"] - d["shuffled"] > 0.05
    assert d["base"] - d["shuffledLow"] < 0.01


def test_pet_id_trap(d):
    assert d["idRank"] == 2 and d["nFeatures"] == 8
    assert d["idPermDrop"] < 0.01
    assert sum(b["imp"] for b in d["builtin"]) == pytest.approx(1.0)


def test_shared_credit(d):
    assert d["distTravelCorr"] > 0.9
    assert d["bothDrop"] > 3 * max(d["distanceDrop"], d["travelDrop"])


def test_local_contributions_add_up(d):
    b = d["booking"]
    assert sum(b["contrib"]) == pytest.approx(b["prob"] - b["avg"], abs=1e-9)
    assert b["values"][1] == 2 and d["days"] == b["values"][0]
    assert int(np.argmax(b["contrib"])) in (0, 1)
