"""A/B testing models lesson data: a simulated A/B test of a podcast app's recommendation model.

Run:  python3 compute/run.py abtest
Out:  data/generated/abtest.json

Made-up listeners join the test over its first week (when they first open the app) and are split at random,
by listener, into control (current model) and treatment (new model). Each listener has their own usual
listening level; daily minutes vary around it. The new model adds a small true lift, larger at first
(a novelty effect that fades with days since the listener joined). The main measure is minutes listened
per listener per week; it is estimated each day from what has been seen so far, with a 95% interval
(normal approximation, listener-level standard errors), so the "peeking" picture shows exactly what an
analyst looking daily would have seen.

Also simulated: guardrails (cancellations, crashes per 1,000 sessions, load time) with no true change;
twenty secondary measures with no true change, tested at 5% each, to show chance "wins"; and many A/A
tests (no difference at all) checked every day and stopped at the first "significant" day, to show how
often peeking declares a win that isn't there.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {
    "seed": 2,
    "listenersPerArm": 8000,
    "days": 28,
    "joinRate": 0.35,
    "baseLogMean": 2.7,
    "baseLogSd": 0.75,
    "dailyLogSd": 1.0,
    "activeShare": 0.62,
    "lift": 0.028,
    "novelty": 2.6,
    "noveltyDays": 4.0,
    "offlineOld": 0.21,
    "offlineNew": 0.24,
    "nMetrics": 20,
    "aaTests": 4000,
    "rollout": [0.1, 0.5, 1.0],
}
METRICS = ["episodes", "follows", "searches", "skips", "shares", "downloads", "ratings", "sessions", "playlists",
           "completion", "sleepTimer", "speed", "notifications", "reviews", "queue", "newShows", "genres",
           "comments", "settings", "returns"]


def simulate(config: dict = CONFIG):
    rng = np.random.default_rng(config["seed"])
    n = config["listenersPerArm"] * 2
    days = config["days"]
    arm = rng.permutation(np.r_[np.zeros(n // 2, int), np.ones(n // 2, int)])
    join = np.minimum(rng.geometric(config["joinRate"], n) - 1, 13)  # day each listener first opens the app
    base = np.exp(rng.normal(config["baseLogMean"], config["baseLogSd"], n))
    d = np.arange(days)
    since = d[None, :] - join[:, None]  # days since joining
    enrolled = since >= 0
    active = rng.random((n, days)) < config["activeShare"]
    mult = 1 + arm[:, None] * config["lift"] * (1 + config["novelty"] * np.exp(-np.maximum(since, 0) / config["noveltyDays"]))
    mins = base[:, None] * np.exp(rng.normal(0, config["dailyLogSd"], (n, days)) - config["dailyLogSd"] ** 2 / 2)
    mins = mins * mult * active * enrolled
    return arm, join, mins, enrolled, rng


def estimate(arm, mins, enrolled, upto):
    """Lift in minutes per listener per week, from days [0, upto), over listeners who have joined."""
    m = mins[:, :upto].sum(1)
    k = enrolled[:, :upto].sum(1)
    ok = k > 0
    rate = np.where(ok, m / np.maximum(k, 1) * 7, 0)
    a, b = rate[ok & (arm == 0)], rate[ok & (arm == 1)]
    diff = b.mean() - a.mean()
    se = np.sqrt(a.var(ddof=1) / len(a) + b.var(ddof=1) / len(b))
    return float(diff), float(se), float(a.mean()), int(ok.sum())


def day_only(arm, mins, enrolled, t):
    """That day's own difference, scaled to minutes per listener per week, among listeners already joined."""
    ok = enrolled[:, t]
    x = mins[:, t] * 7
    a, b = x[ok & (arm == 0)], x[ok & (arm == 1)]
    diff = b.mean() - a.mean()
    se = np.sqrt(a.var(ddof=1) / len(a) + b.var(ddof=1) / len(b))
    return float(diff), float(se)


def weekly_lift(arm, mins, enrolled, w):
    sl = slice(7 * w, 7 * w + 7)
    m = mins[:, sl].sum(1)
    k = enrolled[:, sl].sum(1)
    ok = k > 0
    rate = m / np.maximum(k, 1) * 7
    return float(rate[ok & (arm == 1)].mean() - rate[ok & (arm == 0)].mean())


def welch_p(a, b):
    from math import erf, sqrt
    se = np.sqrt(a.var(ddof=1) / len(a) + b.var(ddof=1) / len(b))
    z = (b.mean() - a.mean()) / se
    return float(2 * (1 - 0.5 * (1 + erf(abs(z) / sqrt(2))))), float(z)


def build(config: dict = CONFIG) -> dict:
    arm, join, mins, enrolled, rng = simulate(config)
    days = config["days"]
    daily = []
    for t in range(1, days + 1):
        diff, se, base, nIn = estimate(arm, mins, enrolled, t)
        dd, dse = day_only(arm, mins, enrolled, t - 1)
        daily.append({"day": t, "diff": diff, "lo": diff - 1.96 * se, "hi": diff + 1.96 * se, "n": nIn,
                      "today": dd, "todayLo": dd - 1.96 * dse, "todayHi": dd + 1.96 * dse})
    final = daily[-1]
    _, _, controlMean, nAll = estimate(arm, mins, enrolled, days)
    weeks = [weekly_lift(arm, mins, enrolled, w) for w in range(days // 7)]
    n = len(arm)
    a, b = arm == 0, arm == 1
    # guardrails: no true change
    cancel = rng.random(n) < 0.021
    sessions = rng.poisson(9, n) + 1
    crashes = rng.binomial(sessions, 0.004)
    load = rng.normal(820, 140, n)
    guard = []
    for key, x, scale in [("cancel", cancel.astype(float), 100.0), ("crash", crashes / sessions, 1000.0), ("load", load, 1.0)]:
        diff = x[b].mean() - x[a].mean()
        se = np.sqrt(x[a].var(ddof=1) / a.sum() + x[b].var(ddof=1) / b.sum())
        guard.append({"key": key, "control": float(x[a].mean() * scale), "treat": float(x[b].mean() * scale),
                      "lo": float((diff - 1.96 * se) * scale), "hi": float((diff + 1.96 * se) * scale)})
    # twenty secondary measures with no true change
    metrics = []
    for name in METRICS[: config["nMetrics"]]:
        x = rng.normal(0, 1, n)
        p, z = welch_p(x[a], x[b])
        metrics.append({"key": name, "p": p, "z": z})
    # A/A tests: no difference; z-statistic as information grows, checked every day
    info = np.array([d["n"] for d in daily], float)
    # a Brownian path in information time: z_t = W(info_t) / sqrt(info_t)
    inc = rng.normal(0, 1, (config["aaTests"], days)) * np.sqrt(np.diff(np.r_[0, info]))[None, :]
    W = np.cumsum(inc, 1)
    z = W / np.sqrt(info)[None, :]
    anyDay = float((np.abs(z) > 1.96).any(1).mean())
    endOnly = float((np.abs(z[:, -1]) > 1.96).mean())
    return {
        "listeners": n, "days": days, "weeks": days // 7,
        "offlineOld": config["offlineOld"], "offlineNew": config["offlineNew"],
        "daily": daily, "lift": final["diff"], "lo": final["lo"], "hi": final["hi"],
        "controlMean": controlMean, "liftPct": final["diff"] / controlMean,
        "weekly": weeks, "noveltyRatio": weeks[0] / final["diff"],
        "day3": daily[2], "day6": daily[5],
        "guard": guard, "metrics": metrics, "nSignificant": int(sum(m["p"] < 0.05 for m in metrics)),
        "peekWin": anyDay, "endWin": endOnly, "rollout": config["rollout"],
        "config": config, "provenance": provenance(),
    }


if __name__ == "__main__":
    d = build()
    print(d["lift"], d["lo"], d["hi"], d["controlMean"], d["liftPct"])
    print("weekly", [round(w, 2) for w in d["weekly"]], "ratio", d["noveltyRatio"])
    print("day3", d["day3"], "day6", d["day6"])
    print([round(x["diff"], 1) for x in d["daily"]])
    print("sig", d["nSignificant"], "peek", d["peekWin"], d["endWin"])
    print(d["guard"])
