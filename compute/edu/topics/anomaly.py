"""Anomaly detection lesson data: an isolation forest on simulated staff expense claims.

Run:  python3 compute/run.py anomaly
Out:  data/generated/anomaly.json

One month of made-up expense claims from a company's staff. Most are ordinary; some problems are planted
(personal spending, a wrong currency, an inflated hotel night, duplicates) and so are some subtle, regular
overclaims on mileage that look ordinary. A real scikit-learn IsolationForest scores every claim from five
columns (amount, amount compared with the usual for its category, hour, weekend, the claimant's trips a year), with no labels. The top `flagShare` go to the auditors; the planted labels are used only afterwards,
to count how many flagged claims were real problems, and to compare with a random sample of the same size.

The isolation picture uses one real random isolation tree grown on two columns (time of day and the
claimant's trips a year), on a sample of claims, to show how many cuts it takes to isolate an odd claim
and a typical one; the averages over many such trees are reported too.
"""
from __future__ import annotations

import numpy as np
from sklearn.ensemble import IsolationForest

from edu.common import provenance

CONFIG = {
    "seed": 12,
    "nStaff": 420,
    "claimsPerStaff": 19,
    "flagShare": 0.02,
    "trees": 300,
    "treeSample": 256,
    "nDuplicates": 26,
    "nPersonal": 60,
    "nCurrency": 6,
    "nOverclaim": 40,
    "overclaimFactor": 1.18,
    "illusSample": 220,
    "illusTrees": 400,
    "illusSeed": 11,
    "weekendTravel": 0.14,
    "weekendOther": 0.04,
    "spreadScale": 0.7,
    "lateShare": 0.06,
    "amountRule": 5,
}

CATS = ["taxi", "meal", "hotel", "train", "flight", "mileage", "supplies"]
MEDIAN = {"taxi": 18, "meal": 14, "hotel": 95, "train": 45, "flight": 180, "mileage": 32, "supplies": 25}
SPREAD = {"taxi": 0.45, "meal": 0.45, "hotel": 0.25, "train": 0.45, "flight": 0.4, "mileage": 0.5, "supplies": 0.6}
TRAVEL = {"taxi", "hotel", "train", "flight"}
FEATURES = ["amount", "vsUsual", "hour", "weekend", "trips"]


def _hour(rng, cat, trips, late):
    if cat == "meal":
        return int(rng.choice([12, 13, 13, 12, 19, 20, 18, 14, 21]))
    if cat == "hotel":
        return int(rng.integers(7, 11))
    if cat == "taxi":
        if trips >= 8 and rng.random() < late:
            return int(rng.choice([22, 23, 0, 1, 2, 3, 4, 5, 5, 5]))
        return int(rng.integers(7, 21))
    if cat == "train":
        return int(rng.integers(6, 20))
    return int(rng.integers(9, 18))


def simulate(config: dict = CONFIG):
    rng = np.random.default_rng(config["seed"])
    nStaff = config["nStaff"]
    # trips a year: most staff rarely travel, some often
    trips = np.where(rng.random(nStaff) < 0.62, rng.integers(0, 4, nStaff), rng.integers(6, 40, nStaff))
    rows = []
    for s in range(nStaff):
        n = int(rng.poisson(config["claimsPerStaff"]))
        travel_share = min(0.85, trips[s] / 40 + 0.08)
        for _ in range(n):
            if rng.random() < travel_share:
                cat = str(rng.choice(["taxi", "hotel", "train", "flight", "meal"], p=[0.32, 0.2, 0.25, 0.08, 0.15]))
            else:
                cat = str(rng.choice(["meal", "mileage", "supplies", "taxi", "train"], p=[0.35, 0.25, 0.25, 0.1, 0.05]))
            amt = MEDIAN[cat] * np.exp(rng.normal(0, SPREAD[cat] * config["spreadScale"]))
            day = int(rng.integers(0, 30))
            weekend = 1 if rng.random() < (config["weekendTravel"] if trips[s] >= 8 else config["weekendOther"]) else 0
            rows.append(dict(staff=s, cat=cat, amount=round(float(amt), 2), hour=_hour(rng, cat, trips[s], config["lateShare"]),
                             day=day, weekend=weekend, kind="ok"))
    rows = [r for r in rows]
    # a few legitimate repeats (two identical train fares on the same day)
    for i in rng.choice(len(rows), 8, replace=False):
        r = dict(rows[i]); rows.append(r)
    nonTravellers = np.flatnonzero(trips == 0)
    travellers = np.flatnonzero(trips >= 8)
    # planted problems
    for i in rng.choice(len(rows), config["nDuplicates"], replace=False):
        r = dict(rows[i]); r["kind"] = "duplicate"; r["day"] = min(29, r["day"] + int(rng.integers(0, 4)))
        rows.append(r)
    for k in range(config["nPersonal"]):
        s = int(rng.choice(nonTravellers))
        cat = str(rng.choice(["taxi", "meal", "supplies", "hotel"], p=[0.35, 0.3, 0.2, 0.15]))
        amt = MEDIAN[cat] * np.exp(rng.normal(1.0, 0.35))
        hour = int(rng.choice([23, 22, 21, 20, 19, 15, 14, 11, 10]))
        rows.append(dict(staff=s, cat=cat, amount=round(float(amt), 2), hour=hour, day=int(rng.integers(0, 30)),
                         weekend=1 if rng.random() < 0.75 else 0, kind="personal"))
    for k in range(config["nCurrency"]):
        s = int(rng.choice(travellers))
        cat = str(rng.choice(["meal", "taxi", "hotel"]))
        amt = MEDIAN[cat] * np.exp(rng.normal(0, 0.3)) * 160  # yen entered as pounds
        rows.append(dict(staff=s, cat=cat, amount=round(float(amt), 2), hour=_hour(rng, cat, 20, 0.0),
                         day=int(rng.integers(0, 30)), weekend=0, kind="currency"))
    # the £900 hotel night (a planted overclaim, caught by a simple amount rule)
    rows.append(dict(staff=int(rng.choice(travellers)), cat="hotel", amount=900.0, hour=9, day=12, weekend=0,
                     kind="hotel900"))
    # the 3 a.m. Sunday taxi from someone who never travels (personal)
    s3 = int(nonTravellers[0])
    rows.append(dict(staff=s3, cat="taxi", amount=14.0, hour=3, day=14, weekend=1, kind="taxi3am"))
    # subtle, regular overclaims on mileage: about 18% over the true figure, every week, for a few people
    over_staff = rng.choice(nonTravellers, 10, replace=False)
    for k in range(config["nOverclaim"]):
        s = int(over_staff[k % 10])
        amt = MEDIAN["mileage"] * np.exp(rng.normal(0, 0.3)) * config["overclaimFactor"]
        rows.append(dict(staff=s, cat="mileage", amount=round(float(amt), 2), hour=int(rng.integers(8, 18)),
                         day=int(rng.integers(0, 30)), weekend=0, kind="overclaim"))
    # a legitimate conference in Tokyo: flight, hotel, taxis at odd UK hours
    tok = int(travellers[0])
    for cat, amt, hour, wk in [("flight", 1380.0, 11, 0), ("hotel", 1120.0, 1, 0), ("taxi", 64.0, 4, 1),
                               ("meal", 58.0, 3, 0)]:
        rows.append(dict(staff=tok, cat=cat, amount=amt, hour=hour, day=20, weekend=wk, kind="tokyo"))
    return rows, trips


def features(rows, trips):
    n = len(rows)
    X = np.zeros((n, len(FEATURES)))
    for i, r in enumerate(rows):
        X[i] = [np.log(r["amount"]), np.log(r["amount"] / MEDIAN[r["cat"]]), r["hour"], r["weekend"],
                trips[r["staff"]]]
    return X


# ---- one isolation tree on two columns, for the picture ----

def grow(P, idx, box, rng, depth, limit, cuts):
    """Random isolation tree. Returns a nested dict; records every cut with the box it splits."""
    if len(idx) <= 1 or depth >= limit:
        return {"leaf": idx.tolist(), "depth": depth}
    pts = P[idx]
    span = pts.max(0) - pts.min(0)
    choices = np.flatnonzero(span > 0)
    if len(choices) == 0:
        return {"leaf": idx.tolist(), "depth": depth}
    f = int(rng.choice(choices))
    v = float(rng.uniform(pts[:, f].min(), pts[:, f].max()))
    left = idx[P[idx, f] < v]
    right = idx[P[idx, f] >= v]
    cid = len(cuts)
    cuts.append({"f": f, "v": v, "box": list(box), "depth": depth})
    bl, br = list(box), list(box)
    if f == 0:
        bl[2], br[0] = v, v
    else:
        bl[3], br[1] = v, v
    return {"cut": cid, "f": f, "v": v,
            "l": grow(P, left, bl, rng, depth + 1, limit, cuts),
            "r": grow(P, right, br, rng, depth + 1, limit, cuts)}


def path_of(tree, p):
    """Cut ids on the path from the root to the leaf holding point p, and the leaf size."""
    out = []
    while "cut" in tree:
        out.append(tree["cut"])
        tree = tree["l"] if p[tree["f"]] < tree["v"] else tree["r"]
    return out, len(tree["leaf"])


def illustration(P, odd, normal, config):
    box = [float(P[:, 0].min()), float(P[:, 1].min()), float(P[:, 0].max()), float(P[:, 1].max())]
    idx = np.arange(len(P))
    rng = np.random.default_rng(config["illusSeed"])
    lens_odd, lens_norm = [], []
    for t in range(config["illusTrees"]):
        cuts = []
        tree = grow(P, idx, box, rng, 0, 64, cuts)
        lens_odd.append(len(path_of(tree, P[odd])[0]))
        lens_norm.append(len(path_of(tree, P[normal])[0]))
    avgOdd, avgNorm = float(np.mean(lens_odd)), float(np.mean(lens_norm))
    # the tree we draw: the first (seeded) tree whose two path lengths are close to the averages
    for t in range(2000):
        cuts = []
        r2 = np.random.default_rng(config["illusSeed"] * 1000 + t)
        tree = grow(P, idx, box, r2, 0, 64, cuts)
        po, _ = path_of(tree, P[odd])
        pn, _ = path_of(tree, P[normal])
        if len(po) == round(avgOdd) and len(pn) == round(avgNorm):
            return {"cutsOdd": [cuts[c] for c in po], "cutsNormal": [cuts[c] for c in pn], "box": box,
                    "avgOdd": avgOdd, "avgNormal": avgNorm, "treeSeed": t}
    raise RuntimeError("no representative tree found")


def build(config: dict = CONFIG) -> dict:
    rows, trips = simulate(config)
    X = features(rows, trips)
    n = len(rows)
    kinds = np.array([r["kind"] for r in rows])
    problem = np.isin(kinds, ["duplicate", "personal", "currency", "hotel900", "taxi3am", "overclaim"])
    iso = IsolationForest(n_estimators=config["trees"], max_samples=config["treeSample"],
                          random_state=config["seed"]).fit(X)
    score = -iso.score_samples(X)  # higher = more unusual
    order = np.argsort(-score, kind="stable")
    nFlag = int(round(config["flagShare"] * n))
    flagged = np.zeros(n, bool)
    flagged[order[:nFlag]] = True
    hits = int((flagged & problem).sum())
    rng = np.random.default_rng(config["seed"] + 1)
    sample = rng.choice(n, nFlag, replace=False)
    randomHits = int(problem[sample].sum())
    caught = {k: int((flagged & (kinds == k)).sum()) for k in ["duplicate", "personal", "currency", "hotel900",
                                                              "taxi3am", "overclaim", "tokyo"]}
    total = {k: int((kinds == k).sum()) for k in caught}
    # one column at a time: a simple amount rule, and how ordinary each value of the 3 a.m. taxi is on its own
    i3 = int(np.flatnonzero(kinds == "taxi3am")[0])
    i900 = int(np.flatnonzero(kinds == "hotel900")[0])
    ok = kinds == "ok"
    hotels = np.array([r["amount"] for r in rows if r["cat"] == "hotel"])
    hotelCut = config["amountRule"] * MEDIAN["hotel"]
    taxiAmts = np.array([r["amount"] for r, o in zip(rows, ok) if o and r["cat"] == "taxi"])
    alone = {
        "taxisCheaper": float((taxiAmts < rows[i3]["amount"]).mean()),
        "nAtThree": int((ok & (X[:, 2] == 3)).sum()),
        "nWeekend": int((ok & (X[:, 3] == 1)).sum()),
        "nFromNonTravellers": int((ok & (X[:, 4] == 0)).sum()),
    }
    # the isolation picture: hour of day and trips a year, on a sample of ordinary claims plus the 3 a.m. taxi
    rs = np.random.default_rng(config["seed"] + 2)
    okIdx = np.flatnonzero(kinds == "ok")
    samp = rs.choice(okIdx, config["illusSample"] - 1, replace=False)
    pick = np.concatenate([samp, [i3]])
    P = np.column_stack([X[pick, 2], X[pick, 4]]).astype(float)
    P = P + rs.uniform(-0.35, 0.35, P.shape) * np.array([1, 0.8])  # small jitter so identical claims separate
    oddI = len(pick) - 1
    centre = np.array([13.0, 2.0])
    normalI = int(np.argmin(np.hypot((P[:-1, 0] - centre[0]) / 4, (P[:-1, 1] - centre[1]) / 4)))
    illus = illustration(P, oddI, normalI, config)
    # scene 2 cloud: amount against time of day, a sample including the odd ones
    show = np.concatenate([rs.choice(okIdx, 420, replace=False), np.flatnonzero(kinds != "ok")])
    cloud = [{"amount": rows[i]["amount"], "hour": rows[i]["hour"] + float(rs.uniform(-0.4, 0.4)),
              "odd": bool(score[i] >= score[order[nFlag - 1]])} for i in show]
    # sorted scores, thinned for the curve
    ss = score[order]
    curve = [{"rank": int(r), "s": float(ss[r])} for r in np.unique(np.r_[np.arange(0, 200),
                                                                          np.linspace(0, n - 1, 300).astype(int)])]
    tokyo_flags = int((flagged & (kinds == "tokyo")).sum())
    tokyoItems = [{"cat": rows[i]["cat"], "amount": rows[i]["amount"], "hour": rows[i]["hour"], "flagged": bool(flagged[i])}
                  for i in np.flatnonzero(kinds == "tokyo")]
    randomKinds = {k: int((kinds[sample] == k).sum()) for k in caught if k != "tokyo"}
    # a few ordinary claims for the opening feed, one per category where possible
    feed, seenCat = [], set()
    for i in okIdx[:400]:
        r = rows[i]
        if r["cat"] not in seenCat or len(feed) >= 6:
            seenCat.add(r["cat"])
            feed.append({"cat": r["cat"], "amount": r["amount"], "hour": r["hour"]})
        if len(feed) == 8:
            break
    return {
        "nClaims": n, "nStaff": config["nStaff"], "nFlag": nFlag, "flagPct": config["flagShare"],
        "hits": hits, "hitShare": hits / nFlag, "randomHits": randomHits, "falseAlarms": nFlag - hits,
        "caught": caught, "total": total, "nProblems": int(problem.sum()),
        "features": FEATURES, "threshold": float(score[order[nFlag - 1]]),
        "taxi3am": {"amount": rows[i3]["amount"], "hour": 3, "weekend": 1, "trips": int(trips[rows[i3]["staff"]]),
                    "flagged": bool(flagged[i3]), "rank": int(np.flatnonzero(order == i3)[0]) + 1,
                    "belowAmountRule": bool(rows[i3]["amount"] < config["amountRule"] * MEDIAN["taxi"]), **alone},
        "hotel900": {"amount": 900.0, "cut": hotelCut, "flagged": bool(flagged[i900]), "usual": MEDIAN["hotel"],
                     "okAboveCut": int(sum(1 for r, o in zip(rows, ok) if o and r["cat"] == "hotel" and r["amount"] > hotelCut)),
                     "hist": np.histogram(hotels, bins=25, range=(0, 1000))[0].tolist()},
        "tokyo": {"n": int(total["tokyo"]), "flagged": tokyo_flags, "items": tokyoItems},
        "randomKinds": randomKinds, "feed": feed,
        "overclaim": {"n": total["overclaim"], "flagged": caught["overclaim"],
                      "factor": config["overclaimFactor"]},
        "illus": {"points": P.tolist(), "odd": oddI, "normal": normalI, **illus,
                  "pathOdd": len(illus["cutsOdd"]), "pathNormal": len(illus["cutsNormal"])},
        "cloud": cloud, "curve": curve,
        "config": config, "provenance": provenance(),
    }


if __name__ == "__main__":
    import json
    d = build()
    print(json.dumps({k: d[k] for k in ["nClaims", "nFlag", "hits", "randomHits", "caught", "total", "taxi3am",
                                         "tokyo", "overclaim"]}, indent=1))
    print("hotel900", d["hotel900"]["flagged"], d["hotel900"]["cut"])
    print("illus", d["illus"]["pathOdd"], d["illus"]["pathNormal"], d["illus"]["avgOdd"], d["illus"]["avgNormal"])
