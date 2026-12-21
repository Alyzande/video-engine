"""Linear regression lesson data: every number the linear regression video shows comes from here.

Run:  python3 compute/run.py linreg
Out:  data/generated/linreg.json

Synthetic teaching data: flats, floor area (m²) against monthly rent (£). The least-squares
fit is computed in closed form and cross-checked against NumPy and scikit-learn in the tests.
The gradient descent lesson reuses this dataset, so both videos show the same flats.
"""
from __future__ import annotations

import numpy as np

from edu.common import nice_domain, provenance

CONFIG = {
    "seed": 20261213,
    "flats": {"n": 40, "areaRange": [32.0, 108.0], "baseRent": 420.0, "perM2": 14.5, "noiseSd": 115.0},
    "predictAt": 75.0,
    # Slopes visited in the "searching" scene, as offsets from the best slope (£/m²);
    # the line pivots about the mean point, so the intercept follows the slope.
    "searchOffsets": [-7.0, 6.0, -4.0, 3.0, -1.5, 0.0],
    "outlier": {"area": 100.0, "rent": 380.0},  # a badly mis-recorded flat for the limitations scene
    "curve": {"n": 30, "xRange": [0.0, 10.0], "a": 2.0, "b": -1.6, "c": 0.22, "noiseSd": 0.6},
    "extrapolateTo": 250.0,
}


def ols(x: np.ndarray, y: np.ndarray) -> tuple[float, float]:
    """Closed-form least squares for y ≈ intercept + slope·x."""
    xm, ym = x.mean(), y.mean()
    slope = float(((x - xm) * (y - ym)).sum() / ((x - xm) ** 2).sum())
    return slope, float(ym - slope * xm)


def sse(x, y, slope, intercept) -> float:
    r = y - (intercept + slope * x)
    return float((r ** 2).sum())


# Language variants with a different currency: every money amount is multiplied by "money"
# (the same random draws, so the fit is exactly the English one rescaled; R² is unchanged).
VARIANTS = {"ru": {"config": {**CONFIG, "money": 100.0, "currency": "₽"}}}


def build(config: dict = CONFIG) -> dict:
    m = config.get("money", 1.0)
    rng = np.random.default_rng(config["seed"])
    f = config["flats"]
    x = np.sort(rng.uniform(*f["areaRange"], f["n"]))
    y = m * (f["baseRent"] + f["perM2"] * x + rng.normal(0, f["noiseSd"], f["n"]))
    x, y = np.round(x, 1), np.round(y / (5 * m)) * (5 * m)  # whole m² tenths, rents to the nearest £5

    slope, intercept = ols(x, y)
    fitted = intercept + slope * x
    resid = y - fitted
    s_res = float((resid ** 2).sum())
    s_tot = float(((y - y.mean()) ** 2).sum())
    r2 = 1 - s_res / s_tot

    xm, ym = float(x.mean()), float(y.mean())
    search = []
    for off in config["searchOffsets"]:
        b = slope + off * m
        a = ym - b * xm
        search.append({"slope": b, "intercept": a, "sse": sse(x, y, b, a)})
    grid = np.linspace(slope - 9 * m, slope + 9 * m, 61)
    sse_curve = [[float(b), sse(x, y, b, ym - b * xm)] for b in grid]

    x_new = config["predictAt"]
    y_new = intercept + slope * x_new

    # Limitations: one outlier; a curved pattern; extrapolation.
    o = config["outlier"]
    xo, yo = np.append(x, o["area"]), np.append(y, o["rent"] * m)
    so, io = ols(xo, yo)
    c = config["curve"]
    rng2 = np.random.default_rng(config["seed"] + 1)
    xc = np.sort(rng2.uniform(*c["xRange"], c["n"]))
    yc = c["a"] + c["b"] * xc + c["c"] * xc ** 2 * 3 + rng2.normal(0, c["noiseSd"], c["n"])
    sc, ic = ols(xc, yc)
    x_far = config["extrapolateTo"]

    domain = {"x": [20.0, 120.0], "y": nice_domain(y, pad=0.1, step=250.0 * m)}
    return {
        "provenance": provenance(),
        "config": config,
        "units": {"x": "m²", "y": f"{config.get('currency', '£')} per month"},
        "points": np.column_stack([x, y]),
        "n": int(len(x)),
        "domain": domain,
        "fit": {
            "slope": slope, "intercept": intercept, "sse": s_res, "sst": s_tot, "ssr": s_tot - s_res, "r2": r2,
            "fitted": fitted, "residuals": resid,
            "line": [[domain["x"][0], intercept + slope * domain["x"][0]], [domain["x"][1], intercept + slope * domain["x"][1]]],
            "meanPoint": [xm, ym],
            # SSE of a line pivoting about the mean point is exactly sse + sxx·(b − slope)²,
            # so the animated readout can be computed in closed form at any tilt.
            "sxx": float(((x - xm) ** 2).sum()),
        },
        "search": search,
        "sseCurve": sse_curve,
        # Axis ticks and read-off rounding in the data's currency (the lesson refers to these).
        "ticks": {"y": [1000.0 * m, 1500.0 * m, 2000.0 * m], "yCoarse": [1000.0 * m, 2000.0 * m], "yRound": 10 * m},
        "predict": {"x": x_new, "y": y_new, "yRounded": int(round(y_new / (10 * m)) * (10 * m))},
        "limits": {
            "outlier": {"point": [o["area"], o["rent"] * m], "points": np.column_stack([xo, yo]),
                        "domain": {"x": domain["x"], "y": nice_domain(yo, pad=0.1, step=250.0 * m)}, "slope": so, "intercept": io, "slopeChange": so - slope},
            "curve": {"points": np.column_stack([xc, yc]), "slope": sc, "intercept": ic,
                      "domain": {"x": nice_domain(xc, step=1.0), "y": nice_domain(yc, step=1.0)}},
            "extrapolate": {"x": x_far, "y": intercept + slope * x_far, "dataMaxX": float(x.max()),
                            "domain": {"x": [0.0, 260.0], "y": [0.0, 4500.0 * m]}},
        },
    }
