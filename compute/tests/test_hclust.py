"""Consistency tests for the hierarchical clustering lesson."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import hclust as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_tree_and_cut(d):
    assert d["nClinics"] == 24 and d["nGroups"] == 3
    Z = np.array(d["linkage"])
    assert len(Z) == d["nClinics"] - 1
    assert np.all(np.diff(Z[:, 2]) >= -1e-9)  # merge heights never decrease
    h = Z[:, 2]
    assert h[-3] < d["cut"] < h[-2]  # the cut leaves three families
    assert sorted(f["members"] for f in d["families"]) == sorted(np.bincount(d["family"]).tolist())


def test_families_mean_something(d):
    planned, short, virtual = d["families"]
    assert planned["days"] > short["days"] and planned["dna"] < short["dna"]
    assert short["dna"] == max(f["dna"] for f in d["families"])
    assert d["highDna"] == round(short["dna"] * 100) == 16  # narration
    assert virtual["virtual"] > 0.5 and virtual["follow"] > 0.7
    assert d["ariWard"] == 1.0


def test_linkages_and_scaling(d):
    assert d["single"]["leaves"] != d["ward"]["leaves"] or d["single"]["dcoord"] != d["ward"]["dcoord"]
    assert d["ariUnscaled"] < 0.3 < d["ariWard"]
    assert d["ariUnscaledVsDays"] == 1.0  # unscaled, days alone decides
    assert d["pairs"] == 276 and d["bigPairs"] == 4999950000
