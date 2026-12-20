"""Consistency tests for the loss functions lesson: squared error gives the mean, absolute error the median, the
asymmetric loss the critical-ratio quantile, and the best squared error is not the cheapest forecast."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import loss as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_minimisers(d):
    h = np.array(d["history"])
    assert d["sqForecast"] == round(h.mean())
    assert abs(d["absForecast"] - np.median(h)) <= 0.5
    q = np.quantile(h, d["ratio"], method="inverted_cdf")
    assert abs(d["asymForecast"] - q) <= 1
    assert d["absForecast"] < d["sqForecast"] < d["asymForecast"]


def test_wedding_pulls_mean(d):
    h = np.array(d["history"])
    without = np.delete(h, d["weddingDay"])
    assert h.mean() - without.mean() > 3
    assert abs(np.median(h) - np.median(without)) <= 1


def test_loss_vs_cost(d):
    s = d["score"]
    assert s["sq"]["mse"] < s["abs"]["mse"] and s["sq"]["mse"] < s["asym"]["mse"]
    assert s["asym"]["cost"] < s["sq"]["cost"] < s["abs"]["cost"]
    assert d["saving"] == round(100 * (1 - s["asym"]["cost"] / s["abs"]["cost"]))
    assert d["savingVsSq"] > 5


def test_log_loss(d):
    L = d["logLoss"]
    assert L["wrong99"] == pytest.approx(-np.log(0.01))
    assert L["wrong99"] / L["wrong60"] > 4.5
    assert d["squares"] == [e ** 2 for e in d["errors"]] and d["squares"][2] / d["squares"][0] == 100
