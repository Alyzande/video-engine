"""Mean, median and spread lesson data: house prices in a market town, plus real England and Wales figures.

Run:  python3 compute/run.py meanmedian
Out:  data/generated/meanmedian.json

The market town is simulated: a year of sales, mostly ordinary homes (lognormal prices), a few larger homes and one
country house. A second town has the same median but a tighter spread. Computed: mean, median, range, quartiles,
standard deviation.

The national figures are real: HM Land Registry Price Paid Data, England and Wales, 2025, standard residential sales
(see compute/sources/landregistry_mean_median.py). Contains HM Land Registry data © Crown copyright and database
right 2026, Open Government Licence v3.0.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {"seed": 5, "n": 180, "median": 255000, "sigma": 0.33, "bigHomes": 6, "countryHouse": 2350000, "tightSigma": 0.12}
REAL = {"source": "HM Land Registry Price Paid Data, England and Wales, 2025, standard residential sales (category A; D/S/T/F)",
        "downloaded": "2026-12-20", "n": 831521, "mean": 373075.1552396151, "median": 299999.0, "shareBelowMean": 0.6505884998695163,
        "licence": "Contains HM Land Registry data © Crown copyright and database right 2026. Open Government Licence v3.0."}


def r500(x):
    return np.round(np.asarray(x) / 500) * 500


def stats(p):
    q1, med, q3 = np.percentile(p, [25, 50, 75])
    return {"mean": float(p.mean()), "median": float(med), "q1": float(q1), "q3": float(q3), "min": float(p.min()), "max": float(p.max()),
            "range": float(p.max() - p.min()), "sd": float(p.std())}


def build(config: dict = CONFIG) -> dict:
    rng = np.random.default_rng(config["seed"])
    n_ord = config["n"] - config["bigHomes"] - 1
    ordinary = r500(np.exp(rng.normal(np.log(config["median"]), config["sigma"], n_ord)))
    big = r500(rng.uniform(600000, 950000, config["bigHomes"]))
    prices = np.sort(np.concatenate([ordinary, big, [config["countryHouse"]]]))
    s = stats(prices)
    tight = np.exp(rng.normal(0, config["tightSigma"], config["n"]))
    tight = r500(tight / np.median(tight) * s["median"])
    t = stats(tight)
    k = lambda v: int(round(v / 1000) * 1000)
    return {
        "prices": prices.tolist(), "tight": np.sort(tight).tolist(), "nSales": int(len(prices)),
        "stats": s, "tightStats": t, "bigSale": int(config["countryHouse"]),
        "mean": k(s["mean"]), "median": k(s["median"]), "gap": k(s["mean"]) - k(s["median"]),
        "range": k(s["range"]), "q1": k(s["q1"]), "q3": k(s["q3"]), "sd": k(s["sd"]),
        "shareBelowMean": float((prices < s["mean"]).mean()),
        "real": REAL, "realMean": k(REAL["mean"]), "realMedian": k(REAL["median"]),
        "config": config, "provenance": provenance(),
    }


if __name__ == "__main__":
    d = build()
    print({k: d[k] for k in ["nSales", "mean", "median", "gap", "range", "q1", "q3", "sd", "shareBelowMean", "realMean", "realMedian"]})
    print("tight", {k: round(v) for k, v in d["tightStats"].items()})
