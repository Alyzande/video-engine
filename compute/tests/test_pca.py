"""Correctness tests for the PCA lesson data, cross-checked against scikit-learn."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest
from sklearn.datasets import load_digits
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import pca as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def same_direction(a, b):
    return abs(abs(float(np.dot(a, b))) - 1) < 1e-6


def test_people_matches_sklearn(d):
    p = d["people"]
    X = np.asarray(p["points"])
    sk = PCA().fit(X)
    assert same_direction(p["pc1"], sk.components_[0]) and same_direction(p["pc2"], sk.components_[1])
    assert np.allclose(p["share"], sk.explained_variance_ratio_)
    assert np.dot(p["pc1"], p["pc2"]) == pytest.approx(0, abs=1e-9)
    assert p["share"][0] > 0.9


def test_sweep_peaks_at_pc1(d):
    p = d["people"]
    a, sd = np.asarray(p["sweep"]["angle"]), np.asarray(p["sweep"]["sd"])
    assert np.all(np.diff(a) > 0)
    k = int(np.argmax(sd))
    assert a[k] == pytest.approx(p["angle1"])
    assert sd[k] == pytest.approx(p["sdPc1"])
    # minimum spread is along PC2 (within the 1° grid)
    assert sd.min() == pytest.approx(p["sdPc2"], rel=0.02)
    pts = np.asarray(p["points"])
    for lo, hi in (p["domain"]["x"], p["domain"]["y"]):
        assert lo < pts.min() and pts.max() < hi


def test_digits_matches_sklearn(d):
    g = d["digits"]
    X, _ = load_digits(return_X_y=True)
    sk = PCA().fit(X)
    assert g["columns"] == 64 and g["n"] == 1797
    assert np.allclose(g["share"], sk.explained_variance_ratio_[: len(g["share"])])
    assert g["keepShare"] == pytest.approx(np.cumsum(sk.explained_variance_ratio_)[g["keep"] - 1])
    assert same_direction(g["pc1Weights"], sk.components_[0])
    Z = sk.transform(X)[:, :2]
    pts = np.asarray(g["points"])
    # each plotted point is some digit's projection (up to sign per axis)
    for q in pts[:10]:
        assert np.min(np.abs(np.abs(Z) - np.abs(q)).sum(axis=1)) < 1e-6


def test_scaling(d):
    s = d["scaling"]
    raw = np.asarray(s["raw"])
    assert same_direction(s["rawPc1"], PCA().fit(raw).components_[0])
    assert abs(s["rawPc1"][0]) > 0.999  # pounds swamp percentages
    std = StandardScaler().fit_transform(raw)
    assert same_direction(s["stdPc1"], PCA().fit(std).components_[0])
    assert np.allclose(np.abs(s["stdPc1"]), [2 ** -0.5, 2 ** -0.5])
    n = len(raw)  # lesson uses the sample sd (ddof=1); StandardScaler divides by the population sd
    assert np.allclose(np.asarray(s["std"]), std * np.sqrt((n - 1) / n))


def test_file_current(d):
    import json
    saved = json.loads((ROOT / "data" / "generated" / "pca.json").read_text())
    assert saved["config"] == json.loads(json.dumps(topic.CONFIG))


def test_curve_line_misses_bend(d):
    c = d["curve"]
    pts = np.asarray(c["points"])
    resid = pts[:, 1] - (c["intercept"] + c["slope"] * pts[:, 0])
    assert resid.max() - resid.min() > 1.5  # the arc bends far away from the straight line
