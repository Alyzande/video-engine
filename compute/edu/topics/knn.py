"""k-nearest neighbours lesson data.

Run:  python3 compute/run.py knn
Out:  data/generated/knn.json

Synthetic songs from a streaming app: tempo (beats per minute) and energy (0 to 1), each in a
"workout" (class 0) or "chill" (class 1) playlist, with a star rating. A new song is classified by a
vote of its k nearest songs after standardising both features; in raw units tempo swamps energy, so
its nearest songs are simply the ones with the closest tempo, and the vote flips. Planted songs near
the new one make both votes clear; two "odd" songs sit deep in the other playlist's area, so k = 1
draws islands around them. Decision regions for several k are computed on a grid over the
standardised plane. The rating of the new song is predicted as the mean of its neighbours' ratings.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {
    "seed": 20261213,
    "n": 40,
    "query": [116.0, 0.70],
    "k": 5,
    "kList": [1, 3, 5, 9, 15],
    "workout": {"tempo": [145.0, 14.0], "energy": [0.78, 0.09]},
    "chill": {"tempo": [90.0, 13.0], "energy": [0.32, 0.11]},
    # Planted near the new song: close in both features (workout), or close in tempo only (chill).
    "plantedWorkout": [[124, 0.74], [109, 0.80], [128, 0.66], [121, 0.86]],
    "plantedChill": [[115, 0.30], [118, 0.22], [113, 0.41], [120, 0.36], [104, 0.62]],
    # One song in each playlist that sits in the other's area: islands at k = 1.
    "odd": {"chill": [152, 0.60], "workout": [82, 0.46]},
    "rating": [2.6, 5.0],
    "grid": [58, 34],
    # Standardised plane shown on equal axes; x is widened to the plot's shape (788 × 470 px), so the
    # shaded regions fill it.
    "zY": [-2.05, 1.8], "plotAspect": 788 / 470,
    "bigN": 5000000,
}


def standardise(X):
    mu, sd = X.mean(0), X.std(0, ddof=0)
    return (X - mu) / sd, mu, sd


def neighbours(X, q, k):
    d = np.linalg.norm(X - q, axis=1)
    order = np.argsort(d, kind="stable")
    return order[:k], d


def vote(y, idx):
    c = np.bincount(y[idx], minlength=2)
    return int(np.argmax(c)), c


def build(config: dict = CONFIG) -> dict:
    rng = np.random.default_rng(config["seed"])
    q = np.array(config["query"])
    rows, labels = [], []
    for p in config["plantedWorkout"]:
        rows.append(p); labels.append(0)
    for p in config["plantedChill"]:
        rows.append(p); labels.append(1)
    rows.append(config["odd"]["chill"]); labels.append(1)
    rows.append(config["odd"]["workout"]); labels.append(0)
    m = config["n"] - len(rows)
    # Random songs stay away from the new song (more than 14 bpm, or clearly different energy),
    # so the planted songs decide both votes.
    want = [0] * ((m + 1) // 2) + [1] * (m // 2)
    for c in want:
        spec = config["workout" if c == 0 else "chill"]
        while True:
            t = rng.normal(*spec["tempo"])
            e = rng.normal(*spec["energy"])
            if 62 <= t <= 178 and 0.05 <= e <= 0.98 and abs(t - q[0]) > 14:
                break
        rows.append([round(t), round(e, 2)]); labels.append(c)
    X = np.array(rows, dtype=float)
    y = np.array(labels)
    rating = np.round(rng.uniform(*config["rating"], len(X)), 1)

    Z, mu, sd = standardise(X)
    qz = (q - mu) / sd
    k = config["k"]
    nbStd, dStd = neighbours(Z, qz, k)
    nbRaw, dRaw = neighbours(X, q, k)
    clsStd, votesStd = vote(y, nbStd)
    clsRaw, votesRaw = vote(y, nbRaw)

    # Decision regions on a grid over the standardised plane (cell centres), one string per k.
    gx, gy = config["grid"]
    zy = config["zY"]
    half = (zy[1] - zy[0]) * config["plotAspect"] / 2
    cx = (Z[:, 0].min() + Z[:, 0].max()) / 2
    zx = [cx - half, cx + half]
    xs = zx[0] + (np.arange(gx) + 0.5) * (zx[1] - zx[0]) / gx
    ys = zy[0] + (np.arange(gy) + 0.5) * (zy[1] - zy[0]) / gy
    regions = []
    for kk in config["kList"]:
        cells = []
        for yv in ys[::-1]:  # top row first
            for xv in xs:
                idx, _ = neighbours(Z, np.array([xv, yv]), kk)
                cells.append(str(vote(y, idx)[0]))
        regions.append("".join(cells))

    # Odd songs: misclassified by their neighbours at the largest k, and their own class at k = 1.
    return {
        "provenance": provenance(),
        "config": config,
        "n": len(X), "songs": X, "playlist": y, "rating": rating,
        "query": q, "queryZ": qz, "mean": mu, "sd": sd, "z": Z,
        "k": k,
        "std": {"neighbours": nbStd, "votes": votesStd, "class": clsStd, "radius": float(dStd[nbStd[-1]])},
        "raw": {"neighbours": nbRaw, "votes": votesRaw, "class": clsRaw, "radius": float(dRaw[nbRaw[-1]]),
                "radiusZ": float(dRaw[nbRaw[-1]] / sd[0])},
        "ratingPred": float(np.round(rating[nbStd].mean(), 1)),
        "ratingNeighbours": rating[nbStd],
        "kList": config["kList"], "kBig": config["kList"][-1],
        "kIndex": list(range(len(config["kList"]))),
        "regions": regions, "grid": {"cols": gx, "rows": gy},
        "zDomain": {"x": zx, "y": zy},
        "tempoTicks": [80, 120, 160], "energyTicks": [0.2, 0.5, 0.8],
        "bigN": config["bigN"],
    }
