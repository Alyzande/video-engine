"""Correctness tests for the text-generation lesson: probabilities are a distribution, the greedy answer
follows the most likely token each step, temperature and top-p do what they say, and the reported
counts follow from the samples."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import generate as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_temperature_and_top_p():
    p = np.array([0.5, 0.3, 0.15, 0.05])
    assert topic.apply_temperature(p, 1.0) == pytest.approx(p)
    lo, hi = topic.apply_temperature(p, 0.3), topic.apply_temperature(p, 2.0)
    assert lo[0] > p[0] > hi[0] and hi[-1] > p[-1] > lo[-1]
    assert hi == pytest.approx(np.sqrt(p) / np.sqrt(p).sum())
    k = topic.apply_top_p(p, 0.9)
    assert k[-1] == 0 and k[:3] == pytest.approx(p[:3] / 0.95)
    assert topic.apply_top_p(p, 0.8)[2] == 0


def test_greedy_is_argmax(d):
    for s in d["greedy"]:
        assert s["token"] == s["top"][0][0] and s["p"] == s["top"][0][1]
    assert d["greedy"][-1]["token"] == topic.END
    assert d["answer"].startswith("Water it every")


def test_next_token(d):
    probs = [p for _, p in d["nextTop"]]
    assert probs == sorted(probs, reverse=True) and sum(probs) <= 1.0001
    assert d["nextTop"][0][0] == "every" and 0.4 < d["p1"] < 0.7
    assert d["temps"][1]["top"] == d["nextTop"][:5]  # T = 1 leaves the probabilities alone


def test_temperature_counts(d):
    t = d["temps"]
    assert t[0]["top"][0][1] > t[1]["top"][0][1] > t[2]["top"][0][1]
    assert t[0]["distinct"] < t[1]["distinct"] < t[2]["distinct"]
    assert t[0]["wander"] <= t[1]["wander"] < t[2]["wander"]
    tp = d["topP"]
    assert tp["keptMass"] >= 0.9 and tp["kept"] + tp["dropped"] == d["vocabSize"]
    assert tp["wanderWith"] < tp["wanderWithout"] == t[2]["wander"]


def test_unseen_plant(d):
    assert "lithops" not in topic.WATER
    lm_words = " ".join(s["token"] for s in d["unseen"])
    assert "every day" in lm_words
    assert min(s["p"] for s in d["unseen"][2:4]) > 0.5  # confident about "every day"
