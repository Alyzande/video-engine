"""Consistency tests for the fashion demand forecasting lesson."""
from __future__ import annotations

import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import fashion as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_sales_under_count_demand(d):
    assert 0.1 < d["underCount"] < 0.4
    assert abs(d["correctedGap"]) < 0.05          # correcting sold-out days recovers demand
    assert d["rawModelBias"] < -0.1                # training on raw sales sends too little


def test_model_beats_simple_rule(d):
    assert d["maeModelExact"] < 0.85 * d["maeBaseExact"]


def test_send_above_forecast(d):
    assert d["multiplier"] > 1 and d["saving"] > 0.03
    assert abs(d["serviceLevel"] - d["critRatio"]) < 0.08


def test_hold_back_helps(d):
    assert d["leftHold"] < d["leftFull"] and d["lostHold"] < d["lostFull"]


def test_regions_steadier_than_stores(d):
    assert d["regionErr"] < d["storeErr"] / 3


def test_example_sells_out_on_a_thursday(d):
    ex = d["example"]
    assert ex["outDay"] % 7 == 3 and ex["sales"][ex["outDay"] + 1:].sum() == 0
