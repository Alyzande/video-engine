"""Normal distribution lesson data.

Run:  python3 compute/run.py normal
Out:  data/generated/normal.json

Simulated loaf weights at a bakery. Each loaf's weight is the target plus the sum of many small,
independent nudges (dough, proving, bake time, humidity...), each drawn uniformly. Nothing here is
drawn from a normal distribution: the bell shape comes from adding the nudges up.

The normal curve shown is the one with the data's own mean and standard deviation. The 68-95-99.7
shares are counted in the data. The share of loaves under the limit "today" is counted in the data;
the share after raising the target is read off the fitted normal curve shifted to the new mean.

The counter-wait example (scene 6) is drawn from a log-normal distribution: a long right tail that a
normal curve fitted to the same mean and standard deviation underestimates.
"""
from __future__ import annotations

import numpy as np
from scipy import stats

from edu.common import provenance

CONFIG = {
    "seed": 20270113,
    "n": 1000,
    "target": 800,
    "nudges": 20,
    "nudgeSize": 3.0,       # each nudge uniform in [-3, 3] g
    "binWidth": 2,
    "range": [770, 830],
    "limit": 790,
    "newMean": 810,
    "walks": 40,            # random walks shown in scene 2
    "waits": {"n": 1000, "median": 3.0, "sigma": 0.6, "over": 10, "binWidth": 0.5, "range": [0, 14]},
}


def _hist(x, lo, hi, width):
    edges = np.arange(lo, hi + width / 2, width)
    counts, _ = np.histogram(x, bins=edges)
    return [float(e) for e in edges], [int(c) for c in counts]


def build(config: dict = CONFIG) -> dict:
    rng = np.random.default_rng(config["seed"])
    n, k, a = config["n"], config["nudges"], config["nudgeSize"]
    nudges = rng.uniform(-a, a, (n, k))
    w = np.round(config["target"] + nudges.sum(axis=1), 1)
    mean, sd = float(w.mean()), float(w.std(ddof=1))
    edges, counts = _hist(w, *config["range"], config["binWidth"])

    within = [float(np.mean(np.abs(w - mean) <= j * sd)) for j in (1, 2, 3)]
    limit, newMean = config["limit"], config["newMean"]
    shareUnder = float(np.mean(w < limit))
    shareUnderCurve = float(stats.norm.cdf(limit, mean, sd))
    newShareUnder = float(stats.norm.cdf(limit, newMean, sd))

    # Random walks: the first few loaves, nudge by nudge.
    walks = [[float(v) for v in config["target"] + np.concatenate([[0], np.cumsum(nudges[i])])] for i in range(config["walks"])]

    # Theory: the sum of k uniform(-a, a) nudges has sd = a * sqrt(k / 3).
    sdTheory = float(a * np.sqrt(k / 3))

    wc = config["waits"]
    waits = rng.lognormal(np.log(wc["median"]), wc["sigma"], wc["n"])
    wm, ws = float(waits.mean()), float(waits.std(ddof=1))
    wedges, wcounts = _hist(np.clip(waits, None, wc["range"][1] - 1e-9), *wc["range"], wc["binWidth"])
    overData = float(np.mean(waits > wc["over"]))
    overCurve = float(1 - stats.norm.cdf(wc["over"], wm, ws))
    belowZeroCurve = float(stats.norm.cdf(0, wm, ws))

    return {
        "provenance": provenance(),
        "config": config,
        "n": n, "target": config["target"],
        "mean": mean, "sd": sd, "sdTheory": sdTheory,
        "hist": {"edges": edges, "counts": counts, "binWidth": config["binWidth"]},
        "weights": [float(v) for v in w],
        "within1": within[0], "within2": within[1], "within3": within[2],
        "limit": limit, "newMean": newMean,
        "shareUnder": shareUnder, "shareUnderCurve": shareUnderCurve, "newShareUnder": newShareUnder,
        "walks": walks, "nudges": k,
        "waits": {"edges": wedges, "counts": wcounts, "mean": wm, "sd": ws, "over": wc["over"],
                  "overData": overData, "overCurve": overCurve, "belowZeroCurve": belowZeroCurve,
                  "skew": float(stats.skew(waits))},
        "ksPvalue": float(stats.kstest((w - mean) / sd, "norm").pvalue),
    }
