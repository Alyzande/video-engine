"""Train/test split and data leakage lesson data.

Run:  python3 compute/run.py leak
Out:  data/generated/leak.json

- rows:      a small table of customers (signup date order, splits: random, by date, train/validation/test).
- overfit:   a degree-(n−1) polynomial through n training points (exact fit) vs fresh test points from the
             same curve: training error ≈ 0, test error large.
- scaling:   monthly spend for training rows and later test rows (prices rose). The mean used for
             scaling differs if test rows leak into it.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance

CONFIG = {
    "seed": 20261217,
    "rows": 16,
    "testShare": 0.25,
    "valShare": 0.2,
    "overfit": {"seed": 33, "nTrain": 9, "nTest": 12, "noise": 0.35, "xRange": [0.0, 10.0]},
    "scaling": {"seed": 5, "nTrain": 30, "nTest": 10, "trainMean": 42.0, "testMean": 58.0, "sd": 9.0},
}


# Russian variant: the same customers in roubles (money ×100); see linreg.VARIANTS.
VARIANTS = {"ru": {"config": {**CONFIG, "money": 100.0}}}


def truth(x):
    return 2.0 + 0.8 * np.sin(x * 0.7) + 0.12 * x


def build(config: dict = CONFIG) -> dict:
    rng = np.random.default_rng(config["seed"])
    n = config["rows"]
    n_test = round(n * config["testShare"])
    n_val = round(n * config["valShare"])
    # Rows are listed in date order (row 0 oldest).
    random_split = np.zeros(n, dtype=int)
    random_split[rng.choice(n, n_test, replace=False)] = 2
    time_split = np.zeros(n, dtype=int)
    time_split[n - n_test:] = 2
    three = np.zeros(n, dtype=int)
    perm = rng.permutation(n)
    three[perm[:n_test]] = 2
    three[perm[n_test:n_test + n_val]] = 1

    # Display columns: signup month (date order), plan, monthly spend, and whether the customer left.
    # "Account closed" only has a value for customers who left: the leaky column.
    month = np.round(np.linspace(0, 23, n)).astype(int)
    signup = [f"{2024 + m // 12}-{m % 12 + 1:02d}" for m in month]
    plan = rng.integers(0, 2, n)
    m = float(config.get("money", 1.0))
    spend = (np.round(rng.uniform(15, 80, n)) * m).astype(int)
    left = np.zeros(n, dtype=int)
    left[rng.choice(n, n // 3, replace=False)] = 1
    closed = [None if not left[i] else (lambda m: f"{2024 + m // 12}-{m % 12 + 1:02d}")(int(min(month[i] + rng.integers(2, 9), 35)))
              for i in range(n)]

    o = config["overfit"]
    rng = np.random.default_rng([config["seed"], o["seed"]])
    xr = o["xRange"]
    # Evenly spread training points (bunched points make an exact-fit polynomial swing wildly).
    xtr = np.linspace(xr[0] + 0.5, xr[1] - 0.5, o["nTrain"]) + rng.uniform(-0.25, 0.25, o["nTrain"])
    ytr = truth(xtr) + rng.normal(0, o["noise"], o["nTrain"])
    xte = np.sort(rng.uniform(xtr.min(), xtr.max(), o["nTest"]))
    yte = truth(xte) + rng.normal(0, o["noise"], o["nTest"])
    # Exact interpolation (Lagrange through the training points), evaluated on a fine grid.
    coef = np.polynomial.polynomial.polyfit(xtr, ytr, o["nTrain"] - 1)
    grid = np.linspace(xtr.min(), xtr.max(), 240)
    curve = np.polynomial.polynomial.polyval(grid, coef)
    train_mse = float(np.mean((np.polynomial.polynomial.polyval(xtr, coef) - ytr) ** 2))
    test_mse = float(np.mean((np.polynomial.polynomial.polyval(xte, coef) - yte) ** 2))
    simple = np.polynomial.polynomial.polyfit(xtr, ytr, 1)
    simple_test_mse = float(np.mean((np.polynomial.polynomial.polyval(xte, simple) - yte) ** 2))

    s = config["scaling"]
    rng = np.random.default_rng([config["seed"], s["seed"]])
    tr = np.round(rng.normal(s["trainMean"], s["sd"], s["nTrain"]), 1) * m
    te = np.round(rng.normal(s["testMean"], s["sd"], s["nTest"]), 1) * m
    mean_train = float(tr.mean())
    mean_all = float(np.concatenate([tr, te]).mean())

    # Plot range from the data; the curve may leave it (it is clipped on screen).
    ylo = float(min(ytr.min(), yte.min()))
    yhi = float(max(ytr.max(), yte.max()))
    pad = (yhi - ylo) * 0.35
    return {
        "provenance": provenance(),
        "config": config,
        "rows": {"n": n, "random": random_split, "time": time_split, "three": three, "nTest": n_test, "nVal": n_val,
                 "signup": signup, "plan": plan, "spend": spend, "left": left, "closed": closed},
        "overfit": {
            "train": np.column_stack([xtr, ytr]), "test": np.column_stack([xte, yte]),
            "curve": np.column_stack([grid, curve]),
            "domain": {"x": xr, "y": [ylo - pad, yhi + pad]},
            "trainMse": train_mse, "testMse": test_mse, "simpleTestMse": simple_test_mse,
        },
        "scaling": {
            "train": tr, "test": te, "meanTrain": mean_train, "meanAll": mean_all,
            "trainPoints": np.column_stack([tr, np.zeros_like(tr)]), "testPoints": np.column_stack([te, np.zeros_like(te)]),
            "domain": {"x": [10.0 * m, 90.0 * m], "y": [-1.0, 1.0]},
            "ticks": [int(t * m) for t in (20, 40, 60, 80)],
            "spendMax": int(90 * m),
        },
    }
