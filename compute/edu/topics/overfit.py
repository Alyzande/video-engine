"""Overfitting and the bias–variance trade-off lesson data.

Run:  python3 compute/run.py overfit
Out:  data/generated/overfit.json

Synthetic café days: temperature (°C) and ice-cream sales (cones), from a known curved pattern plus noise.
Polynomials of degree 1..maxDegree are fitted by least squares on 15 training days (temperature
standardised inside the fit for numerical stability) and scored by root mean squared error (RMSE) on the
training days and on 200 new validation days drawn from the same pattern, within the same temperature
range. Bias/variance: the simple and the flexible model refitted on five fresh samples of 15 days.
More data: the flexible model refitted on 150 days.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

P = np.polynomial.polynomial

CONFIG = {
    "seed": 20261222,
    "temp": [9.0, 31.0], "jitter": 0.6, "noise": 14.0,
    "truth": {"base": 25.0, "k": 0.25, "t0": 8.0},
    "nSmall": 15, "nVal": 200, "nBig": 150,
    "streams": {"train": 1, "val": 50, "samples": [101, 102, 103, 104, 105], "big": 200},
    "maxDegree": 12, "simple": 1, "high": 10,
    "centre": 20.0, "scale": 7.0,
    "grid": 241,
    "domain": {"x": [6.0, 34.0], "y": [-10.0, 210.0]},
}


def truth(t, c=CONFIG):
    tr = c["truth"]
    return tr["base"] + tr["k"] * (t - tr["t0"]) ** 2


def sample(rng, n, c=CONFIG, even=True):
    lo, hi = c["temp"]
    if even:
        t = np.linspace(lo, hi, n) + rng.uniform(-c["jitter"], c["jitter"], n)
    else:
        t = rng.uniform(lo, hi, n)
    y = truth(t, c) + rng.normal(0, c["noise"], n)
    return np.round(t, 2), np.round(y, 1)


def fit(t, y, deg, c=CONFIG):
    return P.polyfit((t - c["centre"]) / c["scale"], y, deg)


def predict(coef, t, c=CONFIG):
    return P.polyval((np.asarray(t) - c["centre"]) / c["scale"], coef)


def rmse(coef, t, y, c=CONFIG) -> float:
    return float(np.sqrt(np.mean((predict(coef, t, c) - y) ** 2)))


def build(config: dict = CONFIG) -> dict:
    c = config
    s = c["streams"]
    rng = lambda k: np.random.default_rng([c["seed"], k])
    t, y = sample(rng(s["train"]), c["nSmall"], c)
    rv = rng(s["val"])
    tv = np.round(rv.uniform(t.min(), t.max(), c["nVal"]), 2)
    yv = np.round(truth(tv, c) + rv.normal(0, c["noise"], c["nVal"]), 1)
    grid = np.linspace(t.min(), t.max(), c["grid"])

    degrees = list(range(1, c["maxDegree"] + 1))
    coefs = {d: fit(t, y, d, c) for d in degrees}
    train_err = [rmse(coefs[d], t, y, c) for d in degrees]
    val_err = [rmse(coefs[d], tv, yv, c) for d in degrees]
    best = degrees[int(np.argmin(val_err))]

    def curve(coef):
        return np.column_stack([grid, predict(coef, grid, c)])

    models = {k: {"degree": d, "curve": curve(coefs[d]), "train": train_err[d - 1], "val": val_err[d - 1]}
              for k, d in (("simple", c["simple"]), ("best", best), ("high", c["high"]))}

    # Bias and variance: refit on fresh samples of the same size.
    refits = {"simple": [], "high": []}
    for k in s["samples"]:
        ts, ys = sample(rng(k), c["nSmall"], c)
        for name, d in (("simple", c["simple"]), ("high", c["high"])):
            refits[name].append(curve(fit(ts, ys, d, c)))

    tb, yb = sample(rng(s["big"]), c["nBig"], c)
    cb = fit(tb, yb, c["high"], c)
    big = {"points": np.column_stack([tb, yb]), "curve": curve(cb), "train": rmse(cb, tb, yb, c), "val": rmse(cb, tv, yv, c)}

    return {
        "provenance": provenance(),
        "config": c,
        "train": np.column_stack([t, y]),
        "val": np.column_stack([tv, yv]),
        "valShow": np.column_stack([tv, yv])[:40],
        "truth": np.column_stack([grid, truth(grid, c)]),
        "degrees": degrees, "trainErr": train_err, "valErr": val_err, "best": best,
        "uTrain": np.column_stack([degrees, train_err]), "uVal": np.column_stack([degrees, val_err]),
        "models": models, "refits": refits, "big": big,
        "domain": c["domain"],
    }
