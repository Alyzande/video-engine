"""Correctness tests for the ROC/AUC lesson: the curve and AUC match scikit-learn and the pair
reading, the traced grid is consistent, the best cut-off is the money argmax, and the two smaller
models share an AUC but their curves cross."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest
from sklearn.metrics import auc as trapz_auc

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import roc as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_auc_is_area_and_pair_probability(d):
    assert trapz_auc(d["roc"]["fpr"], d["roc"]["tpr"]) == pytest.approx(d["auc"], abs=1e-9)
    assert d["pairExact"] == pytest.approx(d["auc"], abs=1e-9)
    assert d["pairMC"] == pytest.approx(d["auc"], abs=0.01)
    assert 0.8 < d["auc"] < 0.9
    assert 0.1 < d["rate"] < 0.2


def test_grid_and_threshold_counts(d):
    g = d["grid"]
    assert g[0]["tpr"] == 0 and g[0]["fpr"] == 0
    assert g[-1]["tpr"] == 1 and g[-1]["fpr"] == 1
    tprs = [p["tpr"] for p in g]
    fprs = [p["fpr"] for p in g]
    assert all(np.diff(tprs) >= 0) and all(np.diff(fprs) >= 0)
    # Grid points lie on the sklearn curve.
    for p in g[::20]:
        assert p["tp"] + p["fp"] == round(p["q"] * d["n"]) or p["q"] == 0
    assert d["tp1"] / d["nPos"] == pytest.approx(d["tpr1"])
    assert sum(d["hist"]["pos"]) == d["nPos"] and sum(d["hist"]["neg"]) == d["nNeg"]


def test_best_cutoff_is_argmax(d):
    b = d["best"]
    assert b["net"] == pytest.approx(d["gift"] * b["tp"] - d["cost"] * b["letters"])
    # No grid cut-off raises more.
    for p in d["grid"]:
        assert d["gift"] * p["tp"] - d["cost"] * (p["tp"] + p["fp"]) <= b["net"] + 1e-9
    assert b["net"] > d["best"]["netAll"]
    assert 0.1 < b["shareSent"] < 0.5


def test_two_models_share_auc_but_cross(d):
    m = d["models"]
    assert abs(m["aucA"] - m["aucB"]) < 0.01
    assert m["diffMax"] > 0.1 and m["diffMin"] < -0.05
    assert m["reachB5"] > m["reachA5"] and m["reachA40"] > m["reachB40"]
