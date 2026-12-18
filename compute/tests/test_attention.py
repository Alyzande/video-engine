"""Consistency tests for the (illustrative) attention lesson: weights are the softmax of the scaled
query-key scores, they add up to 1, the blend of values is the new "it", and links grow as n squared."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import attention as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_softmax_of_scaled_scores(d):
    q, K = np.array(d["query"]), np.array(d["keys"])
    s = K @ q / np.sqrt(d["d"])
    assert np.allclose(s, d["scores"])
    w = np.exp(s) / np.exp(s).sum()
    assert np.allclose(w, d["weights"]) and sum(d["weights"]) == pytest.approx(1)
    assert d["message"][int(np.argmax(w))] == "boiler"
    assert d["wOthers"] == pytest.approx(1 - d["wBoiler"] - d["wKitchen"] - d["wLeaking"])


def test_blend_moves_it_towards_boiler(d):
    pos = {m["word"]: (m["x"], m["y"]) for m in d["map"]}
    pos["The"] = pos["the"]
    V = np.array([pos[w] for w in d["message"]])
    assert np.allclose(np.array(d["weights"]) @ V, d["itAfter"])
    dist = lambda a: np.hypot(a[0] - pos["boiler"][0], a[1] - pos["boiler"][1])
    assert dist(d["itAfter"]) < 0.6 * dist(d["itBefore"])


def test_links_and_shares(d):
    assert all(x["links"] == x["n"] ** 2 for x in d["lengths"])
    assert sum(t["share"] for t in d["trades"]) == pytest.approx(1)
    assert d["heads"][0]["weight"] == pytest.approx(d["wBoiler"])
