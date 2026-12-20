"""Vectors, dot products and distance lesson data: an independent bookshop suggesting a next book.

Run:  python3 compute/run.py vectors
Out:  data/generated/vectors.json

Made-up books, each described by four numbers: how many chapters are fast-paced, dark or funny, and its length in
chapters. Because these are amounts, a long saga with the same mix as a short novella points the same way: far apart
in distance, but with cosine similarity close to 1. The lesson computes:
- Euclidean distance from the customer's favourite (a slow, dark mystery) to every other book; the nearest;
- the dot product, and cosine similarity, for the novella and the saga;
- what happens when length is measured in pages instead of chapters: distance then mostly measures length, and the
  nearest book changes to one that is merely a similar length;
- the same nearest-book search after standardising each feature (z-scores).
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

FEATURES = ["action", "dark", "funny", "length"]
# (title key, action chapters, dark chapters, funny chapters, length in chapters, length in pages)
BOOKS = [
    ("harbour", 2, 14, 1, 24, 312),   # the customer's favourite: a slow, dark mystery
    ("lantern", 3, 12, 2, 22, 248),   # another slow, dark mystery, shorter chapters
    ("fastlane", 16, 10, 2, 26, 290), # a thriller
    ("teacup", 4, 2, 14, 20, 236),    # a cosy comedy
    ("starlight", 3, 3, 6, 24, 316),  # a romance, almost the same number of pages as the favourite
    ("ironcoast", 12, 16, 1, 30, 402),
    ("smallhours", 1, 6, 1, 10, 128), # a short dark novella
    ("longdark", 5, 29, 6, 52, 688),  # a long dark saga with the same mix as the novella
]
CONFIG = {"target": "harbour", "novella": "smallhours", "saga": "longdark", "dims": 300, "seed": 5}


def cosine(a, b):
    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))


def nearest(X, t):
    d = np.sqrt(((X - X[t]) ** 2).sum(1))
    d[t] = np.inf
    i = int(np.argmin(d))
    return i, d


def build(config: dict = CONFIG) -> dict:
    keys = [b[0] for b in BOOKS]
    X = np.array([b[1:5] for b in BOOKS], dtype=float)
    Xp = X.copy()
    Xp[:, 3] = [b[5] for b in BOOKS]
    t, nv, sg = keys.index(config["target"]), keys.index(config["novella"]), keys.index(config["saga"])

    ni, dist = nearest(X, t)
    pi, distP = nearest(Xp, t)
    Z = (Xp - Xp.mean(0)) / Xp.std(0)
    zi, distZ = nearest(Z, t)
    # squared-difference contribution of each feature to the distance, chapters vs pages
    contrib = ((X - X[t]) ** 2)[[ni, pi]].tolist()
    contribP = ((Xp - Xp[t]) ** 2)[[ni, pi]].tolist()

    a, b = X[nv], X[sg]
    rng = np.random.default_rng(config["seed"])
    return {
        "features": FEATURES,
        "books": [{"key": k, "v": X[i].tolist(), "pages": float(Xp[i, 3])} for i, k in enumerate(keys)],
        "target": t, "nearest": ni, "nearKey": keys[ni], "nearDist": float(dist[ni]),
        "distances": [float(x) if np.isfinite(x) else None for x in dist],
        "cosToTarget": [cosine(X[t], X[i]) for i in range(len(keys))],
        "novella": nv, "saga": sg, "farDist": float(np.linalg.norm(a - b)), "cosine": cosine(a, b), "cosK": int(round(cosine(a, b) * 1000)),
        "dot": float(a @ b), "normA": float(np.linalg.norm(a)), "normB": float(np.linalg.norm(b)),
        "pagesNearest": pi, "pagesKey": keys[pi], "pagesDist": float(distP[pi]),
        "contrib": contrib, "contribPages": contribP,
        "scaledNearest": zi, "scaledKey": keys[zi],
        "dotDemo": {"same": [[3, 1], [2, 1.5]], "right": [[3, 1], [-1, 3]], "opposite": [[3, 1], [-2.5, -1]]},
        "many": rng.normal(0, 1, (3, config["dims"])).round(3).tolist(),
        "config": config, "provenance": provenance(),
    }


if __name__ == "__main__":
    d = build()
    print("nearest", d["nearKey"], round(d["nearDist"], 2), "pages nearest", d["pagesKey"], round(d["pagesDist"], 1), "scaled", d["scaledKey"])
    print("dists", [None if x is None else round(x, 1) for x in d["distances"]])
    print("cos to target", [round(x, 3) for x in d["cosToTarget"]])
    print("novella/saga dist", round(d["farDist"], 1), "cos", round(d["cosine"], 3), "dot", d["dot"])
    print("contrib", d["contrib"], d["contribPages"])
