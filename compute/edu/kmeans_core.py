"""Lloyd's K-means implemented in NumPy so every intermediate state can be exported.

scikit-learn's KMeans does not expose per-iteration states, so this module is the
source of truth for animation. Tests cross-check final results against sklearn.
"""
from __future__ import annotations

from dataclasses import dataclass, field

import numpy as np


@dataclass
class IterationState:
    iteration: int
    centroids: np.ndarray          # centroids used for this assignment step
    assignments: np.ndarray        # nearest-centroid index per point
    wcss: float                    # WCSS of `assignments` w.r.t. `centroids`
    updated_centroids: np.ndarray  # mean of the points assigned to each centroid
    wcss_after_update: float       # WCSS of `assignments` w.r.t. `updated_centroids`
    changed_count: int             # points whose assignment changed vs previous step
    centroid_shift: float          # max Euclidean distance any centroid moved in update
    empty_clusters: list[int] = field(default_factory=list)


@dataclass
class KMeansRun:
    init_centroids: np.ndarray
    iterations: list[IterationState]
    converged: bool
    final_centroids: np.ndarray
    final_assignments: np.ndarray
    inertia: float


def sq_dists(points: np.ndarray, centroids: np.ndarray) -> np.ndarray:
    """(n, k) matrix of squared Euclidean distances."""
    diff = points[:, None, :] - centroids[None, :, :]
    return np.einsum("nkd,nkd->nk", diff, diff)


def assign(points: np.ndarray, centroids: np.ndarray) -> np.ndarray:
    # argmin picks the lowest index on exact ties, matching sklearn's behaviour.
    return np.argmin(sq_dists(points, centroids), axis=1)


def wcss(points: np.ndarray, centroids: np.ndarray, assignments: np.ndarray) -> float:
    diff = points - centroids[assignments]
    return float(np.einsum("nd,nd->", diff, diff))


def per_cluster_wcss(points, centroids, assignments) -> list[float]:
    k = len(centroids)
    out = []
    for j in range(k):
        d = points[assignments == j] - centroids[j]
        out.append(float(np.einsum("nd,nd->", d, d)))
    return out


def update(points: np.ndarray, assignments: np.ndarray, centroids: np.ndarray):
    """Move each centroid to the mean of its points. Empty clusters keep their position."""
    new = centroids.copy()
    empty = []
    for j in range(len(centroids)):
        members = points[assignments == j]
        if len(members) == 0:
            empty.append(j)
        else:
            new[j] = members.mean(axis=0)
    return new, empty


def lloyd(points: np.ndarray, init_centroids: np.ndarray, max_iter: int = 100, tol: float = 0.0) -> KMeansRun:
    """Run Lloyd's algorithm from explicit initial centroids, recording every step.

    Convergence: an assignment step changes no labels (then the update is a no-op),
    or the maximum centroid shift is <= tol.
    """
    centroids = np.asarray(init_centroids, dtype=float).copy()
    states: list[IterationState] = []
    prev = None
    converged = False
    for it in range(max_iter):
        a = assign(points, centroids)
        changed = int(len(a)) if prev is None else int(np.sum(a != prev))
        w = wcss(points, centroids, a)
        new, empty = update(points, a, centroids)
        shift = float(np.max(np.linalg.norm(new - centroids, axis=1)))
        states.append(IterationState(it, centroids.copy(), a.copy(), w, new.copy(),
                                     wcss(points, new, a), changed, shift, empty))
        centroids = new
        if (prev is not None and changed == 0) or shift <= tol:
            converged = True
            break
        prev = a
    final_a = assign(points, centroids)
    return KMeansRun(np.asarray(init_centroids, float), states, converged, centroids,
                     final_a, wcss(points, centroids, final_a))


def kmeans_plus_plus(points: np.ndarray, k: int, rng: np.random.Generator) -> np.ndarray:
    """Standard k-means++ seeding (Arthur & Vassilvitskii, 2007)."""
    n = len(points)
    centres = [points[rng.integers(n)]]
    for _ in range(1, k):
        d2 = np.min(sq_dists(points, np.array(centres)), axis=1)
        total = d2.sum()
        if total == 0:
            centres.append(points[rng.integers(n)])
            continue
        centres.append(points[rng.choice(n, p=d2 / total)])
    return np.array(centres, dtype=float)


def best_of_n(points: np.ndarray, k: int, n_init: int, seed: int) -> KMeansRun:
    """Best (lowest-inertia) of n_init k-means++ initialised runs."""
    rng = np.random.default_rng(seed)
    best = None
    for _ in range(n_init):
        run = lloyd(points, kmeans_plus_plus(points, k, rng))
        if best is None or run.inertia < best.inertia - 1e-12:
            best = run
    return best


def elbow_kneedle(ks: list[int], values: list[float]) -> dict:
    """Heuristic elbow: point of maximum distance below the chord joining first and last points
    of the normalised curve (Satopaa et al., 2011, 'Kneedle', convex decreasing case).

    Also returns an honesty signal: the ratio of the improvement gained by reaching the
    elbow to the improvement gained by going one step past it. A large ratio = a clear elbow.
    """
    x = np.asarray(ks, float)
    y = np.asarray(values, float)
    xn = (x - x[0]) / (x[-1] - x[0])
    yn = (y - y.min()) / (y.max() - y.min())
    chord = 1 - xn                      # line from (0,1) to (1,0)
    gap = chord - yn                    # convex decreasing curve sits below the chord
    i = int(np.argmax(gap))
    gain_in = y[i - 1] - y[i] if i > 0 else float("nan")
    gain_out = y[i] - y[i + 1] if i + 1 < len(y) else float("nan")
    ratio = float(gain_in / gain_out) if gain_out > 0 else float("inf")
    sorted_gaps = np.sort(gap)[::-1]
    return {
        "k": int(x[i]),
        "normalisedGap": [float(g) for g in gap],
        "improvementRatio": ratio,
        "runnerUpGapRatio": float(sorted_gaps[1] / sorted_gaps[0]) if sorted_gaps[0] > 0 else 1.0,
        "confidence": "clear" if ratio >= 3.0 else "ambiguous",
        "method": "kneedle (max gap below chord of normalised curve)",
    }
