"""Support vector machine lesson data.

Run:  python3 compute/run.py svm
Out:  data/generated/svm.json

Simulated motor-bearing readings: vibration (mm/s) and temperature (°C), marked healthy or failing.
All fits use scikit-learn's SVC on standardised features (the margin is a distance, so scale first).
Decision functions are reported in original units as [a, c, d]: f = a·vibration + c·temperature + d,
failing where f > 0, the street's edges at f = ±1.
The street is widest in the model's standardised units; on the chart (original units, different
scales on the two axes) it is the same band, drawn exactly, but its perpendicular width on screen is
not what the model maximises. That is the point of "scale your features first".

Scenes: a separable set (hard margin: very large C), its support vectors, what moving points does;
an overlapping set fitted with a high and a low C; and a ring (failing readings around healthy ones)
separated by a flat plane after lifting each point by its squared distance from the centre, which
is a circle back on the chart. An RBF-kernel SVC is fitted to the ring too, as a cross-check.
"""
from __future__ import annotations

import numpy as np
from sklearn.svm import SVC

from edu.common import provenance

CONFIG = {
    "seed": 20261220,
    "n": 60,
    "healthy": {"vib": [3.0, 0.9], "temp": [58.0, 6.0]},
    "failing": {"vib": [6.6, 1.0], "temp": [74.0, 6.0]},
    "minGap": 0.5,  # separable set: keep points this far (in std units) from the true boundary
    "overlap": {"seed": 5, "n": 80, "shift": 0.7},
    "cHigh": 100.0,
    "cLow": 0.1,
    "ring": {"seed": 11, "nInner": 40, "nOuter": 50, "innerR": 0.9, "outerR": [1.6, 2.4]},
    "domain": {"x": [1.0, 9.0], "y": [42.0, 88.0]},
}


def _std(X, mu, sd):
    return (X - mu) / sd


def _fit(Z, y, C, kernel="linear"):
    m = SVC(kernel=kernel, C=C)
    m.fit(Z, y)
    return m


def _orig(m, mu, sd):
    w = m.coef_[0]
    b = m.intercept_[0]
    a, c = w[0] / sd[0], w[1] / sd[1]
    return [float(a), float(c), float(b - a * mu[0] - c * mu[1])]


def _sample(rng, n, cfg, shift=0.0):
    nh = n // 2
    h = np.column_stack([rng.normal(cfg["healthy"]["vib"][0] + shift, cfg["healthy"]["vib"][1], nh),
                         rng.normal(cfg["healthy"]["temp"][0] + shift * 6, cfg["healthy"]["temp"][1], nh)])
    f = np.column_stack([rng.normal(cfg["failing"]["vib"][0] - shift, cfg["failing"]["vib"][1], n - nh),
                         rng.normal(cfg["failing"]["temp"][0] - shift * 6, cfg["failing"]["temp"][1], n - nh)])
    X = np.vstack([h, f]).round(1)
    y = np.array([0] * nh + [1] * (n - nh))
    return X, y


def build(config: dict = CONFIG) -> dict:
    rng = np.random.default_rng(config["seed"])
    # --- Separable set: resample points too close to the line between the two centres' midpoint.
    X, y = [], []
    hc = np.array([config["healthy"]["vib"][0], config["healthy"]["temp"][0]])
    fc = np.array([config["failing"]["vib"][0], config["failing"]["temp"][0]])
    sds = np.array([config["healthy"]["vib"][1], config["healthy"]["temp"][1]])
    u = (fc - hc) / sds
    u = u / np.linalg.norm(u)
    mid = (hc + fc) / 2
    while len(X) < config["n"]:
        cls = len(X) % 2
        c = fc if cls else hc
        p = rng.normal(c, sds)
        s = ((p - mid) / sds) @ u
        if (cls == 1 and s < config["minGap"]) or (cls == 0 and s > -config["minGap"]):
            continue
        X.append(p.round(1))
        y.append(cls)
    X, y = np.asarray(X), np.asarray(y)
    mu, sd = X.mean(0), X.std(0)
    Z = _std(X, mu, sd)
    hard = _fit(Z, y, 1e6)
    f = _orig(hard, mu, sd)
    sv = sorted(int(i) for i in hard.support_)
    margin = float(2 / np.linalg.norm(hard.coef_[0]))  # street width in std units

    domain = config["domain"]

    # Other separating lines through the gap (for "which one is best?"): rotate the best line
    # about its centre point and keep angles that still separate the data.
    w = hard.coef_[0]
    b = hard.intercept_[0]
    p0 = -b * w / (w @ w)
    cands = []
    for ang in [-0.35, 0.3, -0.12, 0.45, 0.1]:
        R = np.array([[np.cos(ang), -np.sin(ang)], [np.sin(ang), np.cos(ang)]])
        for off in [0.45, -0.45, 0.3, -0.3, 0.15, -0.15, 0.0]:
            w2 = R @ w / np.linalg.norm(w)
            b2 = -(w2 @ p0) + off * 0.6
            if (np.sign(Z @ w2 + b2) == np.where(y == 1, 1, -1)).all():
                a_, c_ = w2[0] / sd[0], w2[1] / sd[1]
                cands.append([float(a_), float(c_), float(b2 - a_ * mu[0] - c_ * mu[1])])
                break
        if len(cands) == 3:
            break

    # Moving points: a non-support point moves further from the street (nothing changes);
    # then a support vector moves towards the other class (the street shifts).
    fz = Z @ w + b
    yy = np.where(y == 1, 1, -1)
    nonsv = [i for i in range(len(X)) if i not in sv]
    far = max(nonsv, key=lambda i: -abs(fz[i]) + 0 * i)  # the closest non-support point to the street
    moveA = {"i": int(far), "to": (X[far] + yy[far] * (w / np.linalg.norm(w)) * sd * 1.0).round(2).tolist()}
    i_sv = sv[0]
    toB = X[i_sv] - yy[i_sv] * (w / np.linalg.norm(w)) * sd * 0.45
    X2 = X.copy()
    X2[i_sv] = toB
    hard2 = _fit(_std(X2, mu, sd), y, 1e6)
    f2 = _orig(hard2, mu, sd)
    hardA = _fit(_std(np.where(np.arange(len(X))[:, None] == far, np.asarray(moveA["to"]), X), mu, sd), y, 1e6)

    # --- Overlapping set: high vs low C.
    ro = np.random.default_rng(config["overlap"]["seed"])
    Xo, yo = _sample(ro, config["overlap"]["n"], config, config["overlap"]["shift"])
    Zo = _std(Xo, mu, sd)  # same scaling as the first set, so the chart is shared
    fits = {}
    for name, C in (("high", config["cHigh"]), ("low", config["cLow"])):
        m = _fit(Zo, yo, C)
        fo = Zo @ m.coef_[0] + m.intercept_[0]
        yyo = np.where(yo == 1, 1, -1)
        fits[name] = {
            "C": C,
            "f": _orig(m, mu, sd),
            "width": float(2 / np.linalg.norm(m.coef_[0])),
            "trainErrors": int((np.sign(fo) != yyo).sum()),
            "inside": int((yyo * fo < 1).sum()),
            "nSV": int(len(m.support_)),
        }

    # --- Ring: healthy inside, failing around (in standardised units, centred).
    rc = config["ring"]
    rr = np.random.default_rng(rc["seed"])
    t_in = rr.uniform(0, 2 * np.pi, rc["nInner"])
    r_in = rc["innerR"] * np.sqrt(rr.uniform(0, 1, rc["nInner"]))
    t_out = rr.uniform(0, 2 * np.pi, rc["nOuter"])
    r_out = rr.uniform(*rc["outerR"], rc["nOuter"])
    U = np.vstack([np.column_stack([r_in * np.cos(t_in), r_in * np.sin(t_in)]),
                   np.column_stack([r_out * np.cos(t_out), r_out * np.sin(t_out)])]).round(3)
    yr = np.array([0] * rc["nInner"] + [1] * rc["nOuter"])
    zr = (U ** 2).sum(1)
    lift = _fit(np.column_stack([U, zr]), yr, 1e6)
    pa, pb, pc = lift.coef_[0]
    pd = lift.intercept_[0]
    # Boundary on the flat chart: pc(u²+v²) + pa u + pb v + pd = 0, a circle.
    ccx, ccy = -pa / (2 * pc), -pb / (2 * pc)
    rad = float(np.sqrt(ccx ** 2 + ccy ** 2 - pd / pc))
    rbf = _fit(U, yr, 1.0, "rbf")
    bestLine = 0.0
    for ang in np.linspace(0, np.pi, 181):
        proj = U @ np.array([np.cos(ang), np.sin(ang)])
        for thr in np.unique(proj):
            for sgn in (1, -1):
                bestLine = max(bestLine, float((np.where(sgn * (proj - thr) > 0, 1, 0) == yr).mean()))

    return {
        "provenance": provenance(),
        "config": config,
        "n": int(len(X)),
        "points": [[float(a), float(c), int(k)] for (a, c), k in zip(X, y)],
        "nFailing": int(y.sum()),
        "mean": mu.tolist(), "std": sd.tolist(),
        "domain": domain,
        "f": f,
        "fMoved": f2,
        "fAfterA": _orig(hardA, mu, sd),
        "margin": margin,
        "sv": sv,
        "nSV": len(sv),
        "candidates": cands,
        "moveA": moveA,
        "moveB": {"i": int(i_sv), "to": toB.round(2).tolist()},
        "overlapPoints": [[float(a), float(c), int(k)] for (a, c), k in zip(Xo, yo)],
        "high": fits["high"], "low": fits["low"],
        "ringPoints": [[float(a), float(c), int(k)] for (a, c), k in zip(U, yr)],
        "ringPlane": [float(pa), float(pb), float(pc), float(pd)],
        "ringCircle": {"cx": float(ccx), "cy": float(ccy), "r": rad},
        "ringLiftAccuracy": float(lift.score(np.column_stack([U, zr]), yr)),
        "ringRbfAccuracy": float(rbf.score(U, yr)),
        "ringBestLineAccuracy": bestLine,
    }
