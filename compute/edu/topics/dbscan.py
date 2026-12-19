"""DBSCAN lesson data: pothole report hotspots on a county map.

Run:  python3 compute/run.py dbscan
Out:  data/generated/dbscan.json

Simulated reports for one season, in metres on a 30 km x 22 km map. Roads are polylines. Reports are:
- hotspots: a stretch of road (`len` metres) with many reports, scattered a little along and across it;
- a town: several short busy streets close together;
- a quiet lane: a few reports spread thinly along a rural lane (a real but sparse problem);
- one-offs: single reports anywhere on the road network.

DBSCAN (scikit-learn) with radius `eps` metres. The script's "at least k others within the radius" is
scikit-learn's min_samples = k + 1 (it counts the point itself). Labels -1 are noise. Core points are
those with enough neighbours; others in a cluster are edge points.
K-means (k = the number of DBSCAN clusters) is fitted to the same points for comparison.
The k-distance plot: each report's distance to its k-th nearest other report, sorted.
"""
from __future__ import annotations

import numpy as np
from sklearn.cluster import DBSCAN, KMeans
from sklearn.neighbors import NearestNeighbors

from edu.common import provenance

CONFIG = {
    "seed": 2,
    "eps": 250,
    "minOthers": 5,
    "epsSmall": 50,
    "epsBig": 2000,
    "epsWide": 600,
    "oneOffs": 170,
    "jitterAcross": 25,
}

W, H = 30000, 22000
# roads, as polylines in km
ROADS = {
    "a1": [(0.5, 3), (8, 7), (15, 9), (22, 14), (29.5, 20)],
    "a2": [(2, 21), (6, 16), (9, 13), (14, 8), (17, 1)],
    "b1": [(15, 9), (16, 14), (14, 19), (13, 21.5)],
    "b2": [(22, 14), (26, 9), (29, 5)],
    "b3": [(0.5, 12), (5, 11.5), (9, 13)],
    "lane": [(21, 21), (23, 18.5), (25.5, 17.5)],
    "t1": [(7.6, 12.0), (10.4, 12.0)],
    "t2": [(7.6, 13.6), (10.4, 13.6)],
    "t3": [(8.2, 11.2), (8.2, 14.4)],
    "t4": [(9.8, 11.2), (9.8, 14.4)],
}
# hotspots: (road, position along the road 0..1, stretch length m, reports)
HOTSPOTS = [
    ("a1", 0.18, 1600, 46), ("a1", 0.62, 2400, 62), ("a2", 0.80, 1200, 34), ("b1", 0.45, 1500, 38),
    ("b2", 0.55, 1800, 41), ("b3", 0.30, 1000, 28), ("a1", 0.90, 900, 24),
]
TOWN = [("t1", 0.30, 500, 22), ("t1", 0.78, 450, 20), ("t3", 0.5, 400, 18), ("t4", 0.35, 450, 20), ("t2", 0.6, 500, 22)]
LANE = ("lane", 0.5, 3400, 11)


def _poly(name: str) -> np.ndarray:
    return np.array(ROADS[name], float) * 1000


def _point_on(poly: np.ndarray, s: np.ndarray):
    """Points at distance s (m) along a polyline, with the unit direction there."""
    seg = np.diff(poly, axis=0)
    L = np.linalg.norm(seg, axis=1)
    cum = np.r_[0, np.cumsum(L)]
    s = np.clip(s, 0, cum[-1] - 1e-6)
    k = np.searchsorted(cum, s, side="right") - 1
    u = seg[k] / L[k][:, None]
    return poly[k] + u * (s - cum[k])[:, None], u


def _stretch(r, road, pos, length, n, across):
    poly = _poly(road)
    total = np.linalg.norm(np.diff(poly, axis=0), axis=1).sum()
    s = pos * total + r.uniform(-length / 2, length / 2, n)
    p, u = _point_on(poly, s)
    normal = np.c_[-u[:, 1], u[:, 0]]
    return p + normal * r.normal(0, across, n)[:, None]


def simulate(config: dict = CONFIG):
    r = np.random.default_rng(config["seed"])
    pts, kind = [], []
    for road, pos, length, n in HOTSPOTS:
        pts.append(_stretch(r, road, pos, length, n, config["jitterAcross"])); kind += ["hotspot"] * n
    for road, pos, length, n in TOWN:
        pts.append(_stretch(r, road, pos, length, n, config["jitterAcross"])); kind += ["town"] * n
    road, pos, length, n = LANE
    pts.append(_stretch(r, road, pos, length, n, config["jitterAcross"])); kind += ["lane"] * n
    # one-offs spread along all roads in proportion to length
    names = list(ROADS)
    lens = np.array([np.linalg.norm(np.diff(_poly(k), axis=0), axis=1).sum() for k in names])
    pick = r.choice(len(names), config["oneOffs"], p=lens / lens.sum())
    for k in range(len(names)):
        m = int((pick == k).sum())
        if m:
            pts.append(_stretch(r, names[k], 0.5, lens[k], m, config["jitterAcross"] * 2)); kind += ["oneoff"] * m
    X = np.vstack(pts)
    return X, np.array(kind)


def run_dbscan(X, eps, min_others):
    db = DBSCAN(eps=eps, min_samples=min_others + 1).fit(X)
    core = np.zeros(len(X), bool)
    core[db.core_sample_indices_] = True
    return db.labels_, core


def relabel_by_size(labels):
    """Clusters numbered 0, 1, ... from largest to smallest; noise stays -1."""
    ids = [c for c in set(labels.tolist()) if c >= 0]
    order = sorted(ids, key=lambda c: -(labels == c).sum())
    m = {c: i for i, c in enumerate(order)}
    return np.array([m.get(c, -1) for c in labels])


def build(config: dict = CONFIG) -> dict:
    X, kind = simulate(config)
    n = len(X)
    k = config["minOthers"]
    labels, core = run_dbscan(X, config["eps"], k)
    labels = relabel_by_size(labels)
    nClusters = int(labels.max() + 1)
    sizes = [int((labels == c).sum()) for c in range(nClusters)]
    small, _ = run_dbscan(X, config["epsSmall"], k)
    big, _ = run_dbscan(X, config["epsBig"], k)
    wide, _ = run_dbscan(X, config["epsWide"], k)
    wide = relabel_by_size(wide)
    km = KMeans(n_clusters=nClusters, n_init=10, random_state=config["seed"]).fit(X)
    dist, _ = NearestNeighbors(n_neighbors=k + 1).fit(X).kneighbors(X)
    kdist = np.sort(dist[:, k])
    lane = kind == "lane"
    town = kind == "town"
    # an example core point: a point in the biggest cluster with many neighbours
    nb = NearestNeighbors(radius=config["eps"]).fit(X).radius_neighbors(X, return_distance=False)
    counts = np.array([len(v) - 1 for v in nb])
    big_idx = np.flatnonzero((labels == 0) & core)
    ex = int(big_idx[np.argmin(np.abs(counts[big_idx] - (k + 3)))])
    # an edge point and a noise point for the explainer
    edge_idx = np.flatnonzero((labels >= 0) & ~core)
    noise_idx = np.flatnonzero(labels == -1)
    # links between core points within the radius (for drawing clusters growing), nearest few per point
    links = []
    for i in np.flatnonzero(core):
        js = [j for j in nb[i] if j > i and core[j]]
        js = sorted(js, key=lambda j: np.hypot(*(X[i] - X[j])))[:3]
        links += [[int(i), int(j)] for j in js]
    bigFrac = float(np.bincount(big[big >= 0]).max() / n) if big.max() >= 0 else 0.0
    r2 = lambda v: [round(float(a), 0) for a in v]
    return {
        "provenance": provenance(),
        "config": config,
        "width": W, "height": H,
        "roads": {k2: (np.array(v) * 1000).tolist() for k2, v in ROADS.items()},
        "x": r2(X[:, 0]), "y": r2(X[:, 1]),
        "kind": kind.tolist(),
        "nReports": n,
        "labels": labels.tolist(),
        "core": core.astype(int).tolist(),
        "nClusters": nClusters,
        "sizes": sizes,
        "bigSize": sizes[0],
        "noise": int((labels == -1).sum()),
        "noisePct": round(float((labels == -1).mean()), 3),
        "kmeans": km.labels_.tolist(),
        "small": {"labels": small.tolist(), "nClusters": int(small.max() + 1), "noisePct": round(float((small == -1).mean()), 3)},
        "big": {"labels": relabel_by_size(big).tolist(), "nClusters": int(big.max() + 1), "noisePct": round(float((big == -1).mean()), 3), "largestPct": round(bigFrac, 3)},
        "wide": {"labels": wide.tolist(), "nClusters": int(wide.max() + 1), "noisePct": round(float((wide == -1).mean()), 3),
                 "laneFound": bool(np.mean(wide[lane] >= 0) > 0.6),
                 "townClusters": int(len(set(wide[town].tolist()) - {-1}))},
        "lane": {"noiseShare": round(float(np.mean(labels[lane] == -1)), 3), "n": int(lane.sum())},
        "townClusters": int(len(set(labels[town].tolist()) - {-1})),
        "links": links,
        "kdist": [round(float(v), 0) for v in kdist],
        "example": {"i": ex, "neighbours": int(counts[ex]), "edge": int(edge_idx[0]) if len(edge_idx) else -1,
                    "noise": int(noise_idx[0]) if len(noise_idx) else -1},
    }
