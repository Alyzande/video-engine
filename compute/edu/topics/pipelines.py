"""ML pipelines lesson data: an insurer's monthly motor pricing model.

Run:  python3 compute/run.py pipelines
Out:  data/generated/pipelines.json

Simulated: motor policies written each month from January to November, with claims that are reported over the
following months. Each month's data snapshot holds the policies written so far and the claims reported by the end
of that month. A gradient-boosted Poisson model predicts claim frequency; the premium is the expected claims cost
plus a loading.

Real calculations:
- March's model (code version 1, settings and seed fixed) prices a panel of drivers. Retraining "March" today
  with the data as it now stands, the changed code (version 2, mileage in bands) and no fixed seed gives
  different premiums: the largest and typical percentage differences are reported. Rebuilding with all four
  pinned (data snapshot, code, settings and seed, environment) gives the same premiums exactly.
- A seed alone: same code and seed, but today's data, still gives different premiums.
- Every monthly run is logged: data snapshot fingerprint (SHA-256 of the data), code version, settings and the
  normalised Gini on held-out policies. A gate promotes a run only if it scores at least as well as the current
  model on the same held-out policies and no driver in a reference panel sees a premium change above a limit.
- Training/serving skew: mileage bands computed with "< 5,000" in training and "<= 5,000" in live pricing put a
  5,000-mile driver in a different band; the premium difference is reported.
"""
from __future__ import annotations

import hashlib

import numpy as np
from sklearn.ensemble import HistGradientBoostingRegressor

from edu.common import provenance

CONFIG = {"seed": 11, "perMonth": 5000, "history": 24, "months": 11, "severity": 3000, "loading": 1.35, "reportDelay": 0.3,
          "panel": 1000, "auditMonth": 3, "lr": 0.05, "depth": 3, "iters": 120, "minLeaf": 600, "maxFeatures": 0.8, "trialDepth": 12, "trialLeaf": 20, "trialMonth": 7,
          "trialLr": 0.3, "gateLimit": 0.10, "gateMargin": 0.005, "bandEdge": 5000,
          "monthNames": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"]}


def simulate(config, rng):
    """Policies written monthly over two years of history and this year (month 1 = January). Each policy's
    claims happen during its year of cover and are reported after a delay."""
    first = 1 - config["history"]
    n = config["perMonth"] * (config["months"] - first + 1)
    month = np.repeat(np.arange(first, config["months"] + 1), config["perMonth"])
    age = rng.integers(18, 81, n)
    vgroup = rng.integers(1, 51, n)
    miles = (rng.gamma(4.0, 2000, n)).round(-2)
    ncd = rng.integers(0, 10, n)
    area = rng.integers(0, 10, n)
    lam = np.exp(-2.2 + 0.9 * np.exp(-(age - 18) / 8) + 0.012 * (vgroup - 25) + 0.35 * np.log(miles / 8000 + 0.1)
                 - 0.06 * ncd + 0.12 * (area - 4.5))
    counts = rng.poisson(lam)
    owner = np.repeat(np.arange(n), counts)
    occurs = month[owner] + rng.integers(0, 12, owner.size)
    reported = occurs + rng.geometric(config["reportDelay"], owner.size) - 1
    X = np.c_[age, vgroup, miles, ncd, area].astype(float)
    return dict(month=month, X=X, owner=owner, occurs=occurs, reported=reported, n=n)


def snapshot(sim, m, written_by=None):
    """Policies written by month m (or by `written_by`), with claims reported by the end of month m and the
    years of cover so far."""
    wb = m if written_by is None else written_by
    keep = sim["month"] <= wb
    seen = sim["reported"] <= m
    y = np.bincount(sim["owner"][seen], minlength=sim["n"])[keep].astype(float)
    exposure = np.clip((m - sim["month"][keep] + 1) / 12, 0, 1)
    ok = exposure > 0
    return sim["X"][keep][ok], y[ok], exposure[ok], keep


def fingerprint(X, y, w):
    h = hashlib.sha256(np.ascontiguousarray(np.c_[X, y, w]).tobytes()).hexdigest()
    return h[:7]


def features(X, code, edge, le=False):
    """Code v1: age, vehicle group, miles, no-claims years, region (two halves of the country).
    Code v2: the full postcode area, and mileage in bands (under the edge, to 10,000, to 15,000, above)."""
    if code == 1:
        return np.c_[X[:, [0, 1, 2, 3]], X[:, 4] // 5]
    miles = X[:, 2]
    band = np.digitize(miles, [edge + 1, 10000, 15000]) if le else np.digitize(miles, [edge, 10000, 15000])
    return np.c_[X[:, [0, 1]], band, X[:, [3, 4]]]


def train(X, y, w, code, seed, config, depth=None, lr=None, leaf=None):
    m = HistGradientBoostingRegressor(loss="poisson", max_iter=config["iters"], learning_rate=lr or config["lr"],
                                      max_depth=depth or config["depth"], min_samples_leaf=leaf or config["minLeaf"],
                                      max_features=config["maxFeatures"], random_state=seed)
    # frequency per year of cover; weight by exposure
    return m.fit(features(X, code, config["bandEdge"]), y / w, sample_weight=w)


def premium(model, X, code, config, le=False):
    return model.predict(features(X, code, config["bandEdge"], le)) * config["severity"] * config["loading"]


def segments(X):
    """Similar drivers: five age bands by five vehicle-group bands."""
    return np.digitize(X[:, 0], [25, 35, 50, 65]) * 5 + np.digitize(X[:, 1], [11, 21, 31, 41])


def segment_change(new, old, X):
    """Largest change in the average premium of any segment of similar drivers."""
    seg = segments(X)
    return float(max(abs(new[seg == k].mean() / old[seg == k].mean() - 1) for k in np.unique(seg)))


def gini(y, w, pred):
    order = np.argsort(-pred)
    y, w = y[order], w[order]
    cum_y = np.cumsum(y) / y.sum()
    cum_w = np.cumsum(w) / w.sum()
    return float(np.trapezoid(cum_y, cum_w) - 0.5) * 2


def build(config: dict = CONFIG) -> dict:
    c = config
    rng = np.random.default_rng(c["seed"])
    sim = simulate(c, rng)
    panel = sim["X"][rng.choice(sim["n"], c["panel"], replace=False)]
    hold_all = rng.random(sim["n"]) < 0.2

    def snap(m, written_by=None):
        X, y, w, keep = snapshot(sim, m, written_by)
        h = hold_all[keep][(np.clip((m - sim["month"][keep] + 1) / 12, 0, 1)) > 0]
        return X, y, w, h

    am = c["auditMonth"]
    # March, as it was: March's snapshot, code v1, seed 3
    Xm, ym, wm, hm = snap(am)
    march = train(Xm[~hm], ym[~hm], wm[~hm], 1, 3, c)
    p_march = premium(march, panel, 1, c)
    # rebuilt with all four pinned: identical
    rebuilt = train(Xm[~hm], ym[~hm], wm[~hm], 1, 3, c)
    pinnedDiff = float(np.max(np.abs(premium(rebuilt, panel, 1, c) / p_march - 1)))
    # "March" retrained today: the same policies, but claims and cover as they stand now, code v2, another seed
    Xt, yt, wt, ht = snap(c["months"], written_by=am)
    today = train(Xt[~ht], yt[~ht], wt[~ht], 2, 11, c)
    d_today = premium(today, panel, 2, c) / p_march - 1
    # a seed alone: same code and seed, today's data
    seedonly = train(Xt[~ht], yt[~ht], wt[~ht], 1, 3, c)
    d_seed = premium(seedonly, panel, 1, c) / p_march - 1

    # monthly runs, all logged; a gate decides which go live
    runs, current = [], None
    for m in range(1, c["months"] + 1):
        X, y, w, h = snap(m)
        trial = m == c["trialMonth"]
        depth, lr, leaf = (c["trialDepth"], c["trialLr"], c["trialLeaf"]) if trial else (c["depth"], c["lr"], c["minLeaf"])
        code = 1 if m <= am else 2
        model = train(X[~h], y[~h], w[~h], code, 3, c, depth=depth, lr=lr, leaf=leaf)
        g = gini(y[h], w[h], model.predict(features(X[h], code, c["bandEdge"])))
        run = {"month": c["monthNames"][m - 1], "data": fingerprint(X, y, w), "code": f"v{code}", "depth": depth,
               "leaf": leaf, "lr": lr, "seed": 3, "gini": g}
        if current is None:
            run.update(currentGini=None, beats=True, maxChange=0.0, promoted=True)
        else:
            mod_c, code_c = current
            g_cur = gini(y[h], w[h], mod_c.predict(features(X[h], code_c, c["bandEdge"])))
            change = segment_change(premium(model, panel, code, c), premium(mod_c, panel, code_c, c), panel)
            beats = g >= g_cur - c["gateMargin"]
            run.update(currentGini=g_cur, beats=bool(beats), maxChange=change,
                       promoted=bool(beats and change <= c["gateLimit"]))
        if run["promoted"]:
            current = (model, code)
        runs.append(run)

    # training/serving skew at a band edge, with the latest live model
    driver = np.array([[35, 20, c["bandEdge"], 5, 4]], float)
    live, code_l = current
    skewA = float(premium(live, driver, code_l, c)[0])
    skewB = float(premium(live, driver, code_l, c, le=True)[0])

    return {
        "config": c,
        "provenance": provenance(),
        "nPolicies": int(sim["n"]),
        "panel": c["panel"],
        "pMarchExample": float(p_march[0]), "pTodayExample": float(p_march[0] * (1 + d_today[0])),
        "maxDiff": float(np.max(np.abs(d_today))),
        "medianDiff": float(np.median(np.abs(d_today))),
        "diffs": np.round(d_today, 4),
        "diffHist": np.histogram(np.clip(d_today, -0.6, 0.8), bins=np.arange(-0.6, 0.85, 0.05))[0],
        "within10": float(np.mean(np.abs(d_today) <= 0.10)),
        "seedOnlyMax": float(np.max(np.abs(d_seed))),
        "pinnedDiff": pinnedDiff,
        "runs": runs,
        "gateLimit": c["gateLimit"],
        "skew": {"miles": c["bandEdge"], "training": skewA, "live": skewB, "diff": skewB / skewA - 1},
    }


if __name__ == "__main__":
    d = build()
    print({k: v for k, v in d.items() if k not in ("diffs", "config", "runs")})
    for r in d["runs"]:
        print(r)
