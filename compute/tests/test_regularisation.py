"""Correctness tests for the regularisation lesson: the plain model overfits, ridge shrinks the weights
and generalises better, lasso zeroes most columns but keeps the ones that matter, the chosen strengths
minimise the cross-validated error, and the scaling numbers follow from the weights."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import regularisation as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_plain_model_overfits(d):
    assert d["nTrain"] < d["nFeatures"] + 10
    assert d["trainErr"] < 2 and d["testErr"] > 3 * d["trainErr"]
    assert d["testErr"] > d["testErrMean"]  # worse than guessing the average


def test_ridge_shrinks_and_generalises(d):
    assert np.sum(np.square(d["ridgeW"])) < np.sum(np.square(d["olsW"])) / 5
    assert d["testErrRidge"] < d["testErr"] / 2
    w = np.array(d["ridgePath"]["w"])
    norms = np.sqrt((w**2).sum(axis=1))
    assert np.all(np.diff(norms) <= 1e-6)  # stronger penalty, smaller weights
    assert d["ridgeW"] == pytest.approx(d["ridgePath"]["w"][d["ridgePath"]["best"]])


def test_lasso_selects(d):
    assert d["nKept"] == sum(1 for v in d["lassoW"] if abs(v) > 0)
    assert d["nKept"] < d["nFeatures"] / 3
    assert d["keptTrue"] == d["nTrue"]
    nz = d["lassoPath"]["nonzero"]
    assert nz[0] > nz[-1] and nz[-1] == 0


def test_strength_minimises_cv(d):
    for k in ("ridgePath", "lassoPath"):
        p = d[k]
        assert p["best"] == int(np.argmin(p["cv"]))
        assert 0 < p["best"] < len(p["cv"]) - 1  # a U shape, not an edge


def test_scaling_numbers(d):
    s = d["scaling"]
    assert s["wOwn"] == pytest.approx(s["effectOwn"] / s["sdOwn"], rel=1e-2)
    assert s["penOwn"] == pytest.approx(s["wOwn"] ** 2, rel=1e-2)
    assert s["penOwn"] > 1e6 * s["wHouse"] ** 2
