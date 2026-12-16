"""Correctness tests for the confusion matrix lesson data, cross-checked with scikit-learn."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest
from sklearn.metrics import accuracy_score, confusion_matrix, precision_score, recall_score

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import cm as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_matrix_matches_sklearn(d):
    yt, yp = np.asarray(d["yTrue"]), np.asarray(d["yPred"])
    M = confusion_matrix(yt, yp, labels=[0, 1, 2, 3])
    assert (M == np.asarray(d["matrix"])).all()
    assert M.sum(1).tolist() == [topic.CONFIG["counts"][c] for c in topic.CLASSES]
    assert accuracy_score(yt, yp) == pytest.approx(d["accuracy"])
    assert np.allclose(recall_score(yt, yp, average=None), d["recall"])
    assert np.allclose(precision_score(yt, yp, average=None), d["precision"])
    assert np.allclose(np.asarray(d["rowPct"]).sum(1), 1)


def test_story_numbers(d):
    M = np.asarray(d["matrix"])
    assert d["badgerAsHedgehog"] == M[1, 2] == max(M[1, j] for j in range(4) if j != 1)  # hedgehog is the badgers' commonest mistake
    assert d["badgerRecall"] == pytest.approx(M[1, 1] / M[1].sum())
    assert d["hedgehogPrecision"] == pytest.approx(M[2, 2] / M[:, 2].sum())
    assert 0.93 < d["accuracy"] < 0.97


def test_lazy_model(d):
    yt = np.asarray(d["yTrue"])
    lazy_pred = np.full_like(yt, 3)
    assert accuracy_score(yt, lazy_pred) == pytest.approx(d["lazyAccuracy"]) == pytest.approx(d["emptyShare"])
    assert (confusion_matrix(yt, lazy_pred, labels=[0, 1, 2, 3]) == np.asarray(d["lazy"])).all()
    rec = recall_score(yt, lazy_pred, average=None, labels=[0, 1, 2, 3], zero_division=0)
    assert np.allclose(rec, d["lazyRecall"])
    assert d["accuracy"] - d["lazyAccuracy"] < 0.06  # the real model is only a little more accurate


def test_tiles(d):
    t = np.asarray(d["tiles"])
    assert len(t) == 100 and np.bincount(t).tolist() == [4, 3, 3, 90]
