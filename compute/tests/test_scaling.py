"""Correctness tests for the feature scaling lesson data."""
from __future__ import annotations

import json
import sys
from pathlib import Path

import numpy as np
import pytest
from sklearn.neighbors import NearestNeighbors
from sklearn.preprocessing import MinMaxScaler, StandardScaler

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.topics import scaling as topic  # noqa: E402


@pytest.fixture(scope="module")
def d():
    return topic.build()


def nn(X, i):
    m = NearestNeighbors(n_neighbors=2).fit(X)
    _, idx = m.kneighbors(X[i : i + 1])
    return int(idx[0][1])


def test_cars_plausible(d):
    X = np.asarray(d["cars"])
    assert len(X) == d["n"] == topic.CONFIG["n"]
    assert (X[:, 1] >= 1.0).all() and (X[:, 0] / X[:, 1] <= topic.CONFIG["maxMilesPerYear"] * 1.05).all()  # ages are rounded to 0.1 year
    lo, hi = d["domain"]["x"], d["domain"]["y"]
    assert lo[0] <= X[:, 0].min() and X[:, 0].max() <= lo[1] and hi[0] <= X[:, 1].min() and X[:, 1].max() <= hi[1]


def test_neighbour_changes(d):
    X = np.asarray(d["cars"])
    assert nn(X, d["target"]) == d["candA"] == d["rawNearest"]
    Z = StandardScaler().fit_transform(X)
    assert np.allclose(Z, d["z"])
    assert nn(Z, d["target"]) == d["candB"] == d["stdNearest"]
    zd = d["zDomain"]
    assert (np.abs(Z) < zd["x"][1]).all()


def test_gradient_descent(d):
    u, s = d["gd"]["unscaled"], d["gd"]["scaled"]
    assert u["steps"] > 10 * s["steps"]
    assert u["condition"] > 10 * s["condition"]
    for g in (u, s):
        path = np.asarray(g["path"])
        assert np.allclose(path[0], 0)
        # the path gets closer to the minimum overall
        dist = np.linalg.norm(path - np.asarray(g["centre"]), axis=1)
        assert dist[-1] < dist[0]
    X = np.asarray(d["cars"])
    F = np.column_stack([X[:, 0] / 1000, X[:, 1]])
    w = np.linalg.lstsq(np.column_stack([np.ones(len(F)), F]), np.asarray(d["price"]), rcond=None)[0]
    assert np.allclose(u["centre"], w[1:])


def test_minmax(d):
    X = np.asarray(d["cars"])
    mm = d["minmax"]
    assert np.allclose(mm["without"], MinMaxScaler().fit_transform(X[:, :1]).ravel())
    withTaxi = np.append(X[:, 0], topic.CONFIG["taxi"])[:, None]
    assert np.allclose(mm["with"], MinMaxScaler().fit_transform(withTaxi).ravel()[:-1])
    assert mm["spreadWith"] < 0.35


def test_file_current(d):
    saved = json.loads((ROOT / "data" / "generated" / "scaling.json").read_text())
    assert saved["config"] == json.loads(json.dumps(topic.CONFIG))
