"""Correctness tests for the precision and recall lesson data, cross-checked against scikit-learn."""
from __future__ import annotations

import subprocess
import sys
from pathlib import Path

import numpy as np
import pytest
from sklearn.metrics import accuracy_score, confusion_matrix, f1_score, precision_score, recall_score

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import pr as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def ys(d):
    return np.asarray(d["isFraud"]).astype(bool), np.asarray(d["scores"])


def test_dataset(d):
    y, s = ys(d)
    assert len(y) == 1000 and y.sum() == 10
    assert ((s >= 0) & (s <= 1)).all()
    assert d["baseline"]["accuracy"] == pytest.approx(0.99)
    assert d["baseline"]["tp"] == 0 and d["baseline"]["flagged"] == 0


@pytest.mark.parametrize("key", ["main", "sweep"])
def test_counts_match_sklearn(d, key):
    y, s = ys(d)
    cases = [d["main"]] if key == "main" else d["sweep"]
    for c in cases:
        pred = s >= c["threshold"]
        tn, fp, fn, tp = confusion_matrix(y, pred, labels=[False, True]).ravel()
        assert (c["tp"], c["fp"], c["fn"], c["tn"]) == (tp, fp, fn, tn)
        assert c["precision"] == pytest.approx(precision_score(y, pred, zero_division=1.0))
        assert c["recall"] == pytest.approx(recall_score(y, pred))
        assert c["f1"] == pytest.approx(f1_score(y, pred))
        assert c["accuracy"] == pytest.approx(accuracy_score(y, pred))


def test_indices(d):
    y, s = ys(d)
    assert list(d["fraudIndices"]) == list(np.flatnonzero(y))
    assert list(d["flaggedIndices"]) == list(np.flatnonzero(s >= d["main"]["threshold"]))


def test_table_lookup_is_exact(d):
    """A readout that takes the first table row with threshold ≥ t gives the true precision/recall at t
    (cut-off t flags exactly the payments that the next score at or above t flags)."""
    y, s = ys(d)
    tab = d["table"]
    th = np.asarray(tab["threshold"])
    for t in np.linspace(0.05, 0.95, 37):
        i = int(np.searchsorted(th, t, side="left"))
        pred = s >= t
        assert tab["recall"][i] == pytest.approx(recall_score(y, pred))
        assert tab["precision"][i] == pytest.approx(precision_score(y, pred, zero_division=1.0))


def test_trade_off(d):
    lo, hi = d["sweep"][1], d["sweep"][2]
    m = d["main"]
    assert lo["recall"] > m["recall"] > hi["recall"]
    assert lo["fp"] > m["fp"] > hi["fp"]


def test_densities_integrate_to_one(d):
    g = np.asarray(d["density"]["grid"])
    for k in ("good", "fraud"):
        assert np.trapezoid(np.asarray(d["density"][k]), g) == pytest.approx(1.0, abs=0.01)


def test_pr_curve_matches_sklearn(d):
    from sklearn.metrics import precision_recall_curve
    y, s = ys(d)
    p, r, t = precision_recall_curve(y, s)
    ours = {round(row[2], 6): (row[1], row[0]) for row in d["prCurve"]}
    for pi, ri, ti in zip(p[:-1], r[:-1], t):
        assert ours[round(float(ti), 6)] == pytest.approx((pi, ri))


def test_generated_file_is_current():
    r = subprocess.run([sys.executable, str(ROOT / "compute" / "run.py"), "pr", "--check"], capture_output=True, text=True)
    assert r.returncode == 0, r.stdout + r.stderr
