"""Consistency tests for the bias and fairness lesson: age is never a model input, the model is fairly accurate
but shortlists fewer older applicants, including fewer who would stay; the proxies track age; removing them
narrows the gap; and group cut-offs can equalise one measure but not both."""
from __future__ import annotations

import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import fairness as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_no_age_input(d):
    assert "age" not in topic.FEATURES and "older" not in topic.FEATURES
    assert set(d["coef"]) == set(topic.FEATURES)


def test_accurate_but_unequal(d):
    assert d["acc"] > 0.7
    assert d["rateYoung"] > d["rateOlder"] + 0.1
    assert d["tprYoung"] > d["tprOlder"] + 0.2
    # older applicants are not less likely to stay past their first year
    assert d["before"]["older"]["finishRate"] >= d["before"]["young"]["finishRate"]


def test_history_and_proxies(d):
    assert d["offeredYoungFinishers"] > d["offeredOlderFinishers"] + 0.3
    assert all(v > 0.8 for v in d["proxyCorr"].values())


def test_fix_narrows_gap(d):
    assert d["gapBeforePts"] == round(d["gapBefore"] * 100)
    assert abs(d["gapAfterPts"]) < d["gapBeforePts"] / 5
    assert d["gapAfter"] == pytest.approx(d["after"]["young"]["tpr"] - d["after"]["older"]["tpr"])


def test_tradeoff(d):
    r, t = d["eqRate"], d["eqTpr"]
    assert abs(r["rate"]["young"] - r["rate"]["older"]) < 0.01 and abs(r["tpr"]["young"] - r["tpr"]["older"]) > 0.05
    assert abs(t["tpr"]["young"] - t["tpr"]["older"]) < 0.02 and abs(t["rate"]["young"] - t["rate"]["older"]) > 0.05
