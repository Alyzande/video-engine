"""Principal component analysis lesson data.

Run:  python3 compute/run.py pca
Out:  data/generated/pca.json

- people:  height and arm span (cm) for a sample of adults (synthetic; arm span ≈ height). Two columns that
           say almost the same thing. PCA by eigen-decomposition of the covariance matrix; the spread of
           the projections onto a line at every angle (the readout while the line turns).
- digits:  scikit-learn's handwritten digits (1,797 images, 8×8 pixels = 64 columns, real data).
           Variance explained per component, cumulative share, 2-D projection of a few digit classes,
           and the first component's 64 weights.
- scaling: customers' annual spend (£) and discount use (%), with PC1 found on raw vs standardised
           columns.
- curve:   points along an arc: the straight PC1 line misses the bend.
"""
from __future__ import annotations

import numpy as np
from sklearn.datasets import load_digits

from edu.common import provenance

CONFIG = {
    "seed": 20261219,
    "people": {"n": 60, "heightMean": 171.0, "heightSd": 9.0, "spanNoise": 3.2, "angleStep": 1},
    "digits": {"bars": 20, "keep": 10, "classes": [0, 1, 4, 6], "perClass": 45},
    "scaling": {"n": 60, "spendMean": 2400.0, "spendSd": 700.0, "discMean": 30.0, "discSd": 10.0, "corr": 0.55},
    "curve": {"n": 40},
}


def pca(X: np.ndarray):
    """Return (mean, components as rows, variances) sorted by variance; each component's sign makes its weights sum positive."""
    mu = X.mean(axis=0)
    C = np.cov(X - mu, rowvar=False)
    w, V = np.linalg.eigh(C)
    order = np.argsort(w)[::-1]
    w, V = w[order], V[:, order].T
    V = V * np.where(V.sum(axis=1) < 0, -1.0, 1.0)[:, None]
    return mu, V, np.clip(w, 0, None)


def angle_deg(v) -> float:
    return float(np.degrees(np.arctan2(v[1], v[0])) % 180)


def build(config: dict = CONFIG) -> dict:
    rng = np.random.default_rng(config["seed"])

    # People: height and arm span.
    p = config["people"]
    h = rng.normal(p["heightMean"], p["heightSd"], p["n"])
    span = h + rng.normal(0.0, p["spanNoise"], p["n"])
    P = np.round(np.column_stack([h, span]), 1)
    mu, V, var = pca(P)
    a1 = angle_deg(V[0])
    # Whole degrees plus PC1's own angle, so the readout is exact when the line settles there.
    angles = np.unique(np.append(np.arange(0, 180 + p["angleStep"], p["angleStep"], dtype=float), round(a1, 6)))
    Xc = P - mu
    sweep_sd = [float(np.std(Xc @ np.array([np.cos(np.radians(t)), np.sin(np.radians(t))]), ddof=1)) for t in angles]
    proj1 = Xc @ V[0]
    people = {
        "points": P, "mean": mu, "pc1": V[0], "pc2": V[1], "variance": var, "share": var / var.sum(),
        "angle1": a1, "angle2": a1 + 90.0, "sdPc1": float(np.sqrt(var[0])), "sdPc2": float(np.sqrt(var[1])),
        "sweep": {"angle": angles, "sd": sweep_sd}, "projections": proj1,
        "domain": {"x": [140.0, 200.0], "y": [140.0, 200.0]},
    }

    # Digits (real data).
    d = config["digits"]
    X, y = load_digits(return_X_y=True)
    dmu, DV, dvar = pca(X)
    share = dvar / dvar.sum()
    cum = np.cumsum(share)
    Z = (X - dmu) @ DV[:2].T
    pick = []
    for c in d["classes"]:
        idx = np.flatnonzero(y == c)
        pick.extend(rng.choice(idx, d["perClass"], replace=False).tolist())
    pick = np.array(sorted(pick))
    zs = Z[pick]
    centres = [Z[y == c].mean(axis=0) for c in d["classes"]]
    pad = 4.0
    digits = {
        "n": int(X.shape[0]), "columns": int(X.shape[1]),
        "share": share[: d["bars"]], "cumulative": cum[: d["bars"]], "keep": d["keep"], "keepShare": float(cum[d["keep"] - 1]),
        "points": zs, "labels": [d["classes"].index(int(c)) for c in y[pick]], "classes": d["classes"], "centres": centres,
        "domain": {"x": [float(zs[:, 0].min() - pad), float(zs[:, 0].max() + pad)], "y": [float(zs[:, 1].min() - pad), float(zs[:, 1].max() + pad)]},
        "pc1Weights": DV[0], "example": X[pick[0]], "exampleLabel": int(y[pick[0]]),
    }

    # Scaling: pounds swamp percentages.
    s = config["scaling"]
    z1 = rng.normal(size=s["n"])
    z2 = s["corr"] * z1 + np.sqrt(1 - s["corr"] ** 2) * rng.normal(size=s["n"])
    S = np.column_stack([np.round(s["spendMean"] + s["spendSd"] * z1), np.round(np.clip(s["discMean"] + s["discSd"] * z2, 0, 100), 1)])
    smu, SV, _ = pca(S)
    sd = S.std(axis=0, ddof=1)
    Zs = (S - smu) / sd
    _, ZV, zvar = pca(Zs)
    # Line through the mean along PC1, in each plot's own units.
    scaling = {
        "raw": S, "rawMean": smu, "rawPc1": SV[0], "rawSlope": float(SV[0][1] / SV[0][0]), "rawIntercept": float(smu[1] - SV[0][1] / SV[0][0] * smu[0]),
        "std": Zs, "stdPc1": ZV[0], "stdSlope": float(ZV[0][1] / ZV[0][0]), "stdIntercept": 0.0,
        "rawWeights": SV[0], "stdWeights": ZV[0], "stdShare": float(zvar[0] / zvar.sum()),
        "rawDomain": {"x": [0.0, 4800.0], "y": [0.0, 60.0]}, "stdDomain": {"x": [-3.2, 3.2], "y": [-3.2, 3.2]},
    }

    # A bend PCA's straight line cannot follow.
    c = config["curve"]
    t = np.linspace(-1.2, 1.2, c["n"])
    A = np.column_stack([3 * np.sin(t), 3 * np.cos(t) - 2]) + rng.normal(0, 0.08, (c["n"], 2))
    cmu, CV, _ = pca(A)
    curve = {"points": A, "slope": float(CV[0][1] / CV[0][0]), "intercept": float(cmu[1] - CV[0][1] / CV[0][0] * cmu[0]),
             "domain": {"x": [-3.5, 3.5], "y": [-1.5, 2.0]}}

    return {"provenance": provenance(), "config": config, "people": people, "digits": digits, "scaling": scaling, "curve": curve}
