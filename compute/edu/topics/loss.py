"""Loss functions lesson data: a florist forecasting how many bouquets to make each day before Valentine's Day.

Run:  python3 compute/run.py loss
Out:  data/generated/loss.json

Simulated daily bouquet sales for 40 comparable days, one of them with a large wedding order. A constant forecast
is fitted under three losses by minimising the average loss over the history:
- squared error  -> the mean;
- absolute error -> the median;
- an asymmetric (pinball / newsvendor) loss charging the lost profit of a missed sale more than the flowers wasted
  on an unsold bouquet -> the quantile at lostProfit / (lostProfit + wasteCost).
Each forecast is then scored on many fresh simulated days, by mean squared error and by the money mistakes cost.
Also: log loss for a yes/no prediction (will an order be collected?).
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {"seed": 6, "days": 40, "mean": 60, "sd": 14, "wedding": 240, "wasteCost": 8, "lostProfit": 24,
          "freshDays": 20000, "weddingChance": 0.0}


def demand(rng, n, config):
    m, sd = config["mean"], config["sd"]
    p = m / sd ** 2
    r = m * p / (1 - p)
    return rng.negative_binomial(r, p, n).astype(float)


def grid_min(x, loss, lo=0, hi=300):
    qs = np.arange(lo, hi + 1)
    vals = np.array([loss(q - x).mean() for q in qs])  # error = forecast - actual
    return int(qs[np.argmin(vals)]), qs, vals


def money(e, config):
    return np.where(e > 0, config["wasteCost"] * e, -config["lostProfit"] * e)


def build(config: dict = CONFIG) -> dict:
    rng = np.random.default_rng(config["seed"])
    hist = demand(rng, config["days"], config)
    wday = int(rng.integers(5, config["days"] - 5))
    hist[wday] = config["wedding"]

    sq, qs, sqCurve = grid_min(hist, lambda e: e ** 2)
    ab, _, abCurve = grid_min(hist, np.abs)
    asym, _, asymCurve = grid_min(hist, lambda e: money(e, config))
    ratio = config["lostProfit"] / (config["lostProfit"] + config["wasteCost"])

    fresh = demand(rng, config["freshDays"], config)
    fresh[rng.random(config["freshDays"]) < config["weddingChance"]] = config["wedding"]
    score = {}
    for name, q in [("sq", sq), ("abs", ab), ("asym", asym)]:
        e = q - fresh
        score[name] = {"forecast": q, "mse": float((e ** 2).mean()), "mae": float(np.abs(e).mean()), "cost": float(money(e, config).mean())}
    saving = round(100 * (1 - score["asym"]["cost"] / score["abs"]["cost"]))
    savingVsSq = round(100 * (1 - score["asym"]["cost"] / score["sq"]["cost"]))

    ps = np.round(np.linspace(0.01, 0.99, 99), 2)
    return {
        "history": hist.tolist(), "weddingDay": wday, "meanHist": float(hist.mean()), "medianHist": float(np.median(hist)),
        "sqForecast": sq, "absForecast": ab, "asymForecast": asym, "ratio": ratio,
        "wasteCost": config["wasteCost"], "lostProfit": config["lostProfit"],
        "curveQ": qs[30:121].tolist(), "costCurve": asymCurve[30:121].tolist(),
        "score": score, "saving": saving, "savingVsSq": savingVsSq,
        "errors": [2, 5, 20], "squares": [4, 25, 400],
        "logLoss": {"p": ps.tolist(), "loss": (-np.log(ps)).tolist(),
                    "wrong99": float(-np.log(0.01)), "wrong60": float(-np.log(0.4)), "right99": float(-np.log(0.99)), "right60": float(-np.log(0.6))},
        "config": config, "provenance": provenance(),
    }


if __name__ == "__main__":
    d = build()
    print("hist", sorted(d["history"]))
    print("mean", d["meanHist"], "median", d["medianHist"], "sq", d["sqForecast"], "abs", d["absForecast"], "asym", d["asymForecast"], "ratio", d["ratio"])
    print(d["score"], "saving", d["saving"], "vsSq", d["savingVsSq"])
    print("log", {k: round(v, 2) for k, v in d["logLoss"].items() if k != "p" and k != "loss"})
