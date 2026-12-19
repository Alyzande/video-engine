"""Outliers lesson data: used-bike listings on a second-hand marketplace.

Run:  python3 compute/run.py outliers
Out:  data/generated/outliers.json

Made-up listings: price falls with the bike's age, with natural spread. Planted among them are mistakes
(a £15,000 typo for £150, a price entered in pence, prices with an extra zero) and real
but rare listings (a carbon racing bike, an electric cargo bike). The lesson compares the mean and median,
applies the quartile (1.5 × IQR) rule and the 3-standard-deviation rule, and then makes a decision for each
flagged listing (fix, remove or keep) and refits a straight-line price model on age.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {"seed": 4, "n": 240, "newPrice": 520, "decay": 0.11, "spread": 0.25, "iqrK": 1.5, "zK": 3.0}

# id, price as listed, age, kind, decision, fixed price (if fixed)
PLANTED = [
    ("typo", 15000.0, 11, "typo", "remove", None),
    ("pence", 12000.0, 12, "pence", "fix", 120.0),
    ("zero1", 1900.0, 5, "zero", "fix", 190.0),
    ("zero2", 2600.0, 3, "zero", "fix", 260.0),
    ("racing", 4000.0, 2, "racing", "keep", None),
    ("cargo", 2900.0, 1, "cargo", "keep", None),
]


def simulate(config: dict = CONFIG):
    rng = np.random.default_rng(config["seed"])
    n = config["n"]
    age = rng.integers(0, 16, n).astype(float)
    price = config["newPrice"] * np.exp(-config["decay"] * age) * np.exp(rng.normal(0, config["spread"], n))
    price = np.round(price / 5) * 5
    kinds = ["ok"] * n
    ids = [f"b{i}" for i in range(n)]
    for pid, p, a, k, _, _ in PLANTED:
        price = np.r_[price, p]
        age = np.r_[age, a]
        kinds.append(k)
        ids.append(pid)
    return ids, price, age, np.array(kinds)


def iqr_flags(x, k):
    q1, q3 = np.percentile(x, [25, 75])
    lo, hi = q1 - k * (q3 - q1), q3 + k * (q3 - q1)
    return (x < lo) | (x > hi), float(q1), float(q3), float(lo), float(hi)


def slope(age, price):
    b, a = np.polyfit(age, price, 1)
    return float(b), float(a)


def build(config: dict = CONFIG) -> dict:
    ids, price, age, kinds = simulate(config)
    typo = kinds == "typo"
    meanBefore, meanAfter = float(price[~typo].mean()), float(price.mean())
    medianBefore, medianAfter = float(np.median(price[~typo])), float(np.median(price))
    flag, q1, q3, lo, hi = iqr_flags(price, config["iqrK"])
    m, sd = price.mean(), price.std(ddof=1)
    zflag = np.abs(price - m) > config["zK"] * sd
    # decisions
    clean = price.copy()
    keep = np.ones(len(price), bool)
    decisions = []
    for pid, p, a, k, dec, fixed in PLANTED:
        i = ids.index(pid)
        if dec == "fix":
            clean[i] = fixed
        elif dec == "remove":
            keep[i] = False
        decisions.append({"id": pid, "kind": k, "listed": p, "age": a, "decision": dec, "fixed": fixed,
                          "iqrFlag": bool(flag[i]), "zFlag": bool(zflag[i])})
    # any ordinary listing the rule flags is reviewed and kept
    okFlagged = int((flag & (kinds == "ok")).sum())
    okFlaggedList = sorted(({"price": float(price[i]), "age": float(age[i])} for i in np.flatnonzero(flag & (kinds == "ok"))),
                           key=lambda r: -r["price"])
    sRaw, iRaw = slope(age, price)
    sClean, iClean = slope(age[keep], clean[keep])
    pts = [{"price": float(price[i]), "age": float(age[i]), "kind": str(kinds[i]), "iqr": bool(flag[i]), "z": bool(zflag[i]),
            "clean": float(clean[i]), "keep": bool(keep[i])} for i in range(len(price))]
    return {
        "nListings": len(price), "meanBefore": meanBefore, "meanAfter": meanAfter,
        "meanShift": round(meanAfter) - round(meanBefore), "medianBefore": medianBefore, "medianAfter": medianAfter,
        "medianShift": medianAfter - medianBefore, "medianShiftCeil": int(np.ceil(abs(medianAfter - medianBefore))),
        "q1": q1, "q3": q3, "iqrLo": lo, "iqrHi": hi, "nFlagged": int(flag.sum()), "okFlagged": okFlagged, "okFlaggedList": okFlaggedList,
        "mean": float(m), "sd": float(sd), "zLo": float(m - config["zK"] * sd), "zHi": float(m + config["zK"] * sd),
        "nZ": int(zflag.sum()), "sdWithout": float(price[kinds == "ok"].std(ddof=1)),
        "decisions": decisions, "slopeRaw": sRaw, "interceptRaw": iRaw, "slopeClean": sClean, "fallRaw": round(-sRaw), "fallClean": round(-sClean), "interceptClean": iClean,
        "meanClean": float(clean[keep].mean()), "medianClean": float(np.median(clean[keep])),
        "points": pts, "config": config, "provenance": provenance(),
    }


if __name__ == "__main__":
    d = build()
    for k in ["nListings", "meanBefore", "meanAfter", "meanShift", "medianBefore", "medianAfter", "medianShift", "q1", "q3",
              "iqrLo", "iqrHi", "nFlagged", "okFlagged", "mean", "sd", "zHi", "nZ", "slopeRaw", "slopeClean", "meanClean", "medianClean"]:
        print(k, round(d[k], 2) if isinstance(d[k], float) else d[k])
    for x in d["decisions"]:
        print(x)
