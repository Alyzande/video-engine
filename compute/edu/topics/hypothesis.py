"""Hypothesis tests and p-values lesson data.

Run:  python3 compute/run.py hypothesis
Out:  data/generated/hypothesis.json

An online plant shop splits visitors at random between its old and new checkout page. The counts
(`nEach` visitors per page, `buyA` and `buyB` buyers) are made up for teaching.

- Permutation test: pool every visitor, deal them into two random groups of `nEach`, and record the
  gap in buying rate (new - old), `nShuffles` times. The two-sided p-value is the share of shuffles
  with a gap at least as big as the real one (either direction).
- The usual two-proportion z-test is computed alongside, for the LinkedIn post.
- Effect size: the gap with a 95% interval (normal approximation), per 1,000 visitors.
- Many tests: `nTests` simulated A/A tests (both pages identical, rate `aaRate`), each z-tested.
- Small test (bars every 200 / nSmall percentage points, the spacing of possible gaps): the same buying rates with only `nSmall` visitors per page, permutation-tested.
"""
from __future__ import annotations

import math

import numpy as np

from edu.common import provenance

CONFIG = {
    "seed": 1,
    "nEach": 8000,
    "buyA": 240,
    "buyB": 288,
    "nShuffles": 10000,
    "binWidth": 0.025,  # percentage points: one bar per possible gap
    "binRange": 1.5,
    "nTests": 20,
    "aaRate": 0.033,
    "aaSeed": 2,
    "nSmall": 1000,
    "alpha": 0.05,
}


def shuffle_gaps(n_each: int, buyers: int, shuffles: int, r) -> np.ndarray:
    """Gap in buying rate (percentage points) between two random halves of the pooled visitors.

    Dealing the pooled visitors at random puts a hypergeometric number of the buyers into the first half."""
    a = r.hypergeometric(buyers, 2 * n_each - buyers, n_each, size=shuffles)
    b = buyers - a
    return (b - a) / n_each * 100


def p_two_sided(gaps: np.ndarray, observed: float) -> float:
    return float(np.mean(np.abs(gaps) >= abs(observed) - 1e-9))


def z_test(a: int, b: int, n: int) -> tuple[float, float]:
    pa, pb = a / n, b / n
    pool = (a + b) / (2 * n)
    se = math.sqrt(pool * (1 - pool) * 2 / n)
    z = (pb - pa) / se
    return z, math.erfc(abs(z) / math.sqrt(2))


def hist(gaps: np.ndarray, width: float, rng: float) -> dict:
    """Counts at each possible gap. Gaps fall on a lattice (multiples of `width`), so each bar is one value."""
    centres = np.round(np.arange(-rng, rng + width / 2, width), 6)
    counts = [int(np.sum(np.abs(gaps - c) < width / 2)) for c in centres]
    return {"centres": [float(c) for c in centres], "counts": counts, "width": width, "total": int(len(gaps))}


def build(config: dict = CONFIG) -> dict:
    r = np.random.default_rng(config["seed"])
    n, a, b = config["nEach"], config["buyA"], config["buyB"]
    gap = (b - a) / n * 100
    gaps = shuffle_gaps(n, a + b, config["nShuffles"], r)
    p = p_two_sided(gaps, gap)
    z, pz = z_test(a, b, n)

    pa, pb = a / n, b / n
    se = math.sqrt(pa * (1 - pa) / n + pb * (1 - pb) / n)
    lift = (pb - pa) * 1000
    ci = 1.96 * se * 1000

    # Many tests of changes that do nothing.
    ra = np.random.default_rng(config["aaSeed"])
    aa = []
    for _ in range(config["nTests"]):
        x, y = ra.binomial(n, config["aaRate"], 2)
        aa.append(round(z_test(int(x), int(y), n)[1], 3))

    # Small test with the same rates.
    ns = config["nSmall"]
    sa, sb = round(pa * ns), round(pb * ns)
    gaps_small = shuffle_gaps(ns, sa + sb, config["nShuffles"], r)
    gap_small = (sb - sa) / ns * 100
    p_small = p_two_sided(gaps_small, gap_small)

    return {
        "nEach": n,
        "nTotal": 2 * n,
        "buyA": a, "buyB": b, "buyers": a + b,
        "rateA": round(pa, 4), "rateB": round(pb, 4),
        "gap": round(gap, 2),
        "nShuffles": config["nShuffles"],
        "shuffles": hist(gaps, config["binWidth"], config["binRange"]),
        "shuffleSd": round(float(gaps.std()), 3),
        "p": round(p, 3),
        "z": round(z, 2),
        "pZ": round(pz, 3),
        "alpha": config["alpha"],
        "lift": round(lift, 1),
        "ci": round(ci, 1),
        "ciLo": round(lift - ci, 1),
        "ciHi": round(lift + ci, 1),
        "aa": aa,
        "aaSig": int(sum(1 for v in aa if v < config["alpha"])),
        "nSmall": ns,
        "smallA": sa, "smallB": sb,
        "gapSmall": round(gap_small, 2),
        "pSmall": round(p_small, 2),
        "shufflesSmall": hist(gaps_small, 200 / ns, config["binRange"] * 2),
        "config": config,
        "provenance": provenance(),
    }
