"""Mathematical correctness tests for the K-means lesson data."""
from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

import numpy as np
import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "compute"))

from edu.common import adjusted_rand_index, to_jsonable  # noqa: E402
from edu.kmeans_core import assign, best_of_n, lloyd, sq_dists, wcss  # noqa: E402
from edu.topics import kmeans as topic  # noqa: E402


@pytest.fixture(scope="module")
def data():
    return topic.build()


@pytest.fixture(scope="module")
def pts(data):
    return np.asarray(data["points"])


def test_dataset_shape_and_groups(data, pts):
    assert pts.shape == (60, 2)
    assert sorted(set(np.asarray(data["trueLabels"]).tolist())) == [0, 1, 2]


def test_every_assignment_is_nearest_centroid(data, pts):
    for it in data["demo"]["iterations"]:
        d = sq_dists(pts, np.asarray(it["centroids"]))
        a = np.asarray(it["assignments"])
        assert np.allclose(d[np.arange(len(pts)), a], d.min(axis=1))


def test_every_update_is_mean_of_assigned_points(data, pts):
    for it in data["demo"]["iterations"]:
        a = np.asarray(it["assignments"])
        for j, c in enumerate(it["updatedCentroids"]):
            assert np.allclose(c, pts[a == j].mean(axis=0))


def test_next_step_starts_from_updated_centroids(data):
    its = data["demo"]["iterations"]
    for prev, nxt in zip(its, its[1:]):
        assert np.allclose(prev["updatedCentroids"], nxt["centroids"])


def test_wcss_values_are_recomputable(data, pts):
    for it in data["demo"]["iterations"]:
        a = np.asarray(it["assignments"])
        assert it["wcss"] == pytest.approx(wcss(pts, np.asarray(it["centroids"]), a))
        assert it["wcssAfterUpdate"] == pytest.approx(wcss(pts, np.asarray(it["updatedCentroids"]), a))
        assert sum(it["perClusterWcss"]) == pytest.approx(it["wcss"])


def test_wcss_never_increases(data):
    seq = []
    for it in data["demo"]["iterations"]:
        seq += [it["wcss"], it["wcssAfterUpdate"]]
    assert all(b <= a + 1e-9 for a, b in zip(seq, seq[1:]))


def test_demo_converges_and_meets_teaching_criteria(data):
    d = data["demo"]
    cfg = topic.CONFIG["demoInit"]
    assert d["converged"]
    assert d["iterations"][-1]["changedCount"] == 0
    assert cfg["minAssignmentSteps"] <= d["assignmentSteps"] <= cfg["maxAssignmentSteps"]
    assert d["adjustedRandIndexVsTrue"] == pytest.approx(1.0)
    assert all(not it["emptyClusters"] for it in d["iterations"])


def test_final_labels_aligned_with_true_groups(data):
    """Colour j in every scene must mean the same group."""
    assert np.array_equal(data["demo"]["finalAssignments"], data["trueLabels"])
    sweep3 = next(s for s in data["sweep"] if s["k"] == 3)
    assert np.array_equal(sweep3["assignments"], data["trueLabels"])


def test_matches_sklearn_lloyd_from_same_init(data, pts):
    sk = pytest.importorskip("sklearn.cluster")
    init = np.asarray(data["demo"]["init"]["centroids"])
    km = sk.KMeans(n_clusters=3, init=init, n_init=1, algorithm="lloyd", tol=0.0, max_iter=300).fit(pts)
    assert np.allclose(km.cluster_centers_, data["demo"]["finalCentroids"], atol=1e-9)
    assert np.array_equal(km.labels_, data["demo"]["finalAssignments"])
    assert km.inertia_ == pytest.approx(data["demo"]["finalWcss"], rel=1e-9)


def test_sweep_wcss_non_increasing_and_not_worse_than_sklearn(data, pts):
    sk = pytest.importorskip("sklearn.cluster")
    w = [s["wcss"] for s in data["sweep"]]
    assert all(b <= a + 1e-9 for a, b in zip(w, w[1:]))
    for s in data["sweep"]:
        km = sk.KMeans(n_clusters=s["k"], n_init=10, random_state=0).fit(pts)
        # Our best-of-10 should be within 1 % of sklearn's best-of-10 (both are heuristics).
        assert s["wcss"] <= km.inertia_ * 1.01


def test_k1_wcss_is_total_sum_of_squares(data, pts):
    tss = float(((pts - pts.mean(axis=0)) ** 2).sum())
    assert data["sweep"][0]["wcss"] == pytest.approx(tss)


def test_elbow_is_reported_with_confidence(data):
    e = data["elbow"]
    assert e["k"] == 3
    assert e["confidence"] in {"clear", "ambiguous"}
    assert [s["wcss"] for s in e["series"]] == [s["wcss"] for s in data["sweep"]]


def test_elbow_detector_flags_smooth_curve_as_ambiguous():
    from edu.kmeans_core import elbow_kneedle

    ks = list(range(1, 9))
    smooth = [100 / k for k in ks]  # no real elbow
    assert elbow_kneedle(ks, smooth)["confidence"] == "ambiguous"


def test_segmentation_scaling_effect(data):
    seg = data["segmentation"]
    assert seg["standardised"]["adjustedRandIndexVsTrue"] > seg["raw"]["adjustedRandIndexVsTrue"]
    z = np.asarray(seg["standardised"]["centroidsZ"])
    m, s = np.asarray(seg["scaling"]["mean"]), np.asarray(seg["scaling"]["std"])
    assert np.allclose(seg["standardised"]["centroids"], z * s + m)


def test_outlier_pulls_a_centroid(data):
    assert max(data["outlier"]["centroidShift"]) > 0


def test_ari_reference_values():
    assert adjusted_rand_index([0, 0, 1, 1], [1, 1, 0, 0]) == pytest.approx(1.0)
    sk = pytest.importorskip("sklearn.metrics")
    a = [0, 0, 1, 1, 2, 2, 0, 1]
    b = [0, 1, 1, 1, 2, 0, 0, 2]
    assert adjusted_rand_index(a, b) == pytest.approx(sk.adjusted_rand_score(a, b))


def test_lloyd_tie_breaking_and_empty_cluster():
    p = np.array([[0.0, 0.0], [1.0, 0.0]])
    run = lloyd(p, np.array([[0.5, 0.0], [0.5, 0.0], [10.0, 10.0]]))
    assert run.iterations[0].assignments.tolist() == [0, 0]  # ties -> lowest index
    assert 1 in run.iterations[0].empty_clusters and 2 in run.iterations[0].empty_clusters


def test_build_is_deterministic(data):
    again = topic.build()
    assert json.dumps(to_jsonable(again)) == json.dumps(to_jsonable(data))


def test_committed_json_is_up_to_date():
    r = subprocess.run([sys.executable, str(ROOT / "compute" / "run.py"), "kmeans", "--check"],
                       capture_output=True, text=True)
    assert r.returncode == 0, r.stdout + r.stderr


def test_changed_indices_and_history(data):
    its = data["demo"]["iterations"]
    for prev, it in zip(its, its[1:]):
        changed = np.flatnonzero(np.asarray(prev["assignments"]) != np.asarray(it["assignments"]))
        assert np.asarray(it["changedIndices"]).tolist() == changed.tolist() and it["changedCount"] == len(changed)
    hist = data["demo"]["centroidHistory"]
    assert np.allclose(hist[0], data["demo"]["init"]["centroids"])
    assert np.allclose(hist[-1], data["demo"]["finalCentroids"])
    assert [p[1] for p in data["elbow"]["points"]] == [s["wcss"] for s in data["sweep"]]
