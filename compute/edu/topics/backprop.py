"""Backpropagation lesson data.

Run:  python3 compute/run.py backprop
Out:  data/generated/backprop.json

Simulated online applications to a government service: minutes spent on the form and how many
answers were changed, and whether the application later needed a follow-up (something missing or
unclear). Rushed forms (under 15 minutes) or forms with many changed answers (more than 6) need a follow-up,
with 10% of labels flipped (no rule is perfect).

A small network: 2 inputs (standardised) → 3 hidden neurons (sigmoid) → 1 output (sigmoid, the
chance of a follow-up), trained on log loss. Forward pass, backward pass (the chain rule, written
out layer by layer) and updates are plain NumPy, so every number on screen is visible here; the
tests check the gradients against finite differences.

1. One application, random starting weights: forward values, loss, every gradient, one update, and
   the new prediction.
2. Full training: gradient descent on all applications for many epochs; loss and accuracy per epoch.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {
    "seed": 20261222,
    "n": 400,
    "minutes": [4, 60],
    "changes": [0, 20],
    "followUp": {"rushedBelow": 15, "changesAbove": 6, "noise": 0.1},
    "hidden": 3,
    "initSeed": 12,
    "initScale": 0.8,
    "example": {"minutes": 9, "changes": 11},
    "lrExample": 0.5,
    "lr": 1.0,
    "epochs": 400,
    "plotEvery": 10,
}


def sig(x):
    return 1 / (1 + np.exp(-x))


def forward(P, X):
    z1 = X @ P["W1"] + P["b1"]
    h = sig(z1)
    z2 = h @ P["W2"] + P["b2"]
    p = sig(z2)
    return h, p


def loss(p, y):
    p = np.clip(p, 1e-12, 1 - 1e-12)
    return float(-(y * np.log(p) + (1 - y) * np.log(1 - p)).mean())


def backward(P, X, y):
    """Gradients of the mean log loss, layer by layer (the chain rule)."""
    n = len(X)
    h, p = forward(P, X)
    dz2 = (p - y) / n                    # dLoss/dz2 for sigmoid + log loss
    dW2 = h.T @ dz2
    db2 = dz2.sum(0)
    dh = dz2 @ P["W2"].T                 # blame passed back to the hidden layer
    dz1 = dh * h * (1 - h)               # times each hidden neuron's local slope
    dW1 = X.T @ dz1
    db1 = dz1.sum(0)
    return {"W1": dW1, "b1": db1, "W2": dW2, "b2": db2}, {"dz2": dz2, "dh": dh, "dz1": dz1}


def step(P, G, lr):
    return {k: P[k] - lr * G[k] for k in P}


def build(config: dict = CONFIG) -> dict:
    rng = np.random.default_rng(config["seed"])
    n = config["n"]
    minutes = rng.uniform(*config["minutes"], n).round()
    changes = rng.poisson(4.5, n).clip(0, config["changes"][1])
    f = config["followUp"]
    rule = (minutes < f["rushedBelow"]) | (changes > f["changesAbove"])
    flip = rng.uniform(0, 1, n) < f["noise"]
    y = np.where(flip, ~rule, rule).astype(float)
    Xraw = np.column_stack([minutes, changes]).astype(float)
    mu, sd = Xraw.mean(0), Xraw.std(0)
    X = (Xraw - mu) / sd
    Y = y[:, None]

    ri = np.random.default_rng(config["initSeed"])
    H = config["hidden"]
    s = config["initScale"]
    P0 = {"W1": ri.normal(0, s, (2, H)), "b1": ri.normal(0, s, H), "W2": ri.normal(0, s, (H, 1)), "b2": ri.normal(0, s, 1)}

    # One application.
    ex = config["example"]
    xe = ((np.array([ex["minutes"], ex["changes"]]) - mu) / sd)[None, :]
    ye = np.array([[1.0]])
    h0, p0 = forward(P0, xe)
    G, inner = backward(P0, xe, ye)
    P1 = step(P0, G, config["lrExample"])
    h1, p1 = forward(P1, xe)

    # Full training (batch gradient descent).
    P = {k: v.copy() for k, v in P0.items()}
    losses, accs = [], []
    for ep in range(config["epochs"] + 1):
        _, pa = forward(P, X)
        losses.append(loss(pa, Y))
        accs.append(float(((pa >= 0.5) == (Y > 0.5)).mean()))
        if ep < config["epochs"]:
            Ga, _ = backward(P, X, Y)
            P = step(P, Ga, config["lr"])
    every = config["plotEvery"]
    lossPlot = [[e, losses[e]] for e in range(0, config["epochs"] + 1, every)]

    def flat(Q):
        return {k: np.asarray(v).ravel().tolist() for k, v in Q.items()}

    return {
        "provenance": provenance(),
        "config": config,
        "n": n,
        "nFollowUp": int(y.sum()),
        "nHidden": H,
        "nWeights": int(2 * H + H),
        "nParams": int(2 * H + H + H + 1),
        "mean": mu.tolist(), "std": sd.tolist(),
        "example": {"minutes": ex["minutes"], "changes": ex["changes"], "x": xe[0].tolist(), "y": 1},
        "P0": flat(P0), "P1": flat(P1), "G": flat(G),
        "h0": h0[0].tolist(), "h1": h1[0].tolist(),
        "p0": float(p0[0, 0]), "p1": float(p1[0, 0]),
        "loss0": loss(p0, ye), "loss1": loss(p1, ye),
        "blameOut": float(inner["dz2"][0, 0]),
        "blameHidden": inner["dz1"][0].tolist(),
        "epochs": config["epochs"],
        "lossStart": losses[0], "lossEnd": losses[-1],
        "accStart": accs[0], "accuracy": accs[-1],
        "baseRate": float(max(y.mean(), 1 - y.mean())),
        "lossPlot": lossPlot,
        "Pend": flat(P),
        "_X": X.tolist(), "_y": y.tolist(),
    }
