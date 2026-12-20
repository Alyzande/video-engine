"""Consistency tests for the gradients lesson."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import gradients as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_partial_derivatives_match_nudges(d):
    c = d["config"]
    # one more minute, and £10K more promotion, change revenue by about the slopes
    da = topic.revenue(d["ads"] + 0.01, d["promo"]) - topic.revenue(d["ads"], d["promo"])
    dp = topic.revenue(d["ads"], d["promo"] + 0.1) - topic.revenue(d["ads"], d["promo"])
    assert abs(da / 0.01 - d["dAdsExact"]) < 0.5
    assert abs(dp / 0.1 * c["promoUnit"] - d["dPromoExact"]) < 0.5
    assert (d["dAds"], d["dPromo"]) == (25, 22)  # narration


def test_gradient_points_uphill(d):
    g = np.array([d["dAdsExact"], d["dPromoExact"]])
    u = g / np.linalg.norm(g)
    eps = 0.01
    up = topic.revenue(d["ads"] + eps * u[0], d["promo"] + eps * u[1] * 10)
    for ang in np.linspace(0, 2 * np.pi, 36, endpoint=False):
        v = np.array([np.cos(ang), np.sin(ang)])
        assert topic.revenue(d["ads"] + eps * v[0], d["promo"] + eps * v[1] * 10) <= up + 1e-9


def test_climb_reaches_the_top(d):
    assert (d["bestAds"], d["bestPromo"]) == (11, 60)
    assert d["gradTop"] < 0.01
    assert d["revenueTop"] > d["revenueNow"]


def test_watch_out(d):
    # a climb from elsewhere stops on the smaller hill
    assert d["otherRevenue"] < d["revenueTop"] - 50
    assert d["otherTop"][0] < 7
    # measured in pounds, the step points along the advert axis
    assert abs(d["anglePounds"]) < 1 and d["angleMap"] > 30
