"""Logistic regression lesson data.

Run:  python3 compute/run.py logreg
Out:  data/generated/logreg.json

Synthetic shots at goal (football): distance from goal (m) and whether it scored, drawn from a known
logistic model. The model is refitted by Newton's method (IRLS) on the sample and cross-checked against
scikit-learn in the tests. Also: the least-squares straight line on the same 0/1 data, log loss along the
path from a flat 50% curve to the fit, the odds ratio per metre, the 50% boundary, and a two-input model
(distance and angle off centre) whose boundary is a straight line.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {
    "seed": 20261220,
    "shots": {"stream": 0, "n": 100, "distance": [4.0, 36.0], "true": {"b": 2.2, "w": -0.2}},
    "readAt": 8.0,
    "path": {"steps": 101},
    "two": {"stream": 7, "n": 120, "angle": [0.0, 70.0], "true": {"b": 3.6, "wd": -0.2, "wa": -0.045}},
    "curveGrid": 241,
    "domain": {"x": [0.0, 40.0], "y": [-0.35, 1.15]},
}


def sigmoid(z):
    return 1.0 / (1.0 + np.exp(-z))


def fit_irls(X: np.ndarray, y: np.ndarray, iters: int = 50) -> np.ndarray:
    """Unpenalised logistic regression by Newton's method. X includes a leading column of ones."""
    beta = np.zeros(X.shape[1])
    for _ in range(iters):
        p = sigmoid(X @ beta)
        W = p * (1 - p)
        step = np.linalg.solve(X.T @ (X * W[:, None]), X.T @ (y - p))
        beta = beta + step
        if np.max(np.abs(step)) < 1e-12:
            break
    return beta


def log_loss(y, p) -> float:
    p = np.clip(p, 1e-15, 1 - 1e-15)
    return float(-np.mean(y * np.log(p) + (1 - y) * np.log(1 - p)))


def build(config: dict = CONFIG) -> dict:
    s = config["shots"]
    rng = np.random.default_rng([config["seed"], s["stream"]])
    d = np.round(rng.uniform(*s["distance"], s["n"]), 1)
    y = (rng.random(s["n"]) < sigmoid(s["true"]["b"] + s["true"]["w"] * d)).astype(int)
    X = np.column_stack([np.ones_like(d), d])
    b, w = fit_irls(X, y)
    p = sigmoid(b + w * d)

    # Least-squares straight line on the same 0/1 outcomes.
    ls_w, ls_b = np.polyfit(d, y, 1)
    x0, x1 = config["domain"]["x"]
    zero_at = -ls_b / ls_w  # where the line predicts a 0% chance

    grid = np.linspace(x0, x1, config["curveGrid"])
    curve = np.column_stack([grid, sigmoid(b + w * grid)])

    # From a flat 50% curve (w = b = 0) to the fit, along a straight path in (w, b). Log loss is convex,
    # so it falls all the way along this path.
    ts = np.linspace(0, 1, config["path"]["steps"])
    path_loss = [log_loss(y, sigmoid(t * b + t * w * d)) for t in ts]
    # Penalty per shot at the fit: −log of the probability given to what actually happened.
    penalty = -np.log(np.where(y == 1, p, 1 - p))

    r = config["readAt"]
    two = config["two"]
    rng2 = np.random.default_rng([config["seed"], two["stream"]])
    d2 = np.round(rng2.uniform(*s["distance"], two["n"]), 1)
    a2 = np.round(rng2.uniform(*two["angle"], two["n"]), 1)
    t2 = two["true"]
    y2 = (rng2.random(two["n"]) < sigmoid(t2["b"] + t2["wd"] * d2 + t2["wa"] * a2)).astype(int)
    b2, wd2, wa2 = fit_irls(np.column_stack([np.ones_like(d2), d2, a2]), y2)
    # Boundary p = 0.5:  b + wd·d + wa·a = 0  →  a = −(b + wd·d) / wa
    boundary = {"slope": float(-wd2 / wa2), "intercept": float(-b2 / wa2)}
    acc2 = float(np.mean((sigmoid(b2 + wd2 * d2 + wa2 * a2) >= 0.5) == y2))

    return {
        "provenance": provenance(),
        "config": config,
        "n": int(s["n"]), "goals": int(y.sum()),
        "distance": d, "scored": y,
        "points": np.column_stack([d, y]),
        "fit": {"b": float(b), "w": float(w), "oddsRatio": float(np.exp(w)), "boundary": float(-b / w),
                "logLoss": log_loss(y, p), "accuracy": float(np.mean((p >= 0.5) == y))},
        "line": {"slope": float(ls_w), "intercept": float(ls_b), "zeroAt": float(zero_at),
                 "atMax": float(ls_b + ls_w * x1)},
        "curve": curve,
        "read": {"x": r, "p": float(sigmoid(b + w * r))},
        "path": {"t": ts, "loss": path_loss, "start": log_loss(y, np.full_like(p, 0.5))},
        "penalty": penalty,
        "domain": config["domain"],
        "two": {"distance": d2, "angle": a2, "scored": y2, "points": np.column_stack([d2, a2]), "series": np.where(y2 == 1, 0, 2),
                "b": float(b2), "wd": float(wd2), "wa": float(wa2), "boundary": boundary, "accuracy": acc2,
                "domain": {"x": [0.0, 40.0], "y": [-4.0, 76.0]}},
    }
