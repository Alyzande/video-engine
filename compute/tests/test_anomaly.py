"""Consistency tests for the anomaly detection lesson: the flag count follows the share, hits are counted from
the flagged set, the forest beats a random sample, the 3 a.m. taxi is flagged though its amount is ordinary,
the subtle overclaims and the Tokyo trip behave as the script says, and the isolation picture's cuts really
isolate the odd claim."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import anomaly as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_flag_count_and_hits(d):
    assert d["nFlag"] == round(d["config"]["flagShare"] * d["nClaims"])
    assert d["hits"] + d["falseAlarms"] == d["nFlag"]
    assert d["hits"] == sum(v for k, v in d["caught"].items() if k != "tokyo")
    assert d["hits"] > 10 * max(1, d["randomHits"])


def test_curve_sorted(d):
    s = [c["s"] for c in d["curve"]]
    assert s == sorted(s, reverse=True)
    assert d["curve"][0]["rank"] == 0


def test_taxi_and_hotel(d):
    t = d["taxi3am"]
    assert t["flagged"] and t["rank"] <= d["nFlag"]
    assert t["belowAmountRule"] and t["nAtThree"] > 0 and t["nWeekend"] > 0 and t["nFromNonTravellers"] > 0
    h = d["hotel900"]
    assert h["amount"] > h["cut"] and h["okAboveCut"] == 0 and h["flagged"]


def test_misses_and_false_alarms(d):
    assert d["caught"]["overclaim"] == 0
    assert d["caught"]["duplicate"] <= 2
    assert d["tokyo"]["flagged"] >= 2


def test_isolation_cuts(d):
    i = d["illus"]
    P = np.array(i["points"])
    inside = np.ones(len(P), bool)
    odd = P[i["odd"]]
    for c in i["cutsOdd"]:
        side = P[:, c["f"]] < c["v"]
        inside &= side if odd[c["f"]] < c["v"] else ~side
    assert inside.sum() == 1 and inside[i["odd"]]
    assert i["pathOdd"] < i["pathNormal"]
    assert i["pathOdd"] == round(i["avgOdd"]) and i["pathNormal"] == round(i["avgNormal"])
