"""Correctness tests for the missing data lesson, cross-checked with scikit-learn and pandas."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pandas as pd
import pytest
from sklearn.impute import KNNImputer, SimpleImputer

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import missing as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def _df(d):
    return pd.DataFrame({"age": d["_age"], "car": d["_car"], "income": d["_income"], "missing": d["_missing"], "claim": d["_claim"]})


def test_counts_and_means(d):
    df = _df(d)
    assert df.missing.sum() == d["nMissing"] == d["n"] - d["nKept"]
    assert d["missingShare"] == pytest.approx(df.missing.mean())
    answered = df.income.where(df.missing == 0)
    assert answered.mean() == pytest.approx(d["meanAnswered"], abs=50)
    assert df.income.mean() == pytest.approx(d["meanTrue"], abs=50)
    # Higher earners skip more: the answered average is clearly lower than the true one.
    assert d["meanAnswered"] < d["meanTrue"] * 0.92
    assert d["meanMissingTrue"] > d["meanTrue"]


def test_mean_fill_shrinks_spread(d):
    df = _df(d)
    obs = df.income.where(df.missing == 0).to_numpy()[:, None]
    filled = SimpleImputer(strategy="mean").fit_transform(obs)[:, 0]
    assert filled.std() == pytest.approx(d["sdFilled"], abs=50)
    assert d["sdFilled"] < 0.75 * d["sdTrue"]
    assert d["corrFilled"] < d["corrTrue"] - 0.05  # links to other columns weaken
    assert np.histogram(np.clip(filled, 0, 99999), d["edges"])[0].tolist() == d["histFilled"]


def test_imputation_is_closer(d):
    df = _df(d)
    X = np.column_stack([df.age, df.car, df.income.where(df.missing == 0)]).astype(float)
    mu, sd = np.nanmean(X, 0), np.nanstd(X, 0)
    imp = KNNImputer(n_neighbors=topic.CONFIG["knn"]).fit_transform((X - mu) / sd)[:, 2] * sd[2] + mu[2]
    assert np.allclose(np.round(imp, 2), d["_imputed"], atol=0.02)
    m = df.missing == 1
    assert abs(d["meanImputed"] - d["meanTrue"]) < abs(d["meanAnswered"] - d["meanTrue"])
    assert d["sdImputed"] > d["sdFilled"]
    assert d["maeImputed"] < d["maeMean"]
    assert abs(d["corrImputed"] - d["corrTrue"]) < abs(d["corrFilled"] - d["corrTrue"])
    assert np.abs(imp[m] - df.income[m]).mean() == pytest.approx(d["maeImputed"], abs=50)


def test_flag_and_table(d):
    df = _df(d)
    assert df.claim[df.missing == 1].mean() == pytest.approx(d["claimRateMissing"])
    assert df.claim[df.missing == 0].mean() == pytest.approx(d["claimRateAnswered"])
    assert d["claimRateMissing"] > d["claimRateAnswered"] * 1.2
    assert len(d["rows"]) == topic.CONFIG["tableRows"]
    assert sum(r["missing"] for r in d["rows"]) >= 3


def test_train_only_fill(d):
    assert d["nTrain"] + d["nTest"] == d["n"]
    assert d["trainMean"] != d["allMean"]
