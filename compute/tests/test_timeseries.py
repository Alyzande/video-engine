"""Correctness tests for the time-series lesson: baselines and model errors follow from the series,
the model beats both baselines, walk-forward folds tile 2025, the forecast band widens with the
horizon, and the snow week is far below what the model expected."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import timeseries as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_baselines(d):
    y = np.array(d["hires"])
    s = d["testStart"]
    te = np.arange(s, d["nDays"])
    assert d["test"]["naive"] == y[te - 1].tolist()
    assert d["test"]["seasonal"] == y[te - 7].tolist()
    assert d["maeNaive"] == round(np.mean(np.abs(y[te] - y[te - 1])))
    assert d["maeModel"] < d["maeSeasonal"] < d["maeNaive"]


def test_walk_forward(d):
    f = d["folds"]
    assert len(f) == 12
    assert all(f[i]["end"] == f[i + 1]["start"] for i in range(11))
    assert f[-1]["end"] == d["nDays"]


def test_fan_widens(d):
    w = [x["hi"] - x["lo"] for x in d["fan"]]
    assert w[-1] > 1.5 * w[0]
    assert all(x["lo"] < 0 < x["hi"] for x in d["fan"])


def test_snow_shock(d):
    s = d["snow"]
    k = s["start"] - s["from"]
    a = np.array(s["actual"][k : k + 7]); p = np.array(s["pred"][k : k + 7])
    assert np.all(a < 0.5 * p)


def test_decomposition(d):
    wk = d["decomp"]["weekly"]
    assert np.mean(wk) == pytest.approx(1, abs=0.05)
    assert min(wk[5:]) < 0.9 < 1.0 < min(wk[:5])
    yr = d["decomp"]["yearly"]
    assert int(np.argmax(yr)) in range(24, 33)  # summer peak
