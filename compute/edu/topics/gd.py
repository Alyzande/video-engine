"""Gradient descent lesson data: every number and path the gradient descent video shows comes from here.

Run:  python3 compute/run.py gd
Out:  data/generated/gd.json

Uses the same 40 flats as the linear regression video (area m² → rent £/month), loss = mean squared error.

1-D scenes. For a fixed slope b the best intercept puts the line through the mean point, so the
error for every possible slope is exactly the parabola
    L(b) = L* + k·(b − b*)²,   k = Sxx / n,   gradient L'(b) = 2k·(b − b*).
A gradient descent step b ← b − η·L'(b) multiplies the distance to b* by r = 1 − 2kη, so the
learning rates are chosen by their factor r: small (creeps), good (settles), large (|r| > 1, flies off).

2-D scenes. Rent = a + w·z with z the standardised area: the bowl is round (Hessian 2I).
The scaling scene adds a second feature (floor number) and compares the bowl over
(area weight, floor weight) unscaled vs standardised. With centred features the loss is
L* + Δwᵀ C Δw (C = feature covariance), so every contour is an exact ellipse.
"""
from __future__ import annotations

import numpy as np

from edu.common import provenance
from edu.topics import linreg

CONFIG = {
    "seed": 20261214,
    # Scenes 1-5: slope only (line pivots about the mean point).
    "startOffset": -11.0,  # start slope = b* + offset (£/m²): a line that is far too flat
    "curveHalfWidth": 20.0,  # loss curve drawn for b* ± this
    "spinOffsets": [9.0, -8.0, 5.0, -11.0],  # scene 1: the line "looking for a fit"
    "steps": 8,
    "rates": {"small": 0.95, "good": 0.45, "large": -1.18},  # step factor r = 1 − 2kη
    "rateSteps": 6,
    # Scene 6: scaled area, parameters (w, a); start offsets from the optimum.
    "bowl": {"start": [-250.0, -200.0], "eta": 0.1, "slopeTolerance": 0.01},
    # Scene 7: area + floor number.
    "floors": {"max": 20},  # floor number in a city tower block
    "scaling": {"start": [-9.0, -30.0], "unscaledFactor": -0.75, "scaledEta": 0.25, "steps": 12},
    # Scene 8: mini-batch gradient descent on the scene-6 bowl.
    "minibatch": {"batch": 4, "eta": 0.1, "steps": 40},
    "contourLevels": 6,
}


def descend(x0: float, r: float, centre: float, steps: int) -> list[float]:
    """1-D gradient descent on a parabola: the distance to the minimum is multiplied by r each step."""
    out = [x0]
    for _ in range(steps):
        out.append(centre + r * (out[-1] - centre))
    return out


def ellipses(cov: np.ndarray, c_max: float, levels: int) -> list[dict]:
    """Contours ΔwᵀCΔw = c for c spaced so radii grow evenly; rx along the first axis, angle in degrees."""
    vals, vecs = np.linalg.eigh(cov)
    angle = float(np.degrees(np.arctan2(vecs[1, 0], vecs[0, 0])))
    out = []
    for k in range(1, levels + 1):
        c = c_max * (k / levels) ** 2
        out.append({"level": c, "rx": float(np.sqrt(c / vals[0])), "ry": float(np.sqrt(c / vals[1])), "angle": angle})
    return out


def gd_quadratic(cov: np.ndarray, start: np.ndarray, centre: np.ndarray, eta: float, steps: int) -> np.ndarray:
    """Full-batch gradient descent on L = L* + (w − w*)ᵀC(w − w*): w ← w − η·2C(w − w*)."""
    w = [start.astype(float)]
    for _ in range(steps):
        w.append(w[-1] - eta * 2 * cov @ (w[-1] - centre))
    return np.array(w)


# Russian variant: the same flats in roubles (money ×100), see linreg.VARIANTS.
VARIANTS = {"ru": {"config": {**CONFIG, "money": 100.0}}}


def build(config: dict = CONFIG) -> dict:
    m = config.get("money", 1.0)  # every money amount (rent, £/m² offsets) is multiplied by this
    base = linreg.build({**linreg.CONFIG, "money": m}) if m != 1.0 else linreg.build()
    pts = np.asarray(base["points"], dtype=float)
    x, y = pts[:, 0], pts[:, 1]
    n = len(x)
    xm, ym = float(x.mean()), float(y.mean())
    f = base["fit"]
    b_star, a_star = f["slope"], f["intercept"]
    k = f["sxx"] / n
    l_star = f["sse"] / n
    loss = lambda b: l_star + k * (b - b_star) ** 2  # noqa: E731
    pivot = lambda b: ym - b * xm  # noqa: E731  best intercept for slope b

    # ---- 1-D: loss curve, steps, learning rates
    hw = config["curveHalfWidth"] * m
    b0 = b_star + config["startOffset"] * m
    r_good = config["rates"]["good"]
    steps = descend(b0, r_good, b_star, config["steps"])
    eta = {name: (1 - r) / (2 * k) for name, r in config["rates"].items()}
    rate_runs = {name: descend(b0, r, b_star, config["rateSteps"]) for name, r in config["rates"].items()}
    curve = {
        "parabola": {"min": l_star, "centre": b_star, "k": k},
        "domain": {"x": [b_star - hw, b_star + hw], "y": [0.0, float(np.ceil(loss(b_star + hw) * 1.05 / (10000 * m * m)) * (10000 * m * m))]},
        "start": b0,
        "startGradient": 2 * k * (b0 - b_star),
        "steps": steps,
        "stepIntercepts": [pivot(b) for b in steps],
        "eta": eta,
        "rateRuns": rate_runs,
    }
    spin = [{"slope": b_star + o * m, "intercept": pivot(b_star + o * m)} for o in config["spinOffsets"]]

    # ---- 2-D bowl: rent = a + w·z, z standardised → loss = L* + (a − a*)² + (w − w*)²
    sx = float(x.std())
    z = (x - xm) / sx
    X = np.column_stack([z, np.ones(n)])
    theta_star = np.linalg.lstsq(X, y, rcond=None)[0]  # (w*, a*)
    cov2 = X.T @ X / n  # = identity
    bc = config["bowl"]
    start2 = theta_star + np.array(bc["start"]) * m
    path2 = gd_quadratic(cov2, start2, theta_star, bc["eta"], 200)
    slope_err = np.abs(path2[:, 0] - theta_star[0]) / sx  # in £/m²
    n_steps = int(np.argmax(slope_err < bc["slopeTolerance"] * m))
    path2 = path2[: n_steps + 1]
    r2 = float(np.linalg.norm(start2 - theta_star)) * 1.15
    bowl = {
        "centre": theta_star, "start": start2, "path": path2, "steps": n_steps,
        "slopeGap": float(slope_err[n_steps]),
        "finalSlope": float(path2[-1][0] / sx), "exactSlope": b_star,
        "ellipses": ellipses(cov2, r2 ** 2, config["contourLevels"]),
        "domain": {"x": [theta_star[0] - r2, theta_star[0] + r2], "y": [theta_star[1] - r2, theta_star[1] + r2]},
    }

    # ---- 2-D scaling: centred features area (m²) and floor number
    rng = np.random.default_rng(config["seed"])
    floor = rng.integers(0, config["floors"]["max"] + 1, n).astype(float)
    F = np.column_stack([x, floor])
    Fc = F - F.mean(0)
    yc = y - ym
    sc = config["scaling"]

    def scaling_case(feats: np.ndarray, start_off: np.ndarray, eta: float | None, factor: float | None) -> dict:
        cov = feats.T @ feats / n
        w_star = np.linalg.solve(cov, feats.T @ yc / n)
        lam = np.linalg.eigvalsh(cov)
        if eta is None:  # set by the step factor along the steep direction
            eta = (1 - factor) / (2 * lam[-1])
        start = w_star + start_off
        path = gd_quadratic(cov, start, w_star, eta, sc["steps"])
        c_max = float((start - w_star) @ cov @ (start - w_star)) * 1.3
        ell = ellipses(cov, c_max, config["contourLevels"])
        half = max(ell[-1]["rx"], ell[-1]["ry"]) * 1.08
        return {"centre": w_star, "start": start, "path": path, "eta": eta, "condition": float(lam[-1] / lam[0]),
                "ellipses": ell, "domain": {"x": [w_star[0] - half, w_star[0] + half], "y": [w_star[1] - half, w_star[1] + half]},
                "finalDistance": float(np.linalg.norm(path[-1] - w_star) / np.linalg.norm(start - w_star))}

    sd = Fc.std(0)
    start_off = np.array(sc["start"]) * m
    unscaled = scaling_case(Fc, start_off, None, sc["unscaledFactor"])
    scaled = scaling_case(Fc / sd, start_off * sd, sc["scaledEta"], None)  # the same starting model, rescaled

    # ---- mini-batch on the scene-6 bowl
    mb = config["minibatch"]
    rng_mb = np.random.default_rng(config["seed"] + 1)
    th = start2.copy()
    mpath = [th.copy()]
    for _ in range(mb["steps"]):
        idx = rng_mb.choice(n, mb["batch"], replace=False)
        Xb, yb = X[idx], y[idx]
        grad = 2 * Xb.T @ (Xb @ th - yb) / mb["batch"]
        th = th - mb["eta"] * grad
        mpath.append(th.copy())
    full = gd_quadratic(cov2, start2, theta_star, mb["eta"], mb["steps"])

    return {
        "provenance": provenance(),
        "config": config,
        "points": pts, "n": n, "domain": base["domain"], "ticks": base["ticks"], "meanPoint": [xm, ym],
        "fit": {"slope": b_star, "intercept": a_star, "mse": l_star},
        "spin": spin,
        "curve": curve,
        "bowl": bowl,
        "scaling": {"floor": floor, "areaSd": float(sd[0]), "floorSd": float(sd[1]), "unscaled": unscaled, "scaled": scaled},
        "minibatch": {"path": np.array(mpath), "fullBatchPath": full, "batch": mb["batch"]},
    }
