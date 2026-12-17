"""Optimisers lesson data: gradient descent, SGD, momentum and Adam.

Run:  python3 compute/run.py optim
Out:  data/generated/optim.json

Simulated daily water demand for one supply zone over two years. The model predicts how far
demand sits above or below normal (megalitres a day, Ml/d) from two inputs, left unscaled:
temperature above normal (°C) and rainfall over the past week (cm). Hot weeks tend to be dry, so the
two inputs are linked. Because rainfall varies much less than temperature, the error landscape over
the two weights is a long, narrow valley.

Error = mean squared error / 2 over the days used; the error reported on screen is the root mean
squared error on all days (Ml/d). For a linear model the landscape is an exact quadratic bowl,
so its contours are ellipses: centre = least-squares weights, axes from the eigenvectors of XᵀX/n.

Optimisers (update rules as in scikit-learn's MLP optimisers, checked against them in the tests):
  gradient descent: w -= lr * g (all days)
  SGD:              the same, but g from a random batch of days
  momentum:         v = beta * v - lr * g;  w += v
  Adam:             m, v = moving averages of g and g²; w -= lr * m̂ / (sqrt(v̂) + eps)
The race runs all three stochastic optimisers from the same start on the same batches.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {
    "seed": 20270106,
    "n": 730,
    "tempSd": 4.0,
    "rainSd": 0.3,
    "corr": -0.45,
    "wTemp": 2.0,
    "wRain": -8.0,
    "noiseSd": 1.5,
    "start": [6.0, -1.0],     # [rain weight, temperature weight]
    "batch": 32,
    "steps": 60,
    "lrGd": 0.05,         # plain gradient descent, small steps
    "lrSgdSmall": 0.05,   # SGD with the same small steps as gradient descent
    "lrSgd": 0.1,         # SGD in the race: zigzags across the valley
    "lrZig": 0.112,       # SGD with a bigger learning rate: worse zigzag
    "lrMom": 0.019, "beta": 0.9,
    "lrAdam": 1.0, "beta1": 0.9, "beta2": 0.999, "eps": 1e-8,
    "levels": [1, 2, 4, 8, 16, 32, 64],   # contour levels: error above the best, in (Ml/d)²/2
    "domain": {"x": [-11.0, 8.0], "y": [-2.6, 6.4]},
}


def make_data(config: dict):
    rng = np.random.default_rng(config["seed"])
    n = config["n"]
    z = rng.multivariate_normal([0, 0], [[1, config["corr"]], [config["corr"], 1]], n)
    # Columns: rainfall (weight 1, the flat direction), temperature (weight 2).
    X = np.column_stack([z[:, 1] * config["rainSd"], z[:, 0] * config["tempSd"]])
    X -= X.mean(axis=0)
    y = X @ np.array([config["wRain"], config["wTemp"]]) + rng.normal(0, config["noiseSd"], n)
    y -= y.mean()
    return X, y


def grad(X, y, w):
    return X.T @ (X @ w - y) / len(y)


def loss(X, y, w):
    r = X @ w - y
    return float(r @ r / (2 * len(y)))


def rmse(X, y, w):
    return float(np.sqrt(2 * loss(X, y, w)))


def batches(n, batch, steps, seed):
    rng = np.random.default_rng(seed)
    out, perm = [], np.array([], int)
    while len(out) < steps:
        if len(perm) < batch:
            perm = np.concatenate([perm, rng.permutation(n)])
        out.append(perm[:batch])
        perm = perm[batch:]
    return out


def run(kind, X, y, config, steps, lr, idx=None):
    """Return the path of weights (steps + 1 points). idx: list of batch indices, or None = all days."""
    w = np.array(config["start"], float)
    path = [w.copy()]
    v = np.zeros(2)
    m = np.zeros(2)
    s = np.zeros(2)
    for t in range(steps):
        b = idx[t] if idx is not None else slice(None)
        g = grad(X[b], y[b], w)
        if kind == "momentum":
            v = config["beta"] * v - lr * g
            w = w + v
        elif kind == "adam":
            m = config["beta1"] * m + (1 - config["beta1"]) * g
            s = config["beta2"] * s + (1 - config["beta2"]) * g * g
            # Bias correction folded into the step size, as scikit-learn does.
            lr_t = lr * np.sqrt(1 - config["beta2"] ** (t + 1)) / (1 - config["beta1"] ** (t + 1))
            w = w - lr_t * m / (np.sqrt(s) + config["eps"])
        else:
            w = w - lr * g
        path.append(w.copy())
    return np.array(path)


def build(config: dict = CONFIG) -> dict:
    X, y = make_data(config)
    n = len(y)
    H = X.T @ X / n
    w_best = np.linalg.solve(H, X.T @ y / n)
    lmin = loss(X, y, w_best)
    evals, evecs = np.linalg.eigh(H)  # ascending: evecs[:, 0] = long (flat) axis
    angle = float(np.degrees(np.arctan2(evecs[1, 0], evecs[0, 0])))
    ellipses = [{"level": lv, "a": float(np.sqrt(2 * lv / evals[0])), "b": float(np.sqrt(2 * lv / evals[1]))}
                for lv in config["levels"]]

    steps = config["steps"]
    idx = batches(n, config["batch"], steps, config["seed"] + 1)
    paths = {
        "gd": run("gd", X, y, config, steps, config["lrGd"]),
        "sgd": run("gd", X, y, config, steps, config["lrSgd"], idx),
        "sgdSmall": run("gd", X, y, config, steps, config["lrSgdSmall"], idx),
        "zig": run("gd", X, y, config, steps, config["lrZig"], idx),
        "momentum": run("momentum", X, y, config, steps, config["lrMom"], idx),
        "adam": run("adam", X, y, config, steps, config["lrAdam"], idx),
    }
    err = {k: [rmse(X, y, w) for w in p] for k, p in paths.items()}

    def pts(p):
        return [{"x": float(a), "y": float(b)} for a, b in p]

    corr = float(np.corrcoef(X.T)[0, 1])
    return {
        "provenance": provenance(),
        "config": config,
        "n": n, "batch": config["batch"], "steps": steps,
        "corr": corr,
        "best": {"x": float(w_best[0]), "y": float(w_best[1])},
        "start": {"x": config["start"][0], "y": config["start"][1]},
        "rmseBest": rmse(X, y, w_best), "rmseStart": err["gd"][0],
        "lossBest": lmin,
        "curvature": [float(e) for e in evals],
        "conditionNumber": float(evals[1] / evals[0]),
        "valley": {"cx": float(w_best[0]), "cy": float(w_best[1]), "angle": angle, "ellipses": ellipses},
        "paths": {k: pts(p) for k, p in paths.items()},
        "err": err,
        "errTable": {k: {"x": list(range(steps + 1)), "y": v} for k, v in err.items()},
        "errSGD": err["sgd"][-1], "errMomentum": err["momentum"][-1], "errAdam": err["adam"][-1],
        "errGd": err["gd"][-1], "errZig": err["zig"][-1],
        "domain": config["domain"],
    }
