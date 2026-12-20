"""Card fraud lesson data: a bank's real-time fraud model.

Run:  python3 compute/run.py fraud
Out:  data/generated/fraud.json

Simulated card payments, each described against the cardholder's own habits: amount compared with their usual
amount, a new country, a first payment to this kind of shop, attempts in the last ten minutes, night-time, card
not present, a new device, and account details changed recently. Genuine payments and fraud are drawn from
different mixes of these. A gradient-boosted model scores held-out payments.

Real calculations: accuracy of "never fraud"; the cost-minimising threshold (missed fraud costs the average loss,
a declined genuine payment costs a fixed amount), its catch rate and genuine payments stopped; a middle band where
customers confirm in their banking app; how many of the latest frauds are known yet, given reporting delays; and
the catch rate month by month as fraudsters switch to a new pattern, before and after retraining.
"""
from __future__ import annotations

import numpy as np
from sklearn.ensemble import HistGradientBoostingClassifier

from edu.common import provenance

CONFIG = {"seed": 7, "perDay": 2000000, "fraudOneIn": 2000, "nTrain": 1200000, "nTest": 1200000,
          "lossAvg": 130, "declineCost": 10, "checkCost": 0.5, "checkStops": 0.95, "budget": 50,
          "reportWeeks": 3.0, "months": 7, "nMonth": 600000}

# feature mixes: amount ratio (lognormal mu, sigma) then probabilities / rates
GENUINE = dict(amt=(0.0, 0.5), country=0.02, merchant=0.10, attempts=0.1, night=0.08, cnp=0.5, device=0.03, details=0.005)
FRAUD_A = dict(amt=(1.6, 0.8), country=0.45, merchant=0.65, attempts=2.5, night=0.4, cnp=0.85, device=0.6, details=0.03)
FRAUD_B = dict(amt=(0.1, 0.5), country=0.03, merchant=0.15, attempts=0.2, night=0.10, cnp=0.95, device=0.9, details=0.75)
NAMES = ["Amount vs usual", "New country", "New kind of shop", "Attempts in 10 min", "Night-time", "Card not present",
         "New device", "Details changed"]


def draw(mix, n, rng):
    return np.c_[np.exp(rng.normal(*mix["amt"], n)), rng.random(n) < mix["country"], rng.random(n) < mix["merchant"],
                 rng.poisson(mix["attempts"], n), rng.random(n) < mix["night"], rng.random(n) < mix["cnp"],
                 rng.random(n) < mix["device"], rng.random(n) < mix["details"]].astype(float)


def payments(n, one_in, share_b, rng):
    nf = rng.binomial(n, 1 / one_in)
    nb = rng.binomial(nf, share_b)
    X = np.r_[draw(GENUINE, n - nf, rng), draw(FRAUD_A, nf - nb, rng), draw(FRAUD_B, nb, rng)]
    y = np.r_[np.zeros(n - nf), np.ones(nf)]
    return X, y


def fit(X, y):
    return HistGradientBoostingClassifier(max_iter=150, learning_rate=0.05, max_depth=3, min_samples_leaf=200,
                                          l2_regularization=1.0, random_state=0).fit(X, y)


def cost_threshold(fraud, good, c):
    ts = np.unique(np.quantile(np.r_[fraud, good], 1 - np.logspace(-5.5, -1, 1200)))
    caught = np.array([(fraud >= t).mean() for t in ts])
    stopped = np.array([(good >= t).mean() for t in ts])
    cost = (1 - caught) * len(fraud) * c["lossAvg"] + stopped * len(good) * c["declineCost"]
    return ts, caught, stopped, cost


def build(config: dict = CONFIG) -> dict:
    c = config
    rng = np.random.default_rng(c["seed"])
    Xtr, ytr = payments(c["nTrain"], c["fraudOneIn"], 0.0, rng)
    Xte, yte = payments(c["nTest"], c["fraudOneIn"], 0.0, rng)
    model = fit(Xtr, ytr)
    s = model.predict_proba(Xte)[:, 1]
    fraud, good = s[yte == 1], s[yte == 0]

    # cost per threshold: missed fraud x average loss + declined genuine x decline cost
    ts, caught, stopped, cost = cost_threshold(fraud, good, c)
    n_f, n_g = len(fraud), len(good)
    best = int(np.argmin(cost))
    t_best = float(ts[best])

    # three bands: decline above hi, ask to confirm in the app between lo and hi
    best3 = None
    for i, lo in enumerate(ts[::8]):
        for hi in ts[::8][i:]:
            dec_f, chk_f = (fraud >= hi).mean(), ((fraud >= lo) & (fraud < hi)).mean()
            dec_g, chk_g = (good >= hi).mean(), ((good >= lo) & (good < hi)).mean()
            stopped_f = dec_f + chk_f * c["checkStops"]
            k = ((1 - stopped_f) * n_f * c["lossAvg"] + dec_g * n_g * c["declineCost"]
                 + (chk_g * n_g + chk_f * n_f) * c["checkCost"])
            if best3 is None or k < best3[0]:
                best3 = (k, float(lo), float(hi), stopped_f, dec_g, chk_g)

    # reporting delay: weeks until a fraud is reported (exponential); share known by age of payment
    ages = np.arange(0, 13)
    known = 1 - np.exp(-ages / c["reportWeeks"])

    # fraudsters adapt: the share of the new pattern grows month by month
    shares = np.linspace(0, 0.6, c["months"])
    drift, retrained = [], []
    Xr, yr = payments(c["nTrain"], c["fraudOneIn"], shares[-1], rng)
    model_new = fit(Xr, yr)
    Xv, yv = payments(c["nTest"], c["fraudOneIn"], shares[-1], rng)
    sv = model_new.predict_proba(Xv)[:, 1]
    tv, _, _, cv = cost_threshold(sv[yv == 1], sv[yv == 0], c)
    t_new = float(tv[int(np.argmin(cv))])
    for sh in shares:
        Xm, ym = payments(c["nMonth"], c["fraudOneIn"], sh, rng)
        drift.append(float((model.predict_proba(Xm[ym == 1])[:, 1] >= t_best).mean()))
        retrained.append(float((model_new.predict_proba(Xm[ym == 1])[:, 1] >= t_new).mean()))

    hist_bins = np.linspace(0, 1, 41)
    return {
        "config": c,
        "provenance": provenance(),
        "perDay": c["perDay"],
        "fraudOneIn": c["fraudOneIn"],
        "accNever": 1 - 1 / c["fraudOneIn"],
        "accNeverPct": 100 * (1 - 1 / c["fraudOneIn"]),
        "nFraudTest": n_f,
        "lossAvg": c["lossAvg"],
        "declineCost": c["declineCost"],
        "budget": c["budget"],
        "features": NAMES,
        "example": {"usual": 38, "amount": 640},
        "scoreHistFraud": np.histogram(fraud, hist_bins)[0] / n_f,
        "scoreHistGood": np.histogram(good, hist_bins)[0] / n_g,
        "threshold": t_best,
        "recall": float(caught[best]),
        "fpPerK": float(stopped[best] * 1000),
        "fpPer10k": float(stopped[best] * 10000),
        "curve": {"caught": caught[::20], "stoppedPerK": stopped[::20] * 1000,
                  "costPerDay": cost[::20] / (n_f + n_g) * c["perDay"]},
        "bestIndex": best // 20,
        "costPerDayBest": float(cost[best] / (n_f + n_g) * c["perDay"]),
        "bands": {"lo": best3[1], "hi": best3[2], "stopped": float(best3[3]), "declinedPer10k": float(best3[4] * 10000),
                  "checkedPerK": float(best3[5] * 1000), "costPerDay": float(best3[0] / (n_f + n_g) * c["perDay"])},
        "reportAges": ages, "reportKnown": known,
        "knownTwoWeeks": float(1 - np.exp(-2 / c["reportWeeks"])),
        "driftShares": shares, "driftRecall": drift, "retrainedRecall": retrained,
    }


if __name__ == "__main__":
    d = build()
    for k, v in d.items():
        if k not in ("config", "scoreHistFraud", "scoreHistGood", "curve", "reportAges", "reportKnown"):
            print(k, v)
