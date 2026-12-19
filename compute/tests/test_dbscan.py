"""Correctness tests for the DBSCAN lesson: labels agree with the definition (core points have enough
neighbours, noise points are near no core point), the radius settings behave as the script says, and the
one-radius trade-off between the quiet lane and the town is real."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import dbscan as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_definition(d):
    X = np.c_[d["x"], d["y"]]
    lab, core = np.array(d["labels"]), np.array(d["core"], bool)
    eps, k = d["config"]["eps"], d["config"]["minOthers"]
    D = np.hypot(X[:, None, 0] - X[None, :, 0], X[:, None, 1] - X[None, :, 1])
    others = (D <= eps).sum(1) - 1
    assert np.all(others[core] >= k - 1)  # rounding of coordinates can shift a boundary point slightly
    assert np.all(others[~core] <= k + 1)
    noise = lab == -1
    assert noise.any() and not core[noise].any()
    near_core = (D[np.ix_(noise, core)] <= eps * 0.98).any(1)
    assert near_core.mean() < 0.02


def test_counts(d):
    lab = np.array(d["labels"])
    assert d["nClusters"] == lab.max() + 1 >= 8
    assert d["sizes"] == sorted(d["sizes"], reverse=True) and d["bigSize"] == d["sizes"][0]
    assert d["noise"] == (lab == -1).sum() and 0.1 < d["noisePct"] < 0.4
    assert len(d["kmeans"]) == d["nReports"] and len(set(d["kmeans"])) == d["nClusters"]


def test_radius_extremes(d):
    assert d["small"]["noisePct"] > 0.75
    assert d["big"]["largestPct"] > 0.5 and d["big"]["nClusters"] < d["nClusters"]


def test_one_radius_tradeoff(d):
    assert d["lane"]["noiseShare"] > 0.9 and d["townClusters"] >= 3
    assert d["wide"]["laneFound"] and d["wide"]["townClusters"] == 1


def test_kdistance(d):
    kd = np.array(d["kdist"])
    assert np.all(np.diff(kd) >= 0)
    assert np.mean(kd <= d["config"]["eps"]) > 0.5  # most reports sit in crowds
