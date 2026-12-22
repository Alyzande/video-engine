"""Feature scaling lesson data.

Run:  python3 compute/run.py scaling
Out:  data/generated/scaling.json

Synthetic used cars: mileage (miles) and age (years), plus asking price. One target car and two
planted candidates: A has almost the same mileage but is much older; B is a little further in miles
but the same age. Nearest neighbour by plain distance in raw units picks A; after standardising
(subtract mean, divide by standard deviation) it picks B. The script checks both over all cars.

Gradient descent on the price model (mean squared error) with mileage in thousands of miles and age in
years, unscaled vs standardised, each run at its best fixed learning rate 1/(λmax + λmin); steps are
counted until the remaining error is under 1% of where it started. Min-max scaling of mileage with and
without one very high-mileage taxi.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance
from edu.topics.gd import ellipses, gd_quadratic

CONFIG = {
    "seed": 20261223,
    "n": 40,  # including target, A and B
    "miles": [6000, 95000],
    "milesPerYear": 7500, "maxMilesPerYear": 25000, "milesNoise": 26000,
    "target": [42000, 5.0], "candA": [42400, 11.0], "candB": [45200, 5.2],
    "price": {"base": 17500.0, "perThousand": -70.0, "perYear": -650.0, "noise": 900.0},
    "gd": {"tolerance": 0.01, "showSteps": 14, "levels": 6, "maxSteps": 100000},
    "taxi": 310000,
    "xTicks": [0, 25000, 50000, 75000, 100000],
}

# French, German and Russian cars are measured in kilometres: the same cars, with every distance
# multiplied by 1.609344 (the same random draws, rounded the same way), so nearest neighbours,
# standardised values and the taxi's effect match the English video.
KM = 1.609344
_km = {**CONFIG, "distance": KM, "taxi": 500000, "xTicks": [0, 40000, 80000, 120000, 160000]}
VARIANTS = {lang: {"config": _km} for lang in ("fr", "de", "ru")}


def zscore(X):
    mu, sd = X.mean(0), X.std(0, ddof=0)
    return (X - mu) / sd, mu, sd


def nearest(X, i):
    d = np.linalg.norm(X - X[i], axis=1)
    d[i] = np.inf
    return int(np.argmin(d)), d


def steps_to(cov, start, centre, eta, tol, cap):
    w = start.astype(float)
    e0 = (start - centre) @ cov @ (start - centre)
    for k in range(1, cap + 1):
        w = w - eta * 2 * cov @ (w - centre)
        if (w - centre) @ cov @ (w - centre) <= tol * e0:
            return k
    return cap


def build(config: dict = CONFIG) -> dict:
    k = config.get("distance", 1.0)  # 1 for miles; 1.609344 for kilometres
    rng = np.random.default_rng(config["seed"])
    m = config["n"] - 3
    miles = rng.uniform(*config["miles"], m)
    age = miles / config["milesPerYear"] + rng.normal(0, config["milesNoise"] / config["milesPerYear"], m)
    # Keep every car plausible: at most about 25,000 miles a year, and 1 to 13.5 years old.
    age = np.clip(np.maximum(age, miles / config["maxMilesPerYear"]), 1.0, 13.5)
    others = np.column_stack([np.round(miles * k, -2), np.round(age, 1)])
    planted = [[float(np.round(c[0] * k, -2)), c[1]] for c in (config["target"], config["candA"], config["candB"])]
    X = np.vstack([planted, others])
    T, A, B = 0, 1, 2

    raw_nn, raw_d = nearest(X, T)
    Z, mu, sd = zscore(X)
    std_nn, std_d = nearest(Z, T)

    pr = config["price"]
    price = np.round(pr["base"] + pr["perThousand"] / k * X[:, 0] / 1000 + pr["perYear"] * X[:, 1] + rng.normal(0, pr["noise"], len(X)), -1)

    # Gradient descent, unscaled (thousands of miles or km, years) vs standardised; both start from zero weights.
    g = config["gd"]
    yc = price - price.mean()

    def case(F):
        Fc = F - F.mean(0)
        cov = Fc.T @ Fc / len(F)
        w_star = np.linalg.solve(cov, Fc.T @ yc / len(F))
        lam = np.linalg.eigvalsh(cov)
        eta = 1.0 / (lam[0] + lam[-1])
        start = np.zeros(2)
        steps = steps_to(cov, start, w_star, eta, g["tolerance"], g["maxSteps"])
        path = gd_quadratic(cov, start, w_star, eta, g["showSteps"])
        c_max = float((start - w_star) @ cov @ (start - w_star)) * 1.15
        ell = ellipses(cov, c_max, g["levels"])
        half = max(ell[-1]["rx"], ell[-1]["ry"]) * 1.05
        return {"centre": w_star, "start": start, "eta": eta, "condition": float(lam[-1] / lam[0]), "steps": int(steps),
                "path": path, "ellipses": ell, "domain": {"x": [w_star[0] - half, w_star[0] + half], "y": [w_star[1] - half, w_star[1] + half]}}

    F_raw = np.column_stack([X[:, 0] / 1000, X[:, 1]])
    unscaled = case(F_raw)
    scaled = case((F_raw - F_raw.mean(0)) / F_raw.std(0))

    # Min-max scaling of mileage, without and with one taxi.
    mm = (X[:, 0] - X[:, 0].min()) / (X[:, 0].max() - X[:, 0].min())
    withTaxi = np.append(X[:, 0], config["taxi"])
    mm2 = (withTaxi - withTaxi.min()) / (withTaxi.max() - withTaxi.min())

    return {
        "provenance": provenance(),
        "config": config,
        "n": len(X), "cars": X, "price": price,
        "target": T, "candA": A, "candB": B,
        "rawNearest": raw_nn, "stdNearest": std_nn,
        "rawDist": {"A": float(raw_d[A]), "B": float(raw_d[B])},
        "stdDist": {"A": float(std_d[A]), "B": float(std_d[B])},
        "mean": mu, "sd": sd, "z": Z,
        "domain": {"x": [0.0, float(config["xTicks"][-1])], "y": [0.0, 14.0]}, "xTicks": config["xTicks"],
        "zDomain": {"x": [-2.6, 2.6], "y": [-2.6, 2.6]},
        "gd": {"unscaled": unscaled, "scaled": scaled},
        "minmax": {"without": mm, "with": mm2[:-1], "taxi": float(mm2[-1]), "maxWithout": float(X[:, 0].max()),
                   "spreadWithout": float(mm.max() - mm.min()), "spreadWith": float(mm2[:-1].max() - mm2[:-1].min())},
    }
