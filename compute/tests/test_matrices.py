"""Consistency tests for the matrices lesson."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import matrices as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_columns_are_fund_recipes(d):
    M = np.array(d["M"])
    assert np.allclose(M.sum(axis=0), 1)  # every pound goes somewhere
    assert (d["growthEq"], d["growthBd"], d["incomeEq"], d["incomeBd"]) == (0.8, 0.2, 0.3, 0.7)


def test_matrix_times_holdings(d):
    assert (d["eq"], d["bd"]) == (38000, 22000)  # narration
    assert d["eq"] + d["bd"] == d["fundA"] + d["fundB"]
    assert d["eq"] == 0.8 * 40000 + 0.3 * 20000


def test_chaining(d):
    C = np.array(d["S"]) @ np.array(d["M"])
    assert np.allclose(C, d["C"])
    assert (d["uk"], d["overseas"], d["bonds3"]) == (15200, 22800, 22000)
    assert d["uk"] + d["overseas"] == d["eq"]


def test_order_matters(d):
    assert not np.allclose(d["stretchThenTurn"], d["turnThenStretch"])
