"""Regression metrics lesson data: MAE, RMSE, MAPE and R².

Run:  python3 compute/run.py regmetrics
Out:  data/generated/regmetrics.json

Simulated removals firm: `n` past house moves with the actual hours each took, and two models'
predictions for them.
- Model A: steady errors that grow with the size of the job, and it tends to underestimate the biggest
  moves (a bias that grows past `biasFrom` hours).
- Model B: usually closer, but on a few jobs (`missShare`) the move overran by several hours that the
  model did not foresee.
- Baseline: always predict the average job length (the mean of the actual hours, as R² uses).

Errors are actual minus predicted (positive = the job overran the estimate); MAE and RMSE are reported in
minutes. Definitions:
  MAE  = mean |e|            RMSE = sqrt(mean e²)
  MAPE = mean |e| / actual   R²   = 1 - sum e² / sum (actual - mean)²
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {
    "seed": 5,
    "n": 120,
    "aNoise": 0.11,  # sd as a share of the job's hours
    "aFloor": 0.3,
    "biasFrom": 9.0,
    "biasSlope": 0.5,  # hours of underestimate per hour past biasFrom
    "bNoise": 0.3,
    "missShare": 0.06,
    "missLo": 3.0,
    "missHi": 6.0,
}


def metrics(actual: np.ndarray, pred: np.ndarray) -> dict:
    e = actual - pred
    return {
        "mean": float(np.mean(e)),
        "mae": float(np.mean(np.abs(e))),
        "rmse": float(np.sqrt(np.mean(e ** 2))),
        "mape": float(np.mean(np.abs(e) / actual)),
        "r2": float(1 - np.sum(e ** 2) / np.sum((actual - actual.mean()) ** 2)),
    }


def simulate(config: dict = CONFIG):
    r = np.random.default_rng(config["seed"])
    n = config["n"]
    actual = np.clip(r.lognormal(np.log(5.5), 0.45, n), 1.5, 15.0)
    a_true = actual
    bias = np.where(a_true > config["biasFrom"], config["biasSlope"] * (a_true - config["biasFrom"]), 0.0)
    predA = actual - bias + r.normal(0, config["aNoise"] * actual + config["aFloor"], n) * 0.8
    predB = actual + r.normal(0, config["bNoise"], n)
    miss = r.random(n) < config["missShare"]
    predB = np.where(miss, actual - r.uniform(config["missLo"], config["missHi"], n), predB)
    predA = np.clip(predA, 0.5, None)
    predB = np.clip(predB, 0.5, None)
    return actual, predA, predB, miss


def build(config: dict = CONFIG) -> dict:
    actual, predA, predB, miss = simulate(config)
    mA, mB = metrics(actual, predA), metrics(actual, predB)
    base = metrics(actual, np.full_like(actual, actual.mean()))
    eA = actual - predA
    big = actual > config["biasFrom"]
    # an example job card: the job closest to 8 hours
    ex = int(np.argmin(np.abs(actual - 8.0)))
    # a small job that shows MAPE's weighting: the smallest job with an error near an hour (model A)
    small = sorted(range(len(actual)), key=lambda i: (abs(abs(eA[i]) - 1.0) > 0.35, actual[i]))[0]
    r1 = lambda v: round(float(v), 1)
    r2 = lambda v: round(float(v), 2)
    return {
        "provenance": provenance(),
        "config": config,
        "n": config["n"],
        "actual": [r2(v) for v in actual],
        "predA": [r2(v) for v in predA],
        "predB": [r2(v) for v in predB],
        "missB": [int(i) for i in np.flatnonzero(miss)],
        "nMissB": int(miss.sum()),
        "a": {k: round(v, 3) for k, v in mA.items()},
        "b": {k: round(v, 3) for k, v in mB.items()},
        "base": {k: round(v, 3) for k, v in base.items()},
        "meanActual": r1(actual.mean()),
        "maeA": round(60 * mA["mae"]), "maeB": round(60 * mB["mae"]),
        "rmseA": round(60 * mA["rmse"]), "rmseB": round(60 * mB["rmse"]),
        "mapeA": round(mA["mape"], 3), "mapeB": round(mB["mape"], 3),
        "r2A": r2(mA["r2"]), "r2B": r2(mB["r2"]),
        "maeBase": round(60 * base["mae"]), "rmseBase": round(60 * base["rmse"]), "mapeBase": round(base["mape"], 3),
        "meanErrA": r2(mA["mean"]), "meanErrMinA": round(60 * mA["mean"]),
        "example": {"i": ex, "actual": r1(actual[ex]), "predA": r1(predA[ex])},
        "smallJob": {"i": int(small), "actual": r1(actual[small]), "err": r1(eA[small]), "pct": round(float(abs(eA[small]) / actual[small]), 3)},
        "bigUnder": {"n": int(big.sum()), "under": int((eA[big] > 0).sum()), "meanErr": r1(eA[big].mean()), "meanErrMin": round(60 * float(eA[big].mean()))},
    }
