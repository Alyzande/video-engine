"""Probability and Bayes' theorem lesson data: a quality camera on a chocolate production line.

Run:  python3 compute/run.py bayes
Out:  data/generated/bayes.json

Made-up rates: 1 bar in 200 is faulty; the camera flags 96% of faulty bars and wrongly flags 4% of good ones.
Counts are the expected numbers out of 10,000 bars (all whole numbers with these rates). The lesson computes
P(faulty | flagged) by counting and by Bayes' theorem, the update after a second independent check, and the result
when faults are 1 in 10,000. A simulated run of a million bars checks the counting.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {"seed": 2, "perBars": 200, "sensitivity": 0.96, "falseRate": 0.04, "bars": 10000, "rarePerBars": 10000, "simBars": 1_000_000}


def posterior(prior, sens, fpr):
    return sens * prior / (sens * prior + fpr * (1 - prior))


def build(config: dict = CONFIG) -> dict:
    n, prior, sens, fpr = config["bars"], 1 / config["perBars"], config["sensitivity"], config["falseRate"]
    nFaulty = round(n * prior)
    nCaught = round(nFaulty * sens)
    nGood = n - nFaulty
    nFalse = round(nGood * fpr)
    nFlagged = nCaught + nFalse
    pFlag = sens * prior + fpr * (1 - prior)
    post = posterior(prior, sens, fpr)
    post2 = posterior(post, sens, fpr)
    rare = 1 / config["rarePerBars"]
    postRare = posterior(rare, sens, fpr)

    rng = np.random.default_rng(config["seed"])
    m = config["simBars"]
    faulty = rng.random(m) < prior
    flagged = np.where(faulty, rng.random(m) < sens, rng.random(m) < fpr)
    simPost = float(faulty[flagged].mean())

    return {
        "prior": prior, "perBars": config["perBars"], "sensitivity": sens, "falseRate": fpr,
        "sensPct": round(sens * 100), "falsePct": round(fpr * 100),
        "bars": n, "nFaulty": nFaulty, "nCaught": nCaught, "nMissed": nFaulty - nCaught, "nGood": nGood, "nFalse": nFalse, "nFlagged": nFlagged,
        "pFlag": pFlag, "posterior": post, "posteriorPct": round(post * 100), "posterior2": post2, "posterior2Pct": round(post2 * 100),
        "rare": rare, "rarePerBars": config["rarePerBars"], "posteriorRare": postRare, "rareOneIn": round(1 / postRare),
        "simPosterior": simPost, "config": config, "provenance": provenance(),
    }


if __name__ == "__main__":
    d = build()
    print({k: v for k, v in d.items() if k not in ("config", "provenance")})
