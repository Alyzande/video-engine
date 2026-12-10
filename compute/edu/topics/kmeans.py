"""K-means lesson data: every number the K-means video shows comes from here.

Run:  python3 compute/run.py kmeans
Out:  data/generated/kmeans.json
"""
from __future__ import annotations

import numpy as np

from edu.common import adjusted_rand_index, nice_domain, provenance
from edu.kmeans_core import best_of_n, elbow_kneedle, lloyd, per_cluster_wcss

CONFIG = {
    "seed": 20261210,
    "dataset": {
        # Three natural clusters, "unit-free" coordinates for the abstract demo.
        "centres": [[2.6, 6.9], [7.0, 7.1], [4.9, 2.6]],
        "std": [0.85, 0.85, 0.8],
        "perCluster": [20, 20, 20],
    },
    "demoInit": {
        # Initial centroids are drawn uniformly at random inside the data's bounding box.
        # We search seeds in order and keep the first whose run meets these teaching criteria.
        # The states shown are still genuine Lloyd iterations from that start.
        "method": "uniform-random-in-bounding-box",
        "k": 3,
        "minAssignmentSteps": 4,
        "maxAssignmentSteps": 6,
        "requireRecoversTrueGroups": True,
        "maxSeedsTried": 5000,
    },
    "sweep": {"kMin": 1, "kMax": 8, "nInit": 50, "init": "k-means++"},
    "segmentation": {
        # Synthetic customers: visits per month vs average spend per visit (GBP).
        "segments": [
            {"id": "occasional", "visits": [2.0, 0.9], "spend": [28.0, 9.0], "n": 22},
            {"id": "loyal", "visits": [11.0, 1.8], "spend": [34.0, 9.0], "n": 22},
            {"id": "highSpender", "visits": [3.5, 1.2], "spend": [92.0, 12.0], "n": 16},
        ],
        "k": 3,
        "nInit": 10,
    },
    "outlier": {"point": [13.5, 1.0]},
}


def make_blobs(rng, centres, std, counts):
    pts, labels = [], []
    for j, (c, s, n) in enumerate(zip(centres, std, counts)):
        pts.append(rng.normal(c, s, size=(n, 2)))
        labels += [j] * n
    pts = np.vstack(pts)
    labels = np.array(labels)
    order = rng.permutation(len(pts))  # so reveal order does not leak the grouping
    return pts[order], labels[order]


def run_state_dict(run, points):
    prev = [None] + [s.assignments for s in run.iterations[:-1]]
    return [
        {
            "iteration": s.iteration,
            "step": s.iteration + 1,
            "changedIndices": [] if p is None else np.flatnonzero(s.assignments != p),
            "centroids": s.centroids,
            "assignments": s.assignments,
            "wcss": s.wcss,
            "perClusterWcss": per_cluster_wcss(points, s.centroids, s.assignments),
            "updatedCentroids": s.updated_centroids,
            "wcssAfterUpdate": s.wcss_after_update,
            "changedCount": s.changed_count,
            "centroidShift": s.centroid_shift,
            "emptyClusters": s.empty_clusters,
        }
        for s, p in zip(run.iterations, prev)
    ]


def align_labels(pred, ref, k):
    """Relabel `pred` so cluster ids match `ref` where possible (stable colours across scenes)."""
    best = None
    from itertools import permutations

    for perm in permutations(range(k)):
        mapped = np.array([perm[p] for p in pred])
        score = int(np.sum(mapped == ref))
        if best is None or score > best[0]:
            best = (score, perm)
    return best[1]


def find_demo_init(points, true_labels, domain_lo, domain_hi, cfg, seed):
    k = cfg["k"]
    for attempt in range(cfg["maxSeedsTried"]):
        rng = np.random.default_rng([seed, attempt])
        init = rng.uniform(domain_lo, domain_hi, size=(k, 2))
        run = lloyd(points, init)
        steps = len(run.iterations)
        if any(s.empty_clusters for s in run.iterations):
            continue
        if not (cfg["minAssignmentSteps"] <= steps <= cfg["maxAssignmentSteps"]):
            continue
        if cfg["requireRecoversTrueGroups"] and adjusted_rand_index(run.final_assignments, true_labels) < 1.0:
            continue
        return attempt, init, run
    raise RuntimeError("No initialisation met the teaching criteria; relax demoInit settings.")


def build(config: dict = CONFIG) -> dict:
    seed = config["seed"]
    ds = config["dataset"]
    rng = np.random.default_rng(seed)
    points, true_labels = make_blobs(rng, ds["centres"], ds["std"], ds["perCluster"])
    lo, hi = points.min(axis=0), points.max(axis=0)

    attempt, init, run = find_demo_init(points, true_labels, lo, hi, config["demoInit"], seed)

    # Relabel so the demo's final cluster j corresponds to true group j (consistent colours).
    k = config["demoInit"]["k"]
    perm = align_labels(run.final_assignments, true_labels, k)
    inv = np.argsort(perm)
    init = init[inv]
    run = lloyd(points, init)  # identical run, centroids re-ordered

    # True group means (the "+" markers in the Objective scene).
    true_means = np.array([points[true_labels == j].mean(axis=0) for j in range(k)])

    sw = config["sweep"]
    sweep = []
    for kk in range(sw["kMin"], sw["kMax"] + 1):
        r = best_of_n(points, kk, sw["nInit"], seed + kk)
        if kk == k:
            p = align_labels(r.final_assignments, true_labels, k)
            inv_k = np.argsort(p)
            r = lloyd(points, r.final_centroids[inv_k])
        sweep.append({"k": kk, "centroids": r.final_centroids, "assignments": r.final_assignments,
                      "wcss": r.inertia, "iterations": len(r.iterations)})
    ks = [s["k"] for s in sweep]
    wc = [s["wcss"] for s in sweep]
    elbow = elbow_kneedle(ks, wc)
    elbow["series"] = [{"k": a, "wcss": b} for a, b in zip(ks, wc)]
    elbow["points"] = [[a, b] for a, b in zip(ks, wc)]
    elbow["yDomain"] = [0.0, float(np.ceil(max(wc) * 1.08 / 50.0) * 50.0)]
    elbow["relativeDrop"] = [None] + [(wc[i - 1] - wc[i]) / wc[i - 1] for i in range(1, len(wc))]

    # Outlier sensitivity: same data plus one extreme point, same initial centroids.
    outlier = np.array(config["outlier"]["point"], float)
    pts_o = np.vstack([points, outlier])
    run_o = lloyd(pts_o, run.final_centroids)
    shift_o = np.linalg.norm(run_o.final_centroids - run.final_centroids, axis=1)

    seg = segmentation(config["segmentation"], seed)

    return {
        **provenance(),
        "topic": "ml.unsupervised.kmeans",
        "config": config,
        "points": points,
        "trueLabels": true_labels,
        "trueMeans": true_means,
        "domain": {"x": nice_domain(points[:, 0]), "y": nice_domain(points[:, 1])},
        "demo": {
            "k": k,
            "init": {"method": config["demoInit"]["method"], "seedAttempt": attempt, "centroids": init},
            "iterations": run_state_dict(run, points),
            "centroidHistory": [run.iterations[0].centroids] + [s.updated_centroids for s in run.iterations],
            "converged": run.converged,
            "assignmentSteps": len(run.iterations),
            "finalCentroids": run.final_centroids,
            "finalAssignments": run.final_assignments,
            "finalWcss": run.inertia,
            "adjustedRandIndexVsTrue": adjusted_rand_index(run.final_assignments, true_labels),
        },
        "sweep": sweep,
        "elbow": elbow,
        "outlier": {
            "point": outlier,
            "centroids": run_o.final_centroids,
            "assignments": run_o.final_assignments,
            "centroidShift": shift_o,
            "wcss": run_o.inertia,
        },
        "segmentation": seg,
    }


def segmentation(cfg: dict, seed: int) -> dict:
    rng = np.random.default_rng([seed, 99])
    pts, labels = [], []
    for j, s in enumerate(cfg["segments"]):
        v = np.clip(rng.normal(s["visits"][0], s["visits"][1], s["n"]), 0.5, None)
        m = np.clip(rng.normal(s["spend"][0], s["spend"][1], s["n"]), 3.0, None)
        pts.append(np.column_stack([v, m]))
        labels += [j] * s["n"]
    pts = np.vstack(pts)
    labels = np.array(labels)
    order = rng.permutation(len(pts))
    pts, labels = pts[order], labels[order]

    k = cfg["k"]
    raw = best_of_n(pts, k, cfg["nInit"], seed + 1000)
    mean, std = pts.mean(axis=0), pts.std(axis=0)
    z = (pts - mean) / std
    scaled = best_of_n(z, k, cfg["nInit"], seed + 2000)

    def aligned(r, data):
        p = align_labels(r.final_assignments, labels, k)
        return lloyd(data, r.final_centroids[np.argsort(p)])

    raw = aligned(raw, pts)
    scaled = aligned(scaled, z)
    return {
        "features": ["visitsPerMonth", "spendPerVisitGBP"],
        "segmentIds": [s["id"] for s in cfg["segments"]],
        "points": pts,
        "trueLabels": labels,
        "domain": {"x": [0.0, float(np.ceil(pts[:, 0].max() + 1))], "y": [0.0, float(np.ceil(pts[:, 1].max() / 10 + 1) * 10)]},
        "scaling": {"mean": mean, "std": std},
        "raw": {"centroids": raw.final_centroids, "assignments": raw.final_assignments, "wcss": raw.inertia,
                "adjustedRandIndexVsTrue": adjusted_rand_index(raw.final_assignments, labels)},
        "standardised": {
            "centroidsZ": scaled.final_centroids,
            "centroids": scaled.final_centroids * std + mean,
            "assignments": scaled.final_assignments,
            "wcssZ": scaled.inertia,
            "adjustedRandIndexVsTrue": adjusted_rand_index(scaled.final_assignments, labels),
        },
    }
