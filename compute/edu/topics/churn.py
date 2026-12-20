"""Wholesale churn lesson data: which trade customers are about to stop ordering.

Run:  python3 compute/run.py churn
Out:  data/generated/churn.json

Simulated: a food wholesaler's trade customers (cafés, restaurants, shops), each ordering on its own rhythm
(weekly, fortnightly or monthly) with its own order size and product range, over 120 weeks. Some customers stop
for good. Most show signs first over about ten weeks (skipped orders, smaller orders, fewer product lines, late
payments); some stop suddenly (the business closes). Seasonal cafés close every winter and come back.

A customer counts as lost once they go eight weeks without ordering. The label at a given week: will the customer
stop for good within the next eight weeks? Features come from order history up to that week, compared with the
customer's own rhythm. A gradient-boosted model is trained on earlier weeks and scores "this week".

Real calculations: of this week's top 100 by risk, how many actually stop, against the expected number from 100
picked at random; ranking by risk times yearly spend, the share of the at-risk revenue in the top 100; and a test
over several weeks where a random fifth of each call list is not called. In the simulation, a call keeps a customer
who is drifting away for reasons a call can fix (service or price) half the time; closures can't be saved.
"""
from __future__ import annotations

import numpy as np
from sklearn.ensemble import HistGradientBoostingClassifier

from edu.common import provenance

CONFIG = {"seed": 8, "nCustomers": 3000, "weeks": 120, "gapWeeks": 8, "callsPerWeek": 100, "churnShare": 0.45,
          "suddenShare": 0.3, "fixableShare": 0.6, "callSaves": 0.5, "holdBack": 0.2, "seasonalShare": 0.04,
          "trainWeeks": list(range(30, 86, 4)), "thisWeek": 96, "testWeeks": list(range(84, 110, 2))}


def simulate(c, rng):
    n, W = c["nCustomers"], c["weeks"]
    kind = rng.integers(0, 3, n)  # 0 café, 1 restaurant, 2 shop
    rhythm = rng.choice([1, 2, 4], n, p=[0.5, 0.3, 0.2])
    phase = rng.integers(0, 4, n) % rhythm
    base = np.exp(rng.normal(np.log(np.array([180, 420, 260])[kind]), 0.5))
    lines = rng.integers(8, 40, n)
    churner = rng.random(n) < c["churnShare"]
    stop = np.where(churner, rng.integers(20, W + 40, n), 10 ** 6)
    sudden = churner & (rng.random(n) < c["suddenShare"])
    fixable = churner & ~sudden & (rng.random(n) < c["fixableShare"])
    seasonal = (kind == 0) & ~churner & (rng.random(n) < c["seasonalShare"] / (1 / 3))
    w = np.arange(W)[None, :]
    due = ((w - phase[:, None]) % rhythm[:, None]) == 0
    # decline over the ten weeks before stopping (not for sudden stops)
    to_stop = stop[:, None] - w
    decline = np.where(~sudden[:, None] & (to_stop > 0) & (to_stop <= 10), (10 - to_stop + 1) / 10, 0.0)
    p_order = 0.92 - 0.6 * decline
    winter = seasonal[:, None] & ((w % 52) >= 47)
    ordered = due & (rng.random((n, W)) < p_order) & (w < stop[:, None]) & ~winter
    value = np.where(ordered, base[:, None] * rhythm[:, None] * np.exp(rng.normal(0, 0.2, (n, W))) * (1 - 0.45 * decline), 0.0)
    nlines = np.where(ordered, np.maximum(1, rng.poisson(lines[:, None] * (1 - 0.5 * decline))), 0)
    late = rng.random((n, W)) < (0.01 + 0.15 * decline)
    return dict(kind=kind, rhythm=rhythm, stop=stop, sudden=sudden, fixable=fixable, seasonal=seasonal,
                ordered=ordered, value=value, nlines=nlines, late=late)


def features(sim, t):
    """Features at the end of week t-1 (history only), and who is still active (ordered in the last 8 weeks)."""
    o, v, nl = sim["ordered"][:, :t], sim["value"][:, :t], sim["nlines"][:, :t]
    W = o.shape[1]
    idx = np.where(o, np.arange(W)[None, :], -1)
    last = idx.max(1)
    since = W - 1 - last
    recent, before = slice(W - 8, W), slice(W - 34, W - 8)
    v_recent = v[:, recent].sum(1) / 8
    v_before = v[:, before].sum(1) / 26 + 1e-9
    l_recent = np.where(o[:, recent].any(1), nl[:, recent].sum(1) / np.maximum(1, o[:, recent].sum(1)), 0)
    l_before = nl[:, before].sum(1) / np.maximum(1, o[:, before].sum(1)) + 1e-9
    late12 = sim["late"][:, W - 12:W].sum(1)
    yearly = v[:, W - 52:W].sum(1)
    X = np.c_[since, since / sim["rhythm"], v_recent / v_before, l_recent / l_before, late12, sim["rhythm"], sim["kind"]]
    active = since < 8
    return X, active, yearly


def label(sim, t, gap):
    return (sim["stop"] >= t) & (sim["stop"] < t + gap)


def build(config: dict = CONFIG) -> dict:
    c = config
    rng = np.random.default_rng(c["seed"])
    sim = simulate(c, rng)
    gap, k = c["gapWeeks"], c["callsPerWeek"]
    Xs, ys = [], []
    for t in c["trainWeeks"]:
        X, act, _ = features(sim, t)
        Xs.append(X[act]); ys.append(label(sim, t, gap)[act])
    model = HistGradientBoostingClassifier(max_iter=200, learning_rate=0.05, max_depth=3, min_samples_leaf=50,
                                           random_state=0).fit(np.vstack(Xs), np.concatenate(ys))

    t = c["thisWeek"]
    X, act, yearly = features(sim, t)
    y = label(sim, t, gap)
    ids = np.where(act)[0]
    p = model.predict_proba(X[act])[:, 1]
    yy = y[act]
    top = np.argsort(-p)[:k]
    base_rate = yy.mean()
    by_value = np.argsort(-(p * yearly[act]))[:k]
    at_risk = (p * yearly[act]).sum()

    # uplift test: each week, the top 100 not yet contacted; a random fifth held back
    contacted = np.zeros(c["nCustomers"], bool)
    called_out, held_out = [], []
    for tw in c["testWeeks"]:
        Xw, aw, yw_spend = features(sim, tw)
        cand = np.where(aw & ~contacted)[0]
        pw = model.predict_proba(Xw[cand])[:, 1]
        pick = cand[np.argsort(-(pw * yw_spend[cand]))[:k]]
        contacted[pick] = True
        hold = rng.random(k) < c["holdBack"]
        lost = label(sim, tw, gap)[pick]
        saved = sim["fixable"][pick] & (rng.random(k) < c["callSaves"])
        called_out += list(lost[~hold] & ~saved[~hold])
        held_out += list(lost[hold])
    rate_called, rate_held = float(np.mean(called_out)), float(np.mean(held_out))

    # examples for the screen: a weekly and a monthly customer, both quiet for three weeks
    ex = {}
    for name, r in (("weekly", 1), ("monthly", 4)):
        cand = np.where(act & (sim["rhythm"] == r) & (X[:, 0] == 3))[0]
        if len(cand):
            i = cand[0]
            ex[name] = {"rhythm": int(r), "since": int(X[i, 0]), "orders": sim["ordered"][i, t - 26:t].astype(int)}

    one = ids[top[0]]
    return {
        "config": c,
        "provenance": provenance(),
        "nCustomers": c["nCustomers"],
        "nActive": int(act.sum()),
        "callsPerWeek": k,
        "gapWeeks": gap,
        "lostThisWindow": int(yy.sum()),
        "expectedLost": int(yy[top].sum()),
        "randomLost": float(np.round(base_rate * k)),
        "randomLostExact": float(base_rate * k),
        "valueShare": float((p[by_value] * yearly[act][by_value]).sum() / at_risk),
        "riskOnlyValueShare": float((p[top] * yearly[act][top]).sum() / at_risk),
        "topRisk": np.round(p[top[:8]], 3),
        "riskValue": {"risk": np.round(p[np.r_[top[:6], by_value[:6]]], 3),
                      "spend": np.round(yearly[act][np.r_[top[:6], by_value[:6]]], -2)},
        "ratesCalled": rate_called, "ratesHeld": rate_held,
        "nCalled": len(called_out), "nHeld": len(held_out),
        "saved": float(np.round((rate_held - rate_called) * 100)),
        "savedExact": float((rate_held - rate_called) * 100),
        "examples": ex,
        "topFeatures": {"since": float(X[one, 0]), "ratio": float(X[one, 1]), "value": float(X[one, 2]),
                        "lines": float(X[one, 3]), "late": float(X[one, 4]), "rhythm": int(X[one, 5])},
        "seasonalFlagged": int(sim["seasonal"][ids[top]].sum()),
    }


if __name__ == "__main__":
    d = build()
    for kk, vv in d.items():
        if kk not in ("config",):
            print(kk, vv)
