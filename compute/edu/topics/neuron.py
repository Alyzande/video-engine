"""The neuron (perceptron) lesson data.

Run:  python3 compute/run.py neuron
Out:  data/generated/neuron.json

Simulated greenhouse readings: hourly temperature (°C) and relative humidity (%), each marked by the
grower as "vent opened" or "vent closed". The grower opens the vents when it is warm and humid
enough overall (a straight-line rule with a margin), plus a few hours where they went against it.

A single perceptron (step activation) is trained with the classic rule, on standardised inputs, in a
fixed order: whenever it gets an hour wrong, w += y·x and b += y (y = ±1). This is exactly
scikit-learn's Perceptron(eta0=1, penalty=None, shuffle=False); the tests check that.
Weights are reported in the original units (°C and %) so the line can be drawn on the chart.

A second data set ("warm or humid, but not both", the XOR pattern) shows that one straight line
can't separate it, and that two step neurons plus a third that combines them can.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {
    "seed": 20261219,
    "n": 120,
    "temp": [14.0, 36.0],
    "hum": [40.0, 95.0],
    # Grower's rule: open when (temp - 25)/5 + (hum - 72)/12 > 0, with a margin and a few exceptions.
    "rule": {"t0": 25.0, "ts": 5.0, "h0": 72.0, "hs": 12.0, "margin": 0.25},
    "flips": 3,
    "epochs": 10,
    # XOR data: open when warm (>= 25 °C) or humid (>= 70 %), but not both.
    "xor": {"seed": 7, "perCluster": 18, "centres": [[19, 55], [31, 55], [19, 86], [31, 86]], "spread": [2.2, 5.0]},
    "domain": {"x": [12.0, 38.0], "y": [36.0, 99.0]},
}


def _data(config):
    rng = np.random.default_rng(config["seed"])
    r = config["rule"]
    X, s = [], []
    while len(X) < config["n"]:
        t = rng.uniform(*config["temp"])
        h = rng.uniform(*config["hum"])
        score = (t - r["t0"]) / r["ts"] + (h - r["h0"]) / r["hs"]
        if abs(score) < r["margin"]:
            continue
        X.append([round(t, 1), round(h, 1)])
        s.append(score)
    X = np.asarray(X)
    y = np.where(np.asarray(s) > 0, 1, -1)
    # The grower's exceptions: the hours closest to the rule's line (on its far side) get flipped,
    # so they are plausible borderline calls rather than wild outliers.
    order = np.argsort(np.abs(s))
    flipped = order[: config["flips"] * 4 : 4][: config["flips"]]
    y[flipped] *= -1
    return X, y, flipped


def perceptron(Z, y, epochs):
    """Classic perceptron on rows of Z (already standardised). Returns final w, b, a history of
    (w, b) after every update, and mistakes per epoch."""
    w = np.zeros(Z.shape[1])
    b = 0.0
    history = [(w.copy(), b, 0, -1)]
    mistakes = []
    for ep in range(epochs):
        m = 0
        for i in range(len(Z)):
            if y[i] * (Z[i] @ w + b) <= 0:
                w = w + y[i] * Z[i]
                b = b + y[i]
                m += 1
                history.append((w.copy(), b, ep + 1, i))
        mistakes.append(m)
    return w, b, history, mistakes


def to_original(w, b, mu, sd):
    """Weights on standardised inputs → [a, c, d] with a·temp + c·hum + d (same sign, same line)."""
    a, c = w[0] / sd[0], w[1] / sd[1]
    d = b - a * mu[0] - c * mu[1]
    return [float(a), float(c), float(d)]


def build(config: dict = CONFIG) -> dict:
    X, y, flipped = _data(config)
    mu, sd = X.mean(0), X.std(0)
    Z = (X - mu) / sd
    w, b, hist, mistakes = perceptron(Z, y, config["epochs"])
    lineFinal = to_original(w, b, mu, sd)
    pred = np.where(Z @ w + b > 0, 1, -1)
    acc = float((pred == y).mean())
    errorsFinal = int((pred != y).sum())

    # Snapshots for the animation: the first non-zero weights and every update in epoch 1,
    # then the line at the end of each epoch.
    lines, epochOf = [], []
    for wv, bv, ep, _ in hist[1:]:
        if ep == 1:
            lines.append(to_original(wv, bv, mu, sd))
            epochOf.append(1)
    ends = []
    w2, b2 = np.zeros(2), 0.0
    for ep in range(config["epochs"]):
        for i in range(len(Z)):
            if y[i] * (Z[i] @ w2 + b2) <= 0:
                w2, b2 = w2 + y[i] * Z[i], b2 + y[i]
        ends.append(to_original(w2, b2, mu, sd))
    snapshots = lines + ends[1:]
    snapEpoch = epochOf + list(range(2, config["epochs"] + 1))
    # Wrong hours for each snapshot's line, for the counter.
    snapWrong = [int((np.where(X @ np.array(l[:2]) + l[2] > 0, 1, -1) != y).sum()) for l in snapshots]

    # A readable version of the final neuron for the diagram: scale so the temperature weight is 1.
    a, c, d = lineFinal
    wT, wH, bias = 1.0, round(c / a, 2), round(d / a, 1)
    example = {"temp": 30, "hum": 70}
    exSum = round(wT * example["temp"] + wH * example["hum"] + bias, 1)

    # XOR data.
    xc = config["xor"]
    rx = np.random.default_rng(xc["seed"])
    XX, yy = [], []
    for k, (ct, ch) in enumerate(xc["centres"]):
        pts = rx.normal([ct, ch], xc["spread"], size=(xc["perCluster"], 2))
        XX += pts.round(1).tolist()
        warm, humid = ct >= 25, ch >= 70
        yy += [1 if warm != humid else -1] * xc["perCluster"]
    XX, yy = np.asarray(XX), np.asarray(yy)
    # Two hidden step neurons, each a line t/6 + h/15 = const (parallel), and an output neuron
    # that fires only when the first is on and the second is off: a band between the lines.
    k1 = [1 / 6, 1 / 15, -(25 / 6 + 70 / 15) + 1.2]   # on above the lower line
    k2 = [1 / 6, 1 / 15, -(25 / 6 + 70 / 15) - 1.2]   # on above the upper line
    h1 = (XX @ np.array(k1[:2]) + k1[2] > 0).astype(int)
    h2 = (XX @ np.array(k2[:2]) + k2[2] > 0).astype(int)
    out = np.where(1 * h1 - 1 * h2 - 0.5 > 0, 1, -1)
    xorNetAcc = float((out == yy).mean())
    # Best any single straight line can do on the XOR data (search over directions and offsets).
    best = 0.0
    bestLine = None
    for ang in np.linspace(0, np.pi, 361):
        u = np.array([np.cos(ang), np.sin(ang) * 5])  # humidity spans ~2.5x temperature
        proj = XX @ u
        for thr in np.unique(proj):
            for sgn in (1, -1):
                p = np.where(sgn * (proj - thr) > 0, 1, -1)
                a_ = float((p == yy).mean())
                if a_ > best:
                    best, bestLine = a_, [float(sgn * u[0]), float(sgn * u[1]), float(-sgn * thr)]

    pts = [[float(t), float(h), int(l > 0)] for (t, h), l in zip(X, y)]
    return {
        "provenance": provenance(),
        "config": config,
        "n": int(len(X)),
        "points": pts,
        "nOpen": int((y > 0).sum()),
        "flipped": [int(i) for i in flipped],
        "mean": mu.tolist(), "std": sd.tolist(),
        "wStd": w.tolist(), "bStd": float(b),
        "lineFinal": lineFinal,
        "mistakesPerEpoch": mistakes,
        "epochs": config["epochs"],
        "accuracy": acc,
        "errorsFinal": errorsFinal,
        "mistakesEnd": mistakes[-1],
        "snapshots": snapshots,
        "snapEpoch": snapEpoch,
        "snapWrong": snapWrong,
        "snapIndex": list(range(len(snapshots))),
        "nSnapshots": len(snapshots),
        "firstEpochUpdates": len(lines),
        "diagram": {"wTemp": wT, "wHum": wH, "bias": bias, "example": example, "sum": exSum, "open": int(exSum > 0)},
        "xorPoints": [[float(t), float(h), int(l > 0)] for (t, h), l in zip(XX, yy)],
        "xorHidden": [k1, k2],
        "xorNetAccuracy": xorNetAcc,
        "xorBestLine": bestLine,
        "xorBestLineAccuracy": best,
    }
