"""Correctness tests for the CNN lesson: the NumPy network's gradients match numerical derivatives,
the hand-made filter matches SciPy, shifting keeps the digit intact on its padded card, and the
reported accuracies and weight counts follow from the trained models."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest
from scipy.signal import correlate2d

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import cnn as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_gradients_match_numerical():
    rng = np.random.default_rng(3)
    net = topic.CNN(8, 2, 3, rng)
    X = rng.uniform(0, 1, (4, 8, 8))
    y = np.array([0, 3, 7, 9])
    net.loss_and_grads(X, y)
    for layer in (net.layers[0], net.layers[3], net.layers[6]):
        W, gW = layer.W, layer.gW.copy()
        for idx in [tuple(rng.integers(0, s) for s in W.shape) for _ in range(5)]:
            old = W[idx]
            W[idx] = old + 1e-5
            lp = net.loss_and_grads(X, y)
            W[idx] = old - 1e-5
            lm = net.loss_and_grads(X, y)
            W[idx] = old
            assert gW[idx] == pytest.approx((lp - lm) / 2e-5, rel=1e-3, abs=1e-7)


def test_edge_filter_matches_scipy(d):
    img = np.array(d["example"]["img8"])
    ref = correlate2d(img, np.array(d["edge"]["filter"]), mode="same")
    assert np.allclose(np.array(d["edge"]["map"]), ref, atol=1e-3)


def test_shift_keeps_digit_on_card(d):
    img = np.array(d["example"]["img"])
    for dx, dy in topic.SHIFTS:
        s = topic.shift(img, dx, dy)
        assert s.sum() == pytest.approx(img.sum())  # nothing cut off: the border is blank
        assert np.allclose(topic.shift(s, -dx, -dy), img)
    assert d["example"]["changed"] > 20


def test_results(d):
    assert d["accCnn"] > 0.97 and d["accDense"] > 0.97
    assert d["paramsCnn"] == 8 * 9 + 8 + 16 * 9 * 8 + 16 + 3 * 3 * 16 * 10 + 10
    assert d["paramsDense"] == 144 * 32 + 32 + 32 * 10 + 10
    assert d["paramsDense"] > d["paramsCnn"]
    assert d["accDenseShift"] < d["accCnnShift"] < d["accCnn"]
    assert d["accCnnShift"] == pytest.approx(np.mean(d["accCnnShifts"]))
    assert d["losses"][-1] < d["losses"][0] / 5
    e = d["example"]
    assert e["cnnShifted"] == e["label"] != e["denseShifted"]
