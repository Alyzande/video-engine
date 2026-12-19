"""Correctness tests for the regression-metrics lesson: the four measures match their definitions, the
models disagree as the script says (B wins MAE and MAPE, A wins RMSE), raw errors nearly cancel, and
model A underestimates most of the biggest moves."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import regmetrics as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_definitions():
    y = np.array([2.0, 4.0, 6.0, 8.0])
    p = np.array([3.0, 4.0, 5.0, 10.0])
    m = topic.metrics(y, p)
    assert m["mean"] == pytest.approx(-0.5)
    assert m["mae"] == pytest.approx(1.0)
    assert m["rmse"] == pytest.approx(np.sqrt(6 / 4))
    assert m["mape"] == pytest.approx((0.5 + 0 + 1 / 6 + 0.25) / 4)
    assert m["r2"] == pytest.approx(1 - 6 / 20)
    assert topic.metrics(y, np.full(4, y.mean()))["r2"] == pytest.approx(0.0)


def test_recomputed(d):
    y, a, b = (np.array(d[k]) for k in ("actual", "predA", "predB"))
    for m, p in (("a", a), ("b", b)):
        got = topic.metrics(y, p)
        for k in ("mae", "rmse", "mape", "r2"):
            assert d[m][k] == pytest.approx(got[k], abs=2e-3)
    assert d["maeA"] == round(60 * d["a"]["mae"])


def test_models_disagree(d):
    assert d["maeB"] < d["maeA"] and d["mapeB"] < d["mapeA"]
    assert d["rmseA"] < d["rmseB"] and d["r2A"] > d["r2B"]
    assert d["rmseA"] >= d["maeA"] and d["rmseB"] >= d["maeB"]  # RMSE is never below MAE
    assert d["rmseB"] - d["maeB"] > 2 * (d["rmseA"] - d["maeA"])  # B's big misses


def test_errors_cancel_and_baseline(d):
    assert abs(d["meanErrMinA"]) < 0.2 * d["maeA"]
    assert d["maeBase"] > 2.5 * d["maeA"]


def test_big_moves_underestimated(d):
    bu = d["bigUnder"]
    assert bu["n"] >= 8 and bu["under"] >= 0.75 * bu["n"] and bu["meanErrMin"] > d["maeA"]
