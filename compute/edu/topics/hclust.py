"""Hierarchical clustering lesson data: grouping a hospital's outpatient clinics by how they're booked.

Run:  python3 compute/run.py hclust
Out:  data/generated/hclust.json

Simulated: outpatient clinics with four booking measures: how far ahead appointments are booked (days), the share of
appointments missed, the share held by phone or video, and the share that are follow-ups. Three kinds of clinic are
built in (planned far ahead; short notice with many missed; mostly virtual follow-ups). How far ahead
clinics book overlaps between the kinds, so without scaling (where days, the biggest numbers, decide) the groups
come out wrong. Agglomerative clustering
(SciPy) on standardised measures, with the increase-in-spread (Ward) linkage; the tree is cut into three families.
Also: trees with the closest-members (single) and furthest-members (complete) linkages, and the clusters found
without scaling.
"""
from __future__ import annotations

import numpy as np
from scipy.cluster.hierarchy import dendrogram, fcluster, linkage
from sklearn.metrics import adjusted_rand_score

from edu.common import provenance

CONFIG = {"seed": 2, "nGroups": 3,
          "kinds": [
              {"n": 9, "days": [45, 110], "dna": [0.03, 0.06], "virtual": [0.08, 0.2], "follow": [0.35, 0.55]},
              {"n": 8, "days": [10, 60], "dna": [0.12, 0.19], "virtual": [0.1, 0.25], "follow": [0.2, 0.35]},
              {"n": 7, "days": [20, 100], "dna": [0.04, 0.08], "virtual": [0.55, 0.75], "follow": [0.7, 0.85]},
          ],
          "names": ["Cardiology", "Orthopaedics", "Ophthalmology", "ENT", "Urology", "Neurology", "Rheumatology", "Vascular",
                    "Plastic surgery", "Physiotherapy", "Fracture", "Minor ops", "Podiatry", "Audiology", "Dietetics",
                    "Paediatrics", "Speech therapy", "Diabetes", "Respiratory", "Dermatology", "Endocrinology",
                    "Gastroenterology", "Pain", "Renal"]}
MEASURES = ["days", "dna", "virtual", "follow"]


def tree(Z, labels):
    d = dendrogram(Z, no_plot=True, labels=labels)
    return {"icoord": d["icoord"], "dcoord": d["dcoord"], "leaves": d["ivl"], "leafIdx": d["leaves"]}


def build(config: dict = CONFIG) -> dict:
    rng = np.random.default_rng(config["seed"])
    rows, kind = [], []
    for k, spec in enumerate(config["kinds"]):
        for _ in range(spec["n"]):
            rows.append([rng.uniform(*spec[m]) for m in MEASURES])
            kind.append(k)
    X = np.array(rows)
    X[:, 0] = X[:, 0].round()
    X[:, 1:] = X[:, 1:].round(3)
    kind = np.array(kind)
    names = config["names"][: len(X)]
    Xs = (X - X.mean(0)) / X.std(0)

    Z = linkage(Xs, "ward")
    labels = fcluster(Z, config["nGroups"], "maxclust")
    heights = Z[:, 2]
    cut = float((heights[-config["nGroups"]] + heights[-config["nGroups"] + 1]) / 2)
    # family profiles, ordered: planned, short notice, virtual follow-ups
    fam = []
    for g in np.unique(labels):
        m = labels == g
        fam.append({"members": int(m.sum()), **{k: float(X[m, i].mean()) for i, k in enumerate(MEASURES)}})
    # order families as planned, short notice, virtual follow-ups (the kind most of their members are)
    gs = np.unique(labels)
    major = [int(np.bincount(kind[labels == g]).argmax()) for g in gs]
    order = sorted(range(len(fam)), key=lambda i: major[i])
    fam = [fam[i] for i in order]
    relabel = {int(np.unique(labels)[i]): j for j, i in enumerate(order)}
    family = [relabel[int(g)] for g in labels]
    high = fam[1]

    others = {}
    for meth in ("single", "complete"):
        Zm = linkage(Xs, meth)
        others[meth] = {**tree(Zm, names), "ari": float(adjusted_rand_score(kind, fcluster(Zm, config["nGroups"], "maxclust")))}
    Zu = linkage(X, "ward")
    unscaled = fcluster(Zu, config["nGroups"], "maxclust")

    # 2-D view for the merge animation: the first two principal components of the scaled measures
    U, S_, Vt = np.linalg.svd(Xs, full_matrices=False)
    pc = Xs @ Vt[:2].T
    n = len(X)
    members = {i: [i] for i in range(n)}
    merges = []
    for k, (a, b, h, _) in enumerate(Z):
        ma, mb = members[int(a)], members[int(b)]
        ca, cb = pc[ma].mean(0), pc[mb].mean(0)
        merges.append({"a": [float(ca[0]), float(ca[1])], "b": [float(cb[0]), float(cb[1])], "h": float(h), "size": len(ma) + len(mb)})
        members[n + k] = ma + mb
    return {
        "config": config,
        "provenance": provenance(),
        "nClinics": int(len(X)),
        "nGroups": config["nGroups"],
        "names": names,
        "measures": MEASURES,
        "X": X.tolist(),
        "Xs": Xs.round(4).tolist(),
        "kind": kind.tolist(),
        "family": family,
        "ward": tree(Z, names),
        "linkage": Z.round(5).tolist(),
        "cut": cut,
        "families": fam,
        "highDna": round(high["dna"] * 100),
        "ariWard": float(adjusted_rand_score(kind, labels)),
        "single": others["single"], "complete": others["complete"],
        "unscaledFamily": unscaled.tolist(),
        "pc": pc.round(4).tolist(),
        "merges": merges,
        "pairs": n * (n - 1) // 2,
        "bigN": 100000,
        "bigPairs": 100000 * 99999 // 2,
        "ariUnscaled": float(adjusted_rand_score(kind, unscaled)),
        "ariUnscaledVsDays": float(adjusted_rand_score(fcluster(linkage(X[:, :1], "ward"), config["nGroups"], "maxclust"), unscaled)),
    }


if __name__ == "__main__":
    d = build()
    print({k: d[k] for k in ("nClinics", "highDna", "ariWard", "ariUnscaled", "ariUnscaledVsDays", "cut")})
    print(d["families"])
    print("single", d["single"]["ari"], "complete", d["complete"]["ari"])
    print(d["ward"]["leaves"])
