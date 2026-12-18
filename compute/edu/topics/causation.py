"""Correlation vs causation lesson data.

Run:  python3 compute/run.py causation
Out:  data/generated/causation.json

Simulated council library branches. Each branch is quiet, medium or busy, which sets its visitors
per week. Busier branches are given more staff. Complaints per month are drawn from a Poisson
distribution whose mean rises with visitors and falls by `effect` for each member of staff:

    mean complaints = base + perVisit * visitors - effect * staff   (floored at `floor`)

So visitors are a confounder: they push staff and complaints up together, which makes the raw
correlation between staff and complaints positive even though staff truly reduce complaints.

- Naive: straight line through complaints against staff alone.
- Within groups: the same line fitted inside each visitor group.
- Adjusted: least squares on staff and visitors together (the staff coefficient).
- Rate: complaints per 1,000 visits a month (visitors per week * 52 / 12).
- Trial: half the branches, picked at random, get one extra member of staff for `trialMonths`
  months. Complaints are drawn for the months before and during the trial, and the effect is the
  difference in differences: (treated after - before) - (control after - before).
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {
    "seed": 374,
    "trialSeed": 265,
    "perGroup": 30,
    "groupVisits": [1500, 3000, 5000],
    "groupSd": [250, 350, 450],
    "groupStaff": [2, 4, 7],
    "staffSd": 1.0,
    "base": 3.0,
    "perVisit": 0.005,
    "effect": 1.0,
    "floor": 0.3,
    "trialMonths": 3,
}

WEEKS_PER_MONTH = 52 / 12


def mean_complaints(visits, staff, config: dict = CONFIG):
    lam = config["base"] + config["perVisit"] * visits - config["effect"] * staff
    return np.clip(lam, config["floor"], None)


def simulate(config: dict = CONFIG):
    r = np.random.default_rng(config["seed"])
    group = np.repeat(np.arange(3), config["perGroup"])
    n = len(group)
    visits = np.round(r.normal(np.take(config["groupVisits"], group), np.take(config["groupSd"], group)), -1)
    staff = np.take(config["groupStaff"], group) + np.round(r.normal(0, config["staffSd"], n))
    staff = np.clip(staff, 1, None)
    complaints = r.poisson(mean_complaints(visits, staff, config))
    jitter = r.uniform(-0.28, 0.28, n)
    return group, visits, staff, complaints, jitter


def line(x, y):
    slope, intercept = np.polyfit(x, y, 1)
    return float(slope), float(intercept)


def adjusted(staff, visits, complaints):
    X = np.c_[np.ones(len(staff)), staff, visits]
    coef = np.linalg.lstsq(X, complaints, rcond=None)[0]
    return float(coef[1]), float(coef[2])


def trial(staff, visits, config: dict = CONFIG):
    r = np.random.default_rng(config["trialSeed"])
    n = len(staff)
    treated = np.zeros(n, bool)
    treated[r.permutation(n)[: n // 2]] = True
    m = config["trialMonths"]
    before = r.poisson(np.repeat(mean_complaints(visits, staff, config)[:, None], m, 1)).mean(1)
    after = r.poisson(np.repeat(mean_complaints(visits, staff + treated, config)[:, None], m, 1)).mean(1)
    bT, aT, bC, aC = before[treated].mean(), after[treated].mean(), before[~treated].mean(), after[~treated].mean()
    return {
        "treated": treated.astype(int).tolist(),
        "nT": int(treated.sum()), "nC": int((~treated).sum()), "months": m,
        "beforeT": round(float(bT), 2), "afterT": round(float(aT), 2),
        "beforeC": round(float(bC), 2), "afterC": round(float(aC), 2),
        "changeT": round(float(aT - bT), 2), "changeC": round(float(aC - bC), 2),
        "effect": round(float(-((aT - bT) - (aC - bC))), 1),
        "visitsT": int(round(float(visits[treated].mean()), -1)), "visitsC": int(round(float(visits[~treated].mean()), -1)),
        "staffT": round(float(staff[treated].mean()), 1), "staffC": round(float(staff[~treated].mean()), 1),
    }


def build(config: dict = CONFIG) -> dict:
    group, visits, staff, complaints, jitter = simulate(config)
    rate = complaints / (visits * WEEKS_PER_MONTH) * 1000
    slope, intercept = line(staff, complaints)
    r_naive = float(np.corrcoef(staff, complaints)[0, 1])
    coef_staff, coef_visits = adjusted(staff, visits, complaints)
    rate_slope, rate_intercept = line(staff, rate)
    groups = []
    for g in range(3):
        k = group == g
        s, i = line(staff[k], complaints[k])
        groups.append({"slope": round(s, 3), "intercept": round(i, 3), "sMin": float(staff[k].min()), "sMax": float(staff[k].max()),
                       "visits": int(round(float(visits[k].mean()), -2)), "n": int(k.sum())})
    branches = [{"s": float(s), "c": int(c), "v": int(v), "g": int(g), "j": round(float(j), 3), "rate": round(float(rt), 3)}
                for s, c, v, g, j, rt in zip(staff, complaints, visits, group, jitter, rate)]
    return {
        "n": int(len(staff)),
        "branches": branches,
        "staffMax": float(staff.max()),
        "compMax": int(complaints.max()),
        "rateMax": round(float(rate.max()), 2),
        "rNaive": round(r_naive, 2),
        "r2Naive": round(r_naive**2, 3),
        "naive": {"slope": round(slope, 3), "intercept": round(intercept, 3)},
        "effectNaive": round(slope, 1),
        "effectAdj": round(-coef_staff, 1),
        "coefStaff": round(coef_staff, 3),
        "coefVisits": round(coef_visits, 5),
        "rate": {"slope": round(rate_slope, 4), "intercept": round(rate_intercept, 4),
                 "r": round(float(np.corrcoef(staff, rate)[0, 1]), 2)},
        "groups": groups,
        "trial": trial(staff, visits, config),
        "trueEffect": config["effect"],
        "config": config,
        "provenance": provenance(),
    }
