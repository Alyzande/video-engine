"""Correctness tests for the k-nearest neighbours lesson data, cross-checked with scikit-learn."""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
import pytest
from sklearn.neighbors import KNeighborsClassifier, KNeighborsRegressor
from sklearn.preprocessing import StandardScaler

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import knn as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def test_songs_plausible(d):
    X = np.asarray(d["songs"])
    assert len(X) == d["n"] == topic.CONFIG["n"]
    assert (X[:, 0] >= 60).all() and (X[:, 0] <= 180).all()
    assert (X[:, 1] > 0).all() and (X[:, 1] < 1).all()
    y = np.asarray(d["playlist"])
    assert abs(int((y == 0).sum()) - int((y == 1).sum())) <= 1


def test_votes_match_sklearn(d):
    X, y, q = np.asarray(d["songs"]), np.asarray(d["playlist"]), np.asarray(d["query"])[None, :]
    k = d["k"]
    sc = StandardScaler().fit(X)
    std = KNeighborsClassifier(n_neighbors=k).fit(sc.transform(X), y)
    raw = KNeighborsClassifier(n_neighbors=k).fit(X, y)
    assert set(std.kneighbors(sc.transform(q))[1][0]) == set(d["std"]["neighbours"])
    assert set(raw.kneighbors(q)[1][0]) == set(d["raw"]["neighbours"])
    assert std.predict(sc.transform(q))[0] == d["std"]["class"] == 0  # workout
    assert raw.predict(q)[0] == d["raw"]["class"] == 1  # chill: the vote flips without scaling
    assert list(d["std"]["votes"]) == [4, 1] and list(d["raw"]["votes"]) == [1, 4]


def test_rating_prediction(d):
    X, q = np.asarray(d["songs"]), np.asarray(d["query"])[None, :]
    sc = StandardScaler().fit(X)
    reg = KNeighborsRegressor(n_neighbors=d["k"]).fit(sc.transform(X), d["rating"])
    assert round(float(reg.predict(sc.transform(q))[0]), 1) == pytest.approx(d["ratingPred"])


def test_regions_match_sklearn(d):
    Z, y = np.asarray(d["z"]), np.asarray(d["playlist"])
    gx, gy = d["grid"]["cols"], d["grid"]["rows"]
    zx, zy = d["zDomain"]["x"], d["zDomain"]["y"]
    xs = zx[0] + (np.arange(gx) + 0.5) * (zx[1] - zx[0]) / gx
    ys = (zy[0] + (np.arange(gy) + 0.5) * (zy[1] - zy[0]) / gy)[::-1]
    G = np.array([[x, yv] for yv in ys for x in xs])
    for k, r in zip(d["kList"], d["regions"]):
        pred = KNeighborsClassifier(n_neighbors=k).fit(Z, y).predict(G)
        assert "".join(map(str, pred)) == r


def test_k1_islands_and_smoothing(d):
    """k = 1 keeps the odd songs' own playlist around them; the largest k doesn't."""
    Z, y = np.asarray(d["z"]), np.asarray(d["playlist"])
    odd = [len(topic.CONFIG["plantedWorkout"]) + len(topic.CONFIG["plantedChill"]) + i for i in (0, 1)]
    big = KNeighborsClassifier(n_neighbors=d["kBig"]).fit(Z, y)
    one = KNeighborsClassifier(n_neighbors=1).fit(Z, y)
    for i in odd:
        assert one.predict(Z[i : i + 1])[0] == y[i]
        assert big.predict(Z[i : i + 1])[0] != y[i]
    # Fewer border cells as k grows from 1 to the largest k.
    gx = d["grid"]["cols"]

    def border(r):
        a = np.array(list(r), dtype=int).reshape(-1, gx)
        return int((a[:, 1:] != a[:, :-1]).sum() + (a[1:] != a[:-1]).sum())

    assert border(d["regions"][-1]) < border(d["regions"][0])
