"""Consistency tests for the sampling and central limit theorem lesson."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import sampling as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_population_is_skewed(d):
    assert d["nCases"] == 24000
    assert d["medianDays"] < d["trueMeanExact"]
    assert d["skewPopulation"] > 5
    assert d["maxDays"] > 330  # a year-long case exists
    assert sum(d["popHist"]["counts"]) + d["popHist"]["above"] == d["nCases"]


def test_sample_estimate_is_close(d):
    assert len(d["sample"]) == 50
    assert d["sampleMean"] == round(float(np.mean(d["sample"])), 1)
    assert abs(d["sampleMean"] - d["trueMean"]) < 2  # narration: "7.3 days against a true 8.2"
    assert (d["sampleMean"], d["trueMean"]) == (7.3, 8.2)


def test_averages_narrow_with_sqrt_n(d):
    se = d["se"]
    assert se["10"] > se["50"] > se["200"]
    # standard error tracks sd / sqrt(n) for the larger samples
    for s in ("50", "200"):
        assert abs(se[s] / d["seTheory"][s] - 1) < 0.1
    # averages are far less skewed than the data, and less so as n grows
    sk = d["skewMeans"]
    assert d["skewPopulation"] > sk["10"] > sk["50"] > sk["200"]
    assert d["within200"] == round(d["within95"]["200"], 1) == 1.2
    for s in d["meansHist"]:
        h = d["meansHist"][s]
        assert sum(h["counts"]) + h["above"] == d["repeats"]


def test_heavy_tail_sample(d):
    assert len(d["ten"]) == 10 and max(d["ten"]) > 330
    assert d["heavyMean"] == round(float(np.mean(d["ten"])), 1)
    assert d["heavyMean"] > 4 * d["trueMean"]
    assert d["outageCases"] > d["perDay"]  # an outage delays more than a day's cases together
