"""Confidence intervals lesson data: a theatre's survey of audience spending on the night.

Run:  python3 compute/run.py confint
Out:  data/generated/confint.json

A made-up season's audience (evening and matinee performances). Each person's spend on the night beyond their
ticket (drinks, programmes, ice creams) is skewed: many spend nothing, a few spend a lot. Matinee audiences
spend less. Because the whole audience is simulated, the true average is known, so the lesson can show:
one survey of 40 people and its 95% t-interval; three more surveys; 100 repeated surveys and how many of their
intervals contain the true average; typical interval widths for 10, 40, 160 and 640 people; the spread of
individual spending; and a larger survey of matinee audiences only, whose narrow interval misses.
"""
from __future__ import annotations

import numpy as np
from scipy import stats

from edu.common import provenance

CONFIG = {"seed": 13, "audience": 24000, "matineeShare": 0.3, "n": 40, "repeats": 100, "sizes": [10, 40, 160, 640],
          "biasedN": 400, "conf": 0.95}


def population(config):
    rng = np.random.default_rng(config["seed"])
    N = config["audience"]
    matinee = rng.random(N) < config["matineeShare"]
    buys = rng.random(N) < np.where(matinee, 0.55, 0.75)
    spend = np.where(buys, np.exp(rng.normal(np.where(matinee, 1.45, 2.05), 0.6, N)), 0.0)
    spend = np.round(spend * 2) / 2  # to the nearest 50p
    return spend, matinee, rng


def interval(x, conf):
    n = len(x)
    m, s = float(np.mean(x)), float(np.std(x, ddof=1))
    se = s / np.sqrt(n)
    t = float(stats.t.ppf(0.5 + conf / 2, n - 1))
    return {"n": n, "mean": m, "sd": s, "se": se, "t": t, "lo": m - t * se, "hi": m + t * se}


def build(config: dict = CONFIG) -> dict:
    spend, matinee, rng = population(config)
    true = float(spend.mean())
    sd = float(spend.std())
    n = config["n"]
    first = rng.choice(len(spend), n, replace=False)
    sample = spend[first]
    ci = interval(sample, config["conf"])
    more = [float(spend[rng.choice(len(spend), n, replace=False)].mean()) for _ in range(3)]
    reps = []
    for _ in range(config["repeats"]):
        r = interval(spend[rng.choice(len(spend), n, replace=False)], config["conf"])
        reps.append({"mean": r["mean"], "lo": r["lo"], "hi": r["hi"], "covers": bool(r["lo"] <= true <= r["hi"])})
    widths = [{"n": k, "width": float(2 * stats.t.ppf(0.5 + config["conf"] / 2, k - 1) * sd / np.sqrt(k))} for k in config["sizes"]]
    mi = np.flatnonzero(matinee)
    biased = interval(spend[rng.choice(mi, config["biasedN"], replace=False)], config["conf"])
    return {
        "trueMean": true, "popSd": sd, "audience": len(spend), "sample": sorted(sample.tolist()), "ci": ci,
        "more": more, "repeats": reps, "nCover": int(sum(r["covers"] for r in reps)),
        "widths": widths, "maxSpend": float(sample.max()), "zeroShare": float((sample == 0).mean()),
        "biased": biased, "biasedMisses": bool(not (biased["lo"] <= true <= biased["hi"])),
        # flat values for narration
        "sampleMean": ci["mean"], "lo": ci["lo"], "hi": ci["hi"], "m2": more[0], "m3": more[1], "m4": more[2],
        "wide": widths[0]["width"], "narrowPence": int(round(widths[-1]["width"] * 100)),
        "config": config, "provenance": provenance(),
    }


if __name__ == "__main__":
    d = build()
    print("true", d["trueMean"], "sd", d["popSd"])
    print("ci", d["ci"])
    print("more", d["more"], "cover", d["nCover"])
    print("widths", d["widths"])
    print("max", d["maxSpend"], "zero", d["zeroShare"])
    print("biased", d["biased"], d["biasedMisses"])
