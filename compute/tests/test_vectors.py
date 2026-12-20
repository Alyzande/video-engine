"""Consistency tests for the vectors lesson: distance, dot product and cosine match their formulas, the novella and
saga point the same way, and measuring length in pages changes the nearest book until features are standardised."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import vectors as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def V(d, i):
    return np.array(d["books"][i]["v"])


def test_nearest(d):
    t = d["target"]
    dists = [np.linalg.norm(V(d, i) - V(d, t)) for i in range(len(d["books"])) if i != t]
    assert d["nearDist"] == pytest.approx(min(dists))
    assert d["nearKey"] == "lantern"


def test_cosine(d):
    a, b = V(d, d["novella"]), V(d, d["saga"])
    assert d["dot"] == pytest.approx(float(a @ b))
    assert d["cosine"] == pytest.approx(a @ b / np.linalg.norm(a) / np.linalg.norm(b))
    assert d["cosine"] > 0.99 and d["farDist"] > 10 * d["nearDist"]
    assert d["cosK"] == 999


def test_scale_trap(d):
    assert d["pagesKey"] == "starlight" and d["pagesKey"] != d["nearKey"]
    assert d["contribPages"][1][3] < d["contribPages"][0][3]  # pages decide it
    assert d["scaledKey"] == d["nearKey"]


def test_dot_demo(d):
    dd = d["dotDemo"]
    dot = lambda p: p[0][0] * p[1][0] + p[0][1] * p[1][1]
    assert dot(dd["same"]) > 0 and dot(dd["right"]) == 0 and dot(dd["opposite"]) < 0
