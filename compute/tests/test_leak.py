"""Correctness tests for the train/test split and data leakage lesson data."""
from __future__ import annotations

import json
import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import leak as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_splits(d):
    r = d["rows"]
    n, nt, nv = r["n"], r["nTest"], r["nVal"]
    assert (np.asarray(r["random"]) == 2).sum() == nt
    t = np.asarray(r["time"])
    assert (t[-nt:] == 2).all() and (t[:-nt] == 0).all()  # test rows are the newest
    three = np.asarray(r["three"])
    assert (three == 2).sum() == nt and (three == 1).sum() == nv and (three == 0).sum() == n - nt - nv
    # the random split must actually put some future rows in training (that's the point of the scene)
    rnd = np.asarray(r["random"])
    assert (rnd[-nt:] == 0).any()


def test_overfit_interpolates_but_generalises_worse(d):
    o = d["overfit"]
    tr, te = np.asarray(o["train"]), np.asarray(o["test"])
    coef = np.polynomial.polynomial.polyfit(tr[:, 0], tr[:, 1], len(tr) - 1)
    assert np.allclose(np.polynomial.polynomial.polyval(tr[:, 0], coef), tr[:, 1], atol=1e-6)
    assert o["trainMse"] < 1e-8
    mse = np.mean((np.polynomial.polynomial.polyval(te[:, 0], coef) - te[:, 1]) ** 2)
    assert o["testMse"] == pytest.approx(mse)
    line = np.polyfit(tr[:, 0], tr[:, 1], 1)
    assert o["simpleTestMse"] == pytest.approx(np.mean((np.polyval(line, te[:, 0]) - te[:, 1]) ** 2))
    assert o["testMse"] > 2 * o["simpleTestMse"]


def test_overfit_curve_fits_on_screen(d):
    o = d["overfit"]
    c = np.asarray(o["curve"])
    lo, hi = o["domain"]["y"]
    assert lo <= c[:, 1].min() and c[:, 1].max() <= hi
    for p in np.vstack([o["train"], o["test"]]):
        assert lo <= p[1] <= hi and o["domain"]["x"][0] <= p[0] <= o["domain"]["x"][1]


def test_scaling_means(d):
    s = d["scaling"]
    tr, te = np.asarray(s["train"]), np.asarray(s["test"])
    assert s["meanTrain"] == pytest.approx(tr.mean())
    assert s["meanAll"] == pytest.approx(np.concatenate([tr, te]).mean())
    assert s["meanAll"] - s["meanTrain"] > 2  # the leak visibly moves the mean


def test_file_current(d):
    path = ROOT / "data" / "generated" / "leak.json"
    saved = json.loads(path.read_text())
    assert saved["config"] == json.loads(json.dumps(topic.CONFIG))
