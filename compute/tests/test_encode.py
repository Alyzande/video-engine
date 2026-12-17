"""Correctness tests for the encoding-categories lesson: one-hot rows, shrunk title averages
(checked against scikit-learn's TargetEncoder), unseen titles, and the model comparison."""
from __future__ import annotations

import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import encode as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_onehot_rows(d):
    names = [r["name"] for r in d["regions"]]
    for row in d["onehotRows"]:
        assert sum(row["bits"]) == 1
        assert row["bits"].index(1) == names.index(row["region"])


def test_shrinkage_matches_target_encoder(d):
    m, overall = d["smooth"], d["overall"]
    for r in d["shrink"]:
        blend = (r["count"] * r["raw"] + m * overall) / (r["count"] + m)
        assert r["shrunk"] == pytest.approx(blend)
        assert r["sklearn"] == pytest.approx(r["shrunk"])
    rare = [r for r in d["shrink"] if r["count"] <= 3]
    assert rare and all(abs(r["shrunk"] - overall) < abs(r["raw"] - overall) / 3 for r in rare)
    assert d["newTitleValue"] == pytest.approx(overall)


def test_codes_carry_no_order(d):
    # The straight line through region codes barely moves, while London is far above it.
    line = d["regionLine"]
    span = abs(line["slope"]) * (d["nRegions"] - 1)
    ldn = next(r for r in d["regions"] if r["name"] == "London")
    assert span < 5000
    assert ldn["mean"] - (line["intercept"] + line["slope"] * ldn["code"]) > 5000
    means = [r["mean"] for r in d["seniority"]]
    assert means[0] < means[1] < means[2]


def test_model_comparison(d):
    assert d["maeNumbered"] > d["maeOnehot"] > d["maeTitle"]
    assert d["maeLeaky"] < d["maeTitle"]
    assert d["nRare"] > d["nTitles"] / 3
