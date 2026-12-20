"""Sampling and the central limit theorem lesson data: how long licence applications take to process.

Run:  python3 compute/run.py sampling
Out:  data/generated/sampling.json

Simulated: a year of licence applications at a government department. Most are processed in a few days (lognormal),
about 1 in 100 are complex and take weeks to months, and a handful take about a year. Computed: the true mean; one
random sample of 50; 1,000 random samples (without replacement) of 10, 50 and 200 cases, their averages, standard
errors and 95% error bounds; a sample of ten that includes a year-long case; and an outage that delays one day's
cases together.
"""
from __future__ import annotations

import numpy as np
from scipy import stats as st

from edu.common import provenance

CONFIG = {"seed": 2, "nCases": 24000, "median": 6, "sigma": 0.7, "complexShare": 0.01, "complexDays": [20, 90],
          "yearLong": 3, "sizes": [10, 50, 200], "repeats": 1000, "showSize": 50,
          "outageCases": 300, "outageDelay": 30, "binWidth": 0.5, "binLo": 3, "binHi": 15}


def histogram(values, lo, hi, w):
    edges = np.arange(lo, hi + w / 2, w)
    counts, _ = np.histogram(values[(values >= lo) & (values < hi)], edges)
    return {"lo": lo, "hi": hi, "width": w, "counts": counts.tolist(), "above": int((values >= hi).sum())}


def build(config: dict = CONFIG) -> dict:
    rng = np.random.default_rng(config["seed"])
    n = config["nCases"]
    t = np.exp(rng.normal(np.log(config["median"]), config["sigma"], n))
    k = int(config["complexShare"] * n)
    cx = rng.choice(n, k, replace=False)
    t[cx] = rng.uniform(*config["complexDays"], k)
    rest = np.setdiff1d(np.arange(n), cx)
    yl = rng.choice(rest, config["yearLong"], replace=False)
    t[yl] = rng.uniform(340, 390, config["yearLong"])
    t = np.maximum(1, np.round(t))
    true_mean = float(t.mean())

    sample = rng.choice(t, config["showSize"], replace=False)
    sample_mean = float(sample.mean())

    means = {}
    for size in config["sizes"]:
        means[size] = np.array([rng.choice(t, size, replace=False).mean() for _ in range(config["repeats"])])
    se = {s: float(means[s].std()) for s in config["sizes"]}
    se_theory = {s: float(t.std() / np.sqrt(s)) for s in config["sizes"]}
    within95 = {s: float(np.percentile(np.abs(means[s] - true_mean), 95)) for s in config["sizes"]}

    # A sample of ten that includes a year-long case.
    ordinary = t[t < 300]
    ten = np.sort(rng.choice(ordinary, 9, replace=False)).tolist() + [float(t[yl[0]])]
    heavy_mean = float(np.mean(ten))

    # An outage: one day's cases (consecutive in the log) all delayed together.
    per_day = n // 250
    outage_mean_shift = config["outageCases"] * config["outageDelay"] / n

    lo, hi, w = config["binLo"], config["binHi"], config["binWidth"]
    popHist = histogram(t, 0, 40, 1)
    assert int((means[50] < lo).sum()) == 0 and int((means[200] < lo).sum()) == 0
    return {
        "config": config,
        "provenance": provenance(),
        "nCases": n,
        "trueMean": round(true_mean, 1),
        "trueMeanExact": true_mean,
        "medianDays": float(np.median(t)),
        "sd": float(t.std()),
        "skewPopulation": float(st.skew(t)),
        "maxDays": float(t.max()),
        "shareOver30": float((t > 30).mean()),
        "popHist": popHist,
        "sample": np.sort(sample).tolist(),
        "sampleMean": round(sample_mean, 1),
        "sizes": config["sizes"],
        "repeats": config["repeats"],
        "meansHist": {str(s): histogram(means[s], lo, hi, w) for s in config["sizes"]},
        "skewMeans": {str(s): float(st.skew(means[s])) for s in config["sizes"]},
        "se": {str(s): se[s] for s in config["sizes"]},
        "seTheory": {str(s): se_theory[s] for s in config["sizes"]},
        "within95": {str(s): within95[s] for s in config["sizes"]},
        "within200": round(within95[200], 1),
        "se50": round(se[50], 1),
        "ten": ten,
        "heavyMean": round(heavy_mean, 1),
        "perDay": per_day,
        "outageCases": config["outageCases"],
        "outageDelay": config["outageDelay"],
        "outageMeanShift": outage_mean_shift,
        "firstMeans50": means[50][:60].round(2).tolist(),
    }


if __name__ == "__main__":
    import json
    d = build()
    print(json.dumps({k: v for k, v in d.items() if k not in ("popHist", "meansHist", "sample", "firstMeans50", "provenance", "config")}, indent=1))
    for s in d["meansHist"]:
        print(s, d["meansHist"][s]["counts"], d["meansHist"][s]["above"])
    print(d["popHist"])
