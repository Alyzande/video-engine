"""Monitoring and data drift lesson data.

Run:  python3 compute/run.py drift
Out:  data/generated/drift.json

Simulated food delivery app. A model estimates delivery minutes from four inputs known when the order
is placed: distance (km), hour of day, basket size (items) and whether a promo code was used.

- Training: a year of orders before launch, all in the original city-centre area (trips up to ~7 km).
- After launch, orders are scored week by week (`weeks` weeks):
  - Data drift: from week `suburbStart` the app expands into a new suburb; the share of suburb orders
    (6-14 km trips) ramps up to `suburbShare`. The model is a gradient-boosted tree ensemble, which
    cannot extrapolate past the longest trips it saw, so it underestimates these.
  - Concept drift: from week `schemeStart` a low-traffic scheme in the centre makes centre trips slower
    (extra minutes per km). Distances look the same; only the outcome changes.
  - A two-week promo campaign (weeks in `promoWeeks`) makes promo codes common. Promo codes do not
    affect delivery time, so the model barely uses them: a drift alert with no harm.
- Drift score: the population stability index, PSI = sum over bins of (a - e) * ln(a / e), where e and a
  are the shares of training and current values in each bin. Bins are training deciles for distance and
  basket size, hour bands for hour of day, and yes/no for promo codes. "This month" is the last 4 weeks
  of the monitored period. Rule of thumb: under 0.1 stable, 0.1 to 0.25 worth a look, over 0.25 shifted.
- Retrain: at the end of week `monitorWeeks`, retrain on the last 13 weeks (three months) and score the
  next weeks with both the old and the retrained model.
- Late deliveries: actual time more than `lateBy` minutes over the estimate.
- Promo use by the model: the average change in estimates when the promo column is shuffled.
"""
from __future__ import annotations

import numpy as np
from sklearn.ensemble import GradientBoostingRegressor

from edu.common import provenance

CONFIG = {
    "seed": 3,
    "nTrain": 8000,
    "perWeek": 1200,
    "monitorWeeks": 26,
    "weeks": 30,
    "suburbStart": 6,
    "suburbShare": 0.4,
    "schemeStart": 14,
    "schemePerKm": 1.8,
    "centreKm": 4.0,
    "promoBase": 0.12,
    "promoCampaign": 0.6,
    "promoWeeks": [18, 19],
    "noise": 4.5,
    "lateBy": 10,
    "retrainWeeks": 13,
    "lastMonth": 4,
}
FEATURES = ["distance", "hour", "basket", "promo"]
HOUR_BANDS = [11, 14, 17, 19, 21, 24]  # 11-14, 14-17, 17-19, 19-21, 21-24


def orders(r, n, config, suburb_share=0.0, promo=None, scheme=False):
    promo = config["promoBase"] if promo is None else promo
    suburb = r.random(n) < suburb_share
    dist = np.where(suburb, r.uniform(6.0, 14.0, n), np.clip(r.lognormal(np.log(2.2), 0.5, n), 0.3, 6.95))
    hour = np.clip(r.normal(19.0, 2.4, n), 11, 23.99)
    basket = np.clip(r.poisson(3.2, n) + 1, 1, 12)
    pr = (r.random(n) < promo).astype(float)
    rush = ((hour >= 17.5) & (hour < 20.5)).astype(float)
    minutes = 14 + 0.7 * basket + dist * (2.6 + 0.6 * rush) + r.normal(0, config["noise"], n)
    centre = (~suburb) & (dist < config["centreKm"])
    if scheme:
        minutes = minutes + centre * config["schemePerKm"] * dist
    X = np.column_stack([dist, hour, basket, pr])
    return X, minutes, suburb, centre


def psi(train: np.ndarray, now: np.ndarray, edges: np.ndarray) -> tuple[float, list, list]:
    e = np.histogram(train, edges)[0] / len(train)
    a = np.histogram(now, edges)[0] / len(now)
    e, a = np.maximum(e, 1e-4), np.maximum(a, 1e-4)
    return float(np.sum((a - e) * np.log(a / e))), e.tolist(), a.tolist()


def edges_for(name: str, train: np.ndarray) -> np.ndarray:
    if name == "hour":
        return np.array(HOUR_BANDS, float)
    if name == "promo":
        return np.array([-0.5, 0.5, 1.5])
    q = np.unique(np.quantile(train, np.linspace(0, 1, 11)))
    q[0], q[-1] = -np.inf, np.inf
    return q


def fit(X, y, seed):
    return GradientBoostingRegressor(n_estimators=200, max_depth=3, learning_rate=0.1, random_state=seed).fit(X, y)


def build(config: dict = CONFIG) -> dict:
    r = np.random.default_rng(config["seed"])
    Xtr, ytr, _, _ = orders(r, config["nTrain"], config)
    model = fit(Xtr, ytr, config["seed"])

    W, M = config["weeks"], config["monitorWeeks"]
    weeks = []
    for w in range(1, W + 1):
        share = 0.0 if w < config["suburbStart"] else config["suburbShare"] * min(1.0, (w - config["suburbStart"] + 1) / 12)
        promo = config["promoCampaign"] if w in config["promoWeeks"] else None
        X, y, sub, cen = orders(r, config["perWeek"], config, share, promo, scheme=w >= config["schemeStart"])
        weeks.append({"X": X, "y": y, "suburb": sub, "centre": cen, "pred": model.predict(X)})

    mae = lambda wk, p: float(np.mean(np.abs(wk["y"] - p)))
    late = lambda wk, p: float(np.mean(wk["y"] - p > config["lateBy"]))
    maeW = [mae(wk, wk["pred"]) for wk in weeks]

    # retrain on the last three months of the monitored period
    recent = weeks[M - config["retrainWeeks"]:M]
    model2 = fit(np.vstack([wk["X"] for wk in recent]), np.concatenate([wk["y"] for wk in recent]), config["seed"])
    after = weeks[M:]
    maeOld = [mae(wk, wk["pred"]) for wk in after]
    maeNew = [mae(wk, model2.predict(wk["X"])) for wk in after]

    # drift scores, last month vs training
    last = weeks[M - config["lastMonth"]:M]
    Xnow = np.vstack([wk["X"] for wk in last])
    drift = []
    for j, name in enumerate(FEATURES):
        edges = edges_for(name, Xtr[:, j])
        s, e, a = psi(Xtr[:, j], Xnow[:, j], edges)
        drift.append({"feature": name, "psi": round(s, 3), "train": [round(v, 4) for v in e], "now": [round(v, 4) for v in a]})
    weeklyPsi = {name: [round(psi(Xtr[:, j], wk["X"][:, j], edges_for(name, Xtr[:, j]))[0], 3) for wk in weeks[:M]]
                 for j, name in enumerate(FEATURES)}
    predPsi = [round(psi(model.predict(Xtr), wk["pred"], edges_for("pred", model.predict(Xtr)))[0], 3) for wk in weeks[:M]]

    # distance histograms (1 km bins) for the picture
    hb = np.arange(0, 15, 1.0)
    histTrain = (np.histogram(Xtr[:, 0], hb)[0] / len(Xtr)).round(4).tolist()
    histNow = (np.histogram(Xnow[:, 0], hb)[0] / len(Xnow)).round(4).tolist()

    # concept drift: centre trips before and after the scheme
    r2 = np.random.default_rng(config["seed"] + 100)
    def centre_sample(wks, k=90):
        X = np.vstack([wk["X"][wk["centre"]] for wk in wks]); y = np.concatenate([wk["y"][wk["centre"]] for wk in wks])
        i = r2.choice(len(y), k, replace=False)
        return X[i, 0], y[i], np.polyfit(X[:, 0], y, 1)
    bd, by, bfit = centre_sample(weeks[:config["schemeStart"] - 1])
    ad, ay, afit = centre_sample(weeks[config["schemeStart"] - 1:M])
    centreDistPsi = psi(np.concatenate([wk["X"][wk["centre"], 0] for wk in weeks[:config["schemeStart"] - 1]]),
                        np.concatenate([wk["X"][wk["centre"], 0] for wk in weeks[config["schemeStart"] - 1:M]]),
                        edges_for("distance", Xtr[:, 0]))[0]

    # how much the model uses promo codes: shuffle the column
    Xs = Xnow.copy(); Xs[:, 3] = r.permutation(Xs[:, 3])
    promoUse = float(np.mean(np.abs(model.predict(Xs) - model.predict(Xnow))))
    distUse = Xnow.copy(); distUse[:, 0] = r.permutation(distUse[:, 0])
    distanceUse = float(np.mean(np.abs(model.predict(distUse) - model.predict(Xnow))))

    launch = weeks[:4]
    eta = int(round(float(np.median(np.concatenate([wk["pred"] for wk in launch])))))
    maeLaunch = float(np.mean(maeW[:4]))
    maeNow = float(np.mean(maeW[M - config["lastMonth"]:M]))
    return {
        "provenance": provenance(),
        "config": config,
        "features": FEATURES,
        "nTrain": config["nTrain"],
        "weeks": W,
        "monitorWeeks": M,
        "suburbStart": config["suburbStart"],
        "schemeStart": config["schemeStart"],
        "promoWeeks": config["promoWeeks"],
        "eta": eta,
        "maeWeekly": [round(v, 2) for v in maeW[:M]],
        "maeLaunch": round(maeLaunch, 1),
        "maeNow": round(maeNow, 1),
        "maeOld": [round(v, 2) for v in maeOld],
        "maeNew": [round(v, 2) for v in maeNew],
        "maeRetrained": round(float(np.mean(maeNew)), 1),
        "maeOldAfter": round(float(np.mean(maeOld)), 1),
        "suburbMae": round(float(np.mean(np.concatenate([np.abs(wk["y"] - wk["pred"])[wk["suburb"]] for wk in last]))), 1),
        "drift": drift,
        "psiDistance": drift[0]["psi"],
        "weeklyPsi": weeklyPsi,
        "predPsi": predPsi,
        "predMean": [round(float(wk["pred"].mean()), 2) for wk in weeks[:M]],
        "lateShare": [round(late(wk, wk["pred"]), 4) for wk in weeks[:M]],
        "lateLaunch": round(100 * float(np.mean([late(wk, wk["pred"]) for wk in launch]))),
        "lateNow": round(100 * float(np.mean([late(wk, wk["pred"]) for wk in last]))),
        "histBins": hb.tolist(),
        "histTrain": histTrain,
        "histNow": histNow,
        "maxTrainKm": round(float(Xtr[:, 0].max()), 1),
        "concept": {
            "before": {"d": bd.round(2).tolist(), "y": by.round(1).tolist(), "fit": [round(float(v), 3) for v in bfit]},
            "after": {"d": ad.round(2).tolist(), "y": ay.round(1).tolist(), "fit": [round(float(v), 3) for v in afit]},
            "distPsi": round(float(centreDistPsi), 3),
            "minAt3Before": round(float(np.polyval(bfit, 3.0))),
            "minAt3After": round(float(np.polyval(afit, 3.0))),
        },
        "promoPsi": max(weeklyPsi["promo"]),
        "promoUse": round(promoUse, 2),
        "distanceUse": round(distanceUse, 1),
    }
