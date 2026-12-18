"""Correctness tests for the drift lesson: PSI behaves as defined, the error grows as the world moves
and recovers after retraining, distance is the drifted input, concept drift leaves distances alone,
and the promo campaign is a drift alert the model barely cares about."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import drift as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_psi_definition():
    r = np.random.default_rng(0)
    a = r.normal(0, 1, 5000)
    edges = topic.edges_for("x", a)
    assert topic.psi(a, a, edges)[0] == pytest.approx(0.0, abs=1e-9)
    near = topic.psi(a, r.normal(0, 1, 5000), edges)[0]
    far = topic.psi(a, r.normal(1, 1, 5000), edges)[0]
    assert near < 0.02 < 0.25 < far
    e, b = np.array([0.5, 0.5]), np.array([0.2, 0.8])
    assert topic.psi(np.r_[np.zeros(5), np.ones(5)], np.r_[np.zeros(2), np.ones(8)], np.array([-0.5, 0.5, 1.5]))[0] == \
        pytest.approx(float(np.sum((b - e) * np.log(b / e))))


def test_error_decays_and_recovers(d):
    m = d["maeWeekly"]
    assert d["maeLaunch"] == pytest.approx(np.mean(m[:4]), abs=0.06)
    assert d["maeNow"] > 1.7 * d["maeLaunch"]
    assert max(m[: d["suburbStart"] - 1]) < min(m[-4:])
    assert d["maeRetrained"] < 0.6 * d["maeOldAfter"]
    assert all(n < o for n, o in zip(d["maeNew"], d["maeOld"]))
    assert d["lateNow"] > 5 * max(d["lateLaunch"], 1)


def test_distance_is_the_drift(d):
    p = {x["feature"]: x["psi"] for x in d["drift"]}
    assert p["distance"] > 0.25
    assert max(p["hour"], p["basket"], p["promo"]) < 0.1
    assert sum(d["histTrain"][7:]) == 0 and sum(d["histNow"][7:]) > 0.25
    assert d["suburbMae"] > 2 * d["maeLaunch"]


def test_concept_drift(d):
    c = d["concept"]
    assert c["distPsi"] < 0.02  # centre distances look the same
    assert c["after"]["fit"][0] > c["before"]["fit"][0] + 1.2  # the line tilts
    assert c["minAt3After"] - c["minAt3Before"] >= 4


def test_promo_alert_harmless(d):
    w = d["weeklyPsi"]["promo"]
    for k, v in enumerate(w, start=1):
        assert (v > 0.25) == (k in d["promoWeeks"])
    assert d["promoUse"] < 0.2 < 5 < d["distanceUse"]
